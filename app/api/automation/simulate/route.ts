import { NextRequest, NextResponse } from "next/server";
import { processInboundEmailAutomation } from "@/lib/services/automation.service";
import { logger } from "@/lib/logger";

const SAMPLE_INBOUND_DEALS = [
  {
    id: "deal-supabase",
    name: "Supabase — Vector & Auth Launch",
    brand: "Supabase",
    sender: { name: "Ant Wilson", email: "partnerships@supabase.io" },
    subject: "Sponsorship collaboration inquiry for Tech & Coding Odyssey (Q4 Developer campaign)",
    bodyText: `Hey Alex,

I lead developer relations at Supabase. We've been following your deep-dive tutorials on PostgreSQL and modern web stacks, and the audience engagement is fantastic.

We are launching our new Auth V2 and Vector Search features next month and would love to sponsor an integrated 60-second segment or dedicated breakdown on Tech Odyssey. We have a budget allocation of around $3,500 for this placement.

Would you be open to collaborating on an upcoming video? Let me know your current media kit and November availability.

Best,
Ant Wilson
Supabase Partnerships`,
  },
  {
    id: "deal-nordvpn",
    name: "NordVPN — Cybersecurity Q4 Campaign",
    brand: "NordVPN",
    sender: { name: "Elena Rostova", email: "creator.collab@nordvpn.com" },
    subject: "Collaboration with Tech Odyssey x NordVPN Q4 Campaign",
    bodyText: `Hello Alex,

I hope you're having a productive week! 

I'm reaching out from the NordVPN influencer team. We love the security and software engineering focus of your channel. We'd like to book a 60-90 second mid-roll sponsorship in your next 2 videos. 

Our standard budget offer for channels of your view tier (45K+ views) is $2,800 per video ($5,600 total), including tracking link and pinned comment.

Please let us know if you're interested and we will send over the creative brief.

Best regards,
Elena Rostova`,
  },
  {
    id: "deal-notion",
    name: "Notion — Engineering Wiki & AI",
    brand: "Notion",
    sender: { name: "Marcus Brody", email: "sponsorships@makenotion.com" },
    subject: "Notion Developer Edition — Sponsorship Proposal",
    bodyText: `Hi Alex,

We are launching a new campaign focusing on Notion for Software Teams and Developers. Seeing how cleanly you explain system design and developer workflows, we think a dedicated integration would resonate deeply with your 154K subscribers.

We are looking for a 60s integration with a custom affiliate sign-up URL. Our allocated rate is $3,000 flat fee.

Could we schedule a quick chat or have you review our brief?

Warmly,
Marcus Brody
Global Creator Marketing, Notion`,
  },
  {
    id: "deal-scam-barter",
    name: "Shady Case Store (Low Value Barter / Spam)",
    brand: "UltraCaseZone",
    sender: { name: "Promo Bot", email: "freebie@gmail.com" },
    subject: "AMAZING FREE GIFT COLLAB FOR YOU BRO!!!",
    bodyText: `Dear Friend,

We see your channel is very nice. We want to send you 2 FREE plastic phone covers worth $8. In return, please make a dedicated 10-minute video reviewing our store and put our link. We cannot pay cash money right now, only free gifts.

Reply with your home address immediately.`,
  },
];

export async function GET() {
  return NextResponse.json({
    success: true,
    presets: SAMPLE_INBOUND_DEALS.map((d) => ({
      id: d.id,
      name: d.name,
      brand: d.brand,
      sender: d.sender,
      subject: d.subject,
    })),
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const presetId = body.presetId;

    const sample = SAMPLE_INBOUND_DEALS.find((d) => d.id === presetId) || SAMPLE_INBOUND_DEALS[0];

    const result = await processInboundEmailAutomation({
      subject: sample.subject,
      bodyText: sample.bodyText,
      sender: sample.sender,
    });

    return NextResponse.json({
      success: true,
      sampleUsed: sample.name,
      result,
    });
  } catch (error) {
    logger.error({ error }, "Error running simulation pipeline");
    return NextResponse.json(
      { success: false, error: "Failed to simulate automation" },
      { status: 500 }
    );
  }
}
