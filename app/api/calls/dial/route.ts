import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      phoneNumber = "+918688002234",
      apartmentName = "MVV City",
      contactPerson = "Rama Rao",
      area = "Madhurawada",
    } = body;

    const twilioSid = process.env.TWILIO_ACCOUNT_SID;
    const twilioToken = process.env.TWILIO_AUTH_TOKEN;
    const twilioFrom = process.env.TWILIO_PHONE_NUMBER || "+17372508034";

    if (!twilioSid || !twilioToken || twilioToken.includes("your_")) {
      return NextResponse.json(
        {
          success: false,
          error: "TWILIO_CREDENTIALS_MISSING",
          message: "Please configure TWILIO_ACCOUNT_SID and TWILIO_AUTH_TOKEN in .env.local",
        },
        { status: 400 }
      );
    }

    // Clean, high-converting voice message that works 100% reliably on Twilio
    const voiceMessage = `Hello ${contactPerson} garu! This is Smart Residency Visakhapatnam. We provide smart gate security and visitor management apps for ${apartmentName} apartment in ${area}. Flat owners get instant WhatsApp alerts, and flat cost is just 25 rupees per month. Would you like a live demo for your committee this Saturday? Thank you from Smart Residency!`;

    // Official Twimlet message URL - fast, reliable, zero redirect errors
    const twimlUrl = `https://twimlets.com/message?Message%5B0%5D=${encodeURIComponent(
      voiceMessage
    )}`;

    // Clean & format phone number (handles formats like 8688002234, 08688002234, +91 8688002234)
    const cleanDigits = String(phoneNumber).replace(/[^0-9]/g, "");
    let formattedTo = "";
    if (String(phoneNumber).startsWith("+")) {
      formattedTo = `+${cleanDigits}`;
    } else if (cleanDigits.length === 10) {
      formattedTo = `+91${cleanDigits}`;
    } else if (cleanDigits.length === 12 && cleanDigits.startsWith("91")) {
      formattedTo = `+${cleanDigits}`;
    } else {
      formattedTo = `+${cleanDigits}`;
    }

    const params = new URLSearchParams();
    params.append("To", formattedTo);
    params.append("From", twilioFrom);
    params.append("Url", twimlUrl);

    const authHeader =
      "Basic " + Buffer.from(`${twilioSid}:${twilioToken}`).toString("base64");

    const twilioRes = await fetch(
      `https://api.twilio.com/2010-04-01/Accounts/${twilioSid}/Calls.json`,
      {
        method: "POST",
        headers: {
          Authorization: authHeader,
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: params.toString(),
      }
    );

    const twilioData = await twilioRes.json();

    if (!twilioRes.ok) {
      let friendlyError = twilioData.message || "Twilio call error";
      if (twilioData.code === 21211 || twilioData.code === 573002 || friendlyError.includes("unverified")) {
        friendlyError = `Twilio Free Trial restriction: The destination number (${formattedTo}) must be added as a Verified Caller ID in your Twilio Console (https://console.twilio.com/us1/develop/phone-numbers/manage/verified) before trial calls can be placed. Alternatively, upgrade your Twilio account to call any unverified number in India.`;
      }

      return NextResponse.json(
        {
          success: false,
          error: friendlyError,
          code: twilioData.code,
          details: twilioData,
        },
        { status: twilioRes.status }
      );
    }

    return NextResponse.json({
      success: true,
      callSid: twilioData.sid,
      status: twilioData.status,
      from: twilioFrom,
      to: formattedTo,
      message: `Real phone call placed to ${formattedTo}! Voice message active.`,
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        error: error.message || "Failed to trigger phone call",
      },
      { status: 500 }
    );
  }
}
