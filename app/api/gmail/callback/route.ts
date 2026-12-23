import { NextRequest, NextResponse } from "next/server";
import connectToDatabase from "@/lib/db/mongodb";
import { User } from "@/lib/db/models";
import { handleOAuthCallback } from "@/lib/services/gmail.service";
import { logger } from "@/lib/logger";

export async function GET(req: NextRequest) {
  try {
    await connectToDatabase();
    const { searchParams } = new URL(req.url);
    const code = searchParams.get("code");
    const error = searchParams.get("error");

    if (error) {
      logger.error({ error }, "Google OAuth callback error");
      return NextResponse.redirect(new URL("/settings?error=" + error, req.url));
    }

    if (!code) {
      return NextResponse.redirect(new URL("/settings?error=no_code", req.url));
    }

    let user = await User.findOne({ role: "creator" });
    if (!user) {
      user = await User.create({
        name: "Creator",
        email: "creator@example.com",
        role: "creator",
      });
    }

    await handleOAuthCallback(code, user._id.toString());

    return NextResponse.redirect(new URL("/dashboard?gmail=connected", req.url));
  } catch (err: unknown) {
    logger.error({ err }, "Failed to process Gmail OAuth callback");
    return NextResponse.redirect(new URL("/settings?error=oauth_failed", req.url));
  }
}
