import { NextResponse } from "next/server";
import { getGoogleAuthUrl } from "@/lib/services/gmail.service";

export async function GET() {
  try {
    const clientId = process.env.GOOGLE_CLIENT_ID;
    if (!clientId || clientId === "dummy-google-client-id") {
      return NextResponse.json({
        success: false,
        configured: false,
        message: "Google OAuth credentials (GOOGLE_CLIENT_ID & GOOGLE_CLIENT_SECRET) not yet configured in .env.local.",
      });
    }

    const authUrl = getGoogleAuthUrl();
    return NextResponse.json({ success: true, configured: true, authUrl });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
