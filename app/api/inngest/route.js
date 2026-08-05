import { serve } from "inngest/next";
import {inngest} from "@/lib/inngest/client"
import { NextResponse } from "next/server";
import { generateIndustryInsights } from "@/lib/inngest/function";

export const { GET, POST, PUT } = serve({
  client: inngest,
  functions: [generateIndustryInsights],
});