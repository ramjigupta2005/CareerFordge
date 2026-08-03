import { serve } from "inngest/next";
import {inngest} from "@/lib/inngest/client"
import { NextResponse } from "next/server";

export const { GET, POST, PUT } = serve({
  client: inngest,
  functions: [],
});