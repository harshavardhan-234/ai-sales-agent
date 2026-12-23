"use client";

import React from "react";
import { PhoneCall, MessageSquare, CheckCircle, Sparkles, ArrowRight, MapPin, Volume2 } from "lucide-react";
import Link from "next/link";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface CommFeedItem {
  id: string;
  source: "ai_call" | "whatsapp" | "inbound_call";
  prospectName: string;
  society: string;
  area: string;
  phone: string;
  summary: string;
  outcomeBadge: string;
  sentiment: "positive" | "interested" | "followup";
  timeAgo: string;
}

const mockComms: CommFeedItem[] = [
  {
    id: "c-1",
    source: "ai_call",
    prospectName: "K. Rama Rao (President)",
    society: "MVV City",
    area: "Madhurawada",
    phone: "+91 98480 12345",
    summary:
      "Spoke for 3m 40s in Telugu. Addressed security guard usability objection. Confirmed on-site live demo for Saturday at 5:00 PM.",
    outcomeBadge: "Demo Booked",
    sentiment: "positive",
    timeAgo: "15m ago",
  },
  {
    id: "c-2",
    source: "ai_call",
    prospectName: "P. Satyanarayana (Secretary)",
    society: "Oxygen Towers",
    area: "Seethammadhara",
    phone: "+91 98850 54321",
    summary:
      "Requested formal quotation for 420 flats with WhatsApp maintenance billing module before Sunday RWA committee review.",
    outcomeBadge: "Quotation Pending",
    sentiment: "interested",
    timeAgo: "1h ago",
  },
  {
    id: "c-3",
    source: "whatsapp",
    prospectName: "V. Suresh Kumar (Manager)",
    society: "MK Gold Coast",
    area: "Yendada",
    phone: "+91 97012 34567",
    summary:
      "Automated WhatsApp message delivered with Smart Residency feature brochure and pricing deck. Read receipt acknowledged.",
    outcomeBadge: "Brochure Viewed",
    sentiment: "followup",
    timeAgo: "3h ago",
  },
  {
    id: "c-4",
    source: "ai_call",
    prospectName: "M. Appala Raju (Treasurer)",
    society: "Sujatha Residency",
    area: "Gajuwaka",
    phone: "+91 99887 66554",
    summary:
      "Receptive pitch. Wants to present automated WhatsApp maintenance due alerts to executive committee next week.",
    outcomeBadge: "Follow-up Queued",
    sentiment: "interested",
    timeAgo: "Yesterday",
  },
];

export function RecentEmails() {
  const getBadge = (item: CommFeedItem) => {
    switch (item.sentiment) {
      case "positive":
        return <Badge variant="success">{item.outcomeBadge}</Badge>;
      case "interested":
        return <Badge variant="purple">{item.outcomeBadge}</Badge>;
      case "followup":
        return <Badge variant="info">{item.outcomeBadge}</Badge>;
    }
  };

  return (
    <Card className="border border-slate-800 bg-slate-950/60 backdrop-blur-xl">
      <CardHeader className="flex flex-row items-center justify-between pb-3">
        <div>
          <CardTitle className="text-base text-white flex items-center gap-2">
            <Volume2 className="h-4 w-4 text-teal-400" />
            Live AI Telecalling & WhatsApp Activity
          </CardTitle>
          <CardDescription>
            Outbound call logs & transcripts with Visakhapatnam apartment RWAs
          </CardDescription>
        </div>
        <Link
          href="/dashboard/conversations"
          className="text-xs text-teal-400 hover:text-teal-300 flex items-center gap-1 font-medium transition-colors"
        >
          View all transcripts <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </CardHeader>

      <CardContent className="pt-0 space-y-3">
        {mockComms.map((item) => (
          <div
            key={item.id}
            className="p-3.5 rounded-xl bg-slate-900/40 border border-slate-800/80 hover:border-slate-700 transition-colors"
          >
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-white">{item.society}</span>
                <span className="text-[11px] text-slate-400 flex items-center gap-0.5">
                  <MapPin className="h-2.5 w-2.5 text-slate-500" />
                  {item.area}
                </span>
                <span className="text-[11px] text-slate-500 font-mono">({item.phone})</span>
              </div>
              <div className="flex items-center gap-2">
                {getBadge(item)}
                <span className="text-[11px] text-slate-500">{item.timeAgo}</span>
              </div>
            </div>

            <div className="text-xs text-slate-300 mb-1.5 flex items-center gap-1.5">
              <span className="text-slate-400 font-medium">{item.prospectName}:</span>
            </div>

            <div className="flex items-start gap-1.5 text-[11px] text-slate-300 bg-slate-950/60 p-2.5 rounded-lg border border-slate-800/60">
              {item.source === "ai_call" ? (
                <PhoneCall className="h-3.5 w-3.5 text-emerald-400 shrink-0 mt-0.5" />
              ) : (
                <MessageSquare className="h-3.5 w-3.5 text-sky-400 shrink-0 mt-0.5" />
              )}
              <span className="leading-relaxed">{item.summary}</span>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
