"use server"

import { CheckUser } from "@/lib/checkUser"
import { auth } from "@clerk/nextjs/server"
import { GoogleGenAI } from "@google/genai";
import { db } from "@/lib/prisma";

const genAI = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY })

export const generateAIInsights = async (industry) => {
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

    const response = await genAI.models.generateContent({
        model: "gemini-3.1-flash-lite",
        contents: prompt
    })
    const text = response.text
    const cleanedText = text.replace(/```(?:json)?\n?/g, "").trim()
    return JSON.parse(cleanedText)
}

export async function getIndustryInsights() {
    const { userId } = await auth()
    if (!userId) throw new Error("Unauthorised")

    const user = await CheckUser()
    if (!user) throw new Error("User Not Found")
    if (!user.industry) throw new Error("Complete onboarding before generating industry insights")

    if (!user.industryInsights) {
        const insights = await generateAIInsights(user.industry)
        const industryInsight = await db.industryInsight.upsert({
            where: {
                industry: user.industry,
            },
            update: {
                ...insights,
                nextUpdated: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
            },
            create: {
                industry: user.industry,
                ...insights,
                nextUpdated: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
            },
        });
        return industryInsight;
    }
    return user.industryInsights;

}
