"use server"
import { CheckUser } from "@/lib/checkUser"
import { db } from "@/lib/prisma"
import { auth } from "@clerk/nextjs/server"
import { GoogleGenAI } from "@google/genai"
import { revalidatePath } from "next/cache"


const genAI = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY })

export async function saveResume(content) {
    const { userId } = await auth()
    if (!userId) throw new Error("Unauthorised")

    const user = await CheckUser()
    if (!user) throw new Error("User Not Found")

    try {
        const resume = await db.resume.upsert({
            where: {
                userId: user.id
            },
            update: {
                content,
            },
            create: {
                userId: user.id,
                content
            }
        })

        revalidatePath("/resume")
        return resume

    } catch (error) {
        console.error("Error saving resume: ", error.message);
        throw new Error("Failed to save resume");

    }
}


export async function getResume(content) {
    const { userId } = await auth()
    if (!userId) throw new Error("Unauthorised")

    const user = await CheckUser()
    if (!user) throw new Error("User Not Found")

    return await db.resume.findUnique({
        where: {
            userId: user.id
        }
    })
}


export async function improveWithAI({ current, type }) {
    const { userId } = await auth()
    if (!userId) throw new Error("Unauthorised")

    const user = await CheckUser()
    if (!user) throw new Error("User Not Found")

    const prompt = `
        As an expert resume writer, improve the following ${type} description for a ${user.industry} professional.

        Make it more impactful, quantifiable, and aligned with industry standards.

        Current content:
        "${current}"

        Requirements:
            1. Use action verbs.
            2. Include metrics and measurable results where possible.
            3. Highlight relevant technical skills.
            4. Keep it concise but detailed.
            5. Focus on achievements over responsibilities.
            6. Use industry-specific keywords.
            7. Optimize for ATS (Applicant Tracking Systems).

        Format the response as a single paragraph without any additional text or explanations.
        `;

    try {
        const response = await genAI.models.generateContent({
            model: "gemini-3.1-flash-lite",
            contents: prompt
        })
        const improvedContent = response.text.trim()
        return improvedContent

    } catch (error) {
        console.error("Error improving content: ", error)
        throw new Error("Failed to improve content")
    }
}