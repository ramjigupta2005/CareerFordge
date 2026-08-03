"use server"
import { industries } from "@/data/industries"
import { auth } from "@clerk/nextjs/server"
import { db } from "@/lib/prisma"
import { CheckUser } from "@/lib/checkUser"
import { success } from "zod"
import { generateAIInsights } from "./dashboard"

export async function updateUser(data) {
    const { userId } = await auth()
    if (!userId) throw new Error("Unauthorised")

    const user = await CheckUser()
    if (!user) throw new Error("User Not Found")

    try {
        const result = await db.$transaction(
            async (tx) => {
                //find if industry exists
                let industryInsight = await tx.industryInsight.findUnique({
                    where: {
                        industry: data.industry,
                    }
                })

                if (!industryInsight) {
                    const insights = await generateAIInsights(data.industry)
                    industryInsight = await db.industryInsight.create({
                        data: {
                            industry: data.industry,
                            ...insights,
                            nextUpdated: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
                        }
                    })
                }
                //update the user
                const updatedUser = await tx.user.update({
                    where: {
                        id: user.id,
                    },
                    data: {
                        industry: data.industry,
                        experience: data.experience,
                        bio: data.bio,
                        skills: data.skills,
                    },
                });

                return { user: updatedUser, industryInsight }
            }, { timeout: 10000 }               //default :5000
        )
        return { success: true, ...result }

    } catch (error) {
        console.log("Error upadating user and Industry: ", error.message);
        throw new Error("Failed to update profile" + error.message)
    }
}


export async function getUserOnboardingStatus() {
    const { userId } = await auth()
    if (!userId) throw new Error("Unauthorised")

    try {
        const user = await CheckUser()
        if (!user) throw new Error("User Not Found")
        return { isOnboarded: !!user?.industry }
    } catch (error) {
        console.log("Error checking onboarding status: ", error.message);
        throw new Error("Failed to check onboarding status")

    }
}
