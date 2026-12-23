import React from "react";
import { Send, Plus, BarChart3 } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const mockCampaigns = [
  {
    name: "Q4 Developer Tool Outreach",
    status: "active",
    niche: "DevTools & Cloud Infrastructure",
    leads: 28,
    sent: 24,
    replies: 9,
    dealsClosed: 2,
    conversionRate: "37.5%",
    revenue: "$6,500",
  },
  {
    name: "AI & LLM Infra Discovery",
    status: "draft",
    niche: "Vector Databases & AI Frameworks",
    leads: 15,
    sent: 0,
    replies: 0,
    dealsClosed: 0,
    conversionRate: "0%",
    revenue: "$0",
  },
];

export default function CampaignsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
            <Send className="h-5 w-5 text-indigo-400" />
            Outbound Sponsorship Campaigns
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Automated brand discovery, personalized pitches, and multi-step follow-up sequences.
          </p>
        </div>
        <Button variant="primary" size="sm">
          <Plus className="h-3.5 w-3.5 mr-1.5" />
          Create Campaign
        </Button>
      </div>

      <div className="space-y-4">
        {mockCampaigns.map((camp, idx) => (
          <Card key={idx} className="border border-slate-800 p-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-white text-sm">{camp.name}</h3>
                  <Badge variant={camp.status === "active" ? "success" : "default"}>
                    {camp.status.toUpperCase()}
                  </Badge>
                </div>
                <p className="text-xs text-slate-400 mt-0.5">{camp.niche}</p>
              </div>
              <span className="font-mono text-emerald-400 font-bold text-sm">
                Generated: {camp.revenue}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 pt-3 border-t border-slate-800/80 text-xs">
              <div>
                <span className="text-slate-500">Target Brands:</span>
                <p className="font-semibold text-white mt-0.5">{camp.leads}</p>
              </div>
              <div>
                <span className="text-slate-500">Emails Sent:</span>
                <p className="font-semibold text-white mt-0.5">{camp.sent}</p>
              </div>
              <div>
                <span className="text-slate-500">Replies:</span>
                <p className="font-semibold text-sky-400 mt-0.5">{camp.replies}</p>
              </div>
              <div>
                <span className="text-slate-500">Deals Won:</span>
                <p className="font-semibold text-emerald-400 mt-0.5">{camp.dealsClosed}</p>
              </div>
              <div>
                <span className="text-slate-500">Conversion:</span>
                <p className="font-semibold text-purple-400 mt-0.5">{camp.conversionRate}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
