import { NextRequest, NextResponse } from "next/server";
import { processInboundEmailAutomation } from "@/lib/services/automation.service";
import { logger } from "@/lib/logger";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { subject, bodyText, sender } = body;

    if (!subject || !bodyText || !sender?.email) {
      return NextResponse.json(
        { success: false, error: "Missing required fields: subject, bodyText, or sender.email" },
        { status: 400 }
      );
    }

    const result = await processInboundEmailAutomation({
      subject,
      bodyText,
      sender: {
        name: sender.name || "Brand Representative",
        email: sender.email,
      },
    });

    return NextResponse.json({ success: true, result });
  } catch (error) {
    logger.error({ error }, "Error processing email automation pipeline");
    return NextResponse.json(
      { success: false, error: "Failed to process automation pipeline" },
      { status: 500 }
    );
  }
}
