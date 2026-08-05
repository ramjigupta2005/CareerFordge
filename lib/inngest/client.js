// src/inngest/client.ts
import { Inngest } from "inngest";

export const inngest = new Inngest({ id: "CareerFordge" ,name:"CareerFordge",
    credentials:{
        gemini:{
            apiKey:process.env.GEMINI_API_KEY,
        }
    }
});