import { currentUser } from "@clerk/nextjs/server"
import { db } from "./prisma";

export const CheckUser = async () => {
    const user = await currentUser()
    if (!user) {
        return null;

    }

    try {
        const name = [user.firstName, user.lastName].filter(Boolean).join(" ") || null
        const email = user.primaryEmailAddress?.emailAddress

        if (!email) {
            throw new Error("The signed-in Clerk user does not have an email address")
        }

        return await db.user.upsert({
            where: { clerkUserId: user.id },
            update: {},
            create: {
                clerkUserId: user.id,
                name,
                imageUrl: user.imageUrl,
                email,
                skills: [],
            }
        })
    } catch (error) {
        console.error("Failed to create application user:", error)
        throw error
    }
}
