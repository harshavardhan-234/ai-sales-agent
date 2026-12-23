import React from "react";
import { DollarSign, Plus } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const mockDealStages = [
  {
    title: "Negotiation (3)",
    total: "$9,500",
    deals: [
      { brand: "Supabase", amount: "$2,500", prob: "75%", deliverables: "1 Dedicated Integration" },
      { brand: "Vercel", amount: "$4,000", prob: "80%", deliverables: "1 Dedicated Video + Shorts" },
      { brand: "Resend", amount: "$3,000", prob: "60%", deliverables: "1 60s Integration" },
    ],
  },
  {
    title: "Contract Sent (1)",
    total: "$3,200",
    deals: [
      { brand: "Raycast", amount: "$3,200", prob: "90%", deliverables: "2 Dedicated Integrations" },
    ],
  },
  {
    title: "Won / Closed (2)",
    total: "$6,500",
    deals: [
      { brand: "Linear", amount: "$3,500", prob: "100%", deliverables: "Dedicated Showcase" },
      { brand: "Cursor", amount: "$3,000", prob: "100%", deliverables: "IDE Workflow Video" },
    ],
  },
];

export default function DealsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
            <DollarSign className="h-5 w-5 text-emerald-400" />
            Deal Negotiation Pipeline
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Kanban-style stage tracking from negotiation to signed contracts and revenue realization.
          </p>
        </div>
        <Button variant="primary" size="sm">
          <Plus className="h-3.5 w-3.5 mr-1.5" />
          Create Deal
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {mockDealStages.map((stage, idx) => (
          <div key={idx} className="space-y-3">
            <div className="flex items-center justify-between p-3 rounded-lg bg-slate-900/60 border border-slate-800">
              <span className="text-xs font-semibold text-white">{stage.title}</span>
              <span className="text-xs font-mono font-bold text-emerald-400">{stage.total}</span>
            </div>

            <div className="space-y-3">
              {stage.deals.map((deal, dIdx) => (
                <Card key={dIdx} className="border border-slate-800 p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-white text-sm">{deal.brand}</span>
                    <span className="font-mono text-emerald-400 font-bold text-xs">{deal.amount}</span>
                  </div>
                  <div className="text-[11px] text-slate-400">{deal.deliverables}</div>
                  <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[10px]">
                    <span className="text-slate-500">Close Probability:</span>
                    <span className="text-indigo-400 font-semibold">{deal.prob}</span>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
