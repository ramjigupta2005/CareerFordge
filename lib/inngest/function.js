import { inngest } from "./client";
import { db } from "../prisma";
import { GoogleGenAI } from "@google/genai";

function parseInsightsResponse(text) {
    const json = text.replace(/```(?:json)?\s*/gi, "").trim();
    const start = json.indexOf("{");
    const end = json.lastIndexOf("}");

    if (start === -1 || end <= start) {
        throw new Error(
            `Gemini did not return a complete JSON object (received ${text.length} characters).`
        );
    }

    try {
        return JSON.parse(json.slice(start, end + 1));
    } catch {
        throw new Error(
            `Gemini returned invalid JSON (received ${text.length} characters).`
        );
    }
}




export const generateIndustryInsights = inngest.createFunction(
    {
        name: "Generate Industry Insights",
        cron: "0 0 * * 0"
    },
    async ({ step }) => {
        const industries = await step.run("Fetch industries", async () => {
            return await db.industryInsight.findMany({
                select: { industry: true }
            })
        })
        for (const { industry } of industries) {
            const prompt = `
          Analyze the current state of the ${industry} industry and provide insights in ONLY the following JSON format without any additional notes or explanations:
          {
            "salaryRanges": [
              { "role": "string", "min": number, "max": number, "median": number, "location": "string" }
            ],
            "growthRate": number,
            "demandLevel": "HIGH" | "MEDIUM" | "LOW",
            "topSkills": ["skill1", "skill2"],
            "marketOutlook": "POSITIVE" | "NEUTRAL" | "NEGATIVE",
            "keyTrends": ["trend1", "trend2"],
            "recommendedSkills": ["skill1", "skill2"]
          }
          
          IMPORTANT: Return ONLY the JSON. No additional text, notes, or markdown formatting.
          Include at least 5 common roles for salary ranges.
          Growth rate should be a percentage.
          Include at least 5 skills and trends.
        `;

            const text = await step.run(`Generate ${industry} insights`, async () => {
                const ai = new GoogleGenAI({
                    apiKey: process.env.GEMINI_API_KEY,
                });

                const response = await ai.models.generateContent({
                    model: "gemini-3.1-flash-lite",
                    contents: prompt,
                    config: {
                        responseMimeType: "application/json",
                        temperature: 0.2,
                        maxOutputTokens: 4096,
                    },
                });

                return response.text || "";
            });

            const insights = parseInsightsResponse(text);

            await step.run(`Update ${industry} insights`, async () => {
                await db.industryInsight.update({
                    where: { industry },
                    data: {
                        ...insights,
                        lastUpdated: new Date(),
                        nextUpdated: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
                    },
                });
            });
        }
    }
)
