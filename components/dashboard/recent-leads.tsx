"use client";

import React, { useState } from "react";
import {
  Building2,
  PhoneCall,
  MapPin,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatINR } from "@/lib/utils";
import { INITIAL_VIZAG_LEADS, VizagApartmentLead } from "@/lib/data/vizag-apartments";
import { CallingAgentRunner } from "./calling-agent-runner";

export function RecentLeads() {
  const [leads, setLeads] = useState<VizagApartmentLead[]>(INITIAL_VIZAG_LEADS.slice(0, 5));
  const [selectedCallLeadId, setSelectedCallLeadId] = useState<string | null>(null);

  const getStatusBadge = (status: VizagApartmentLead["status"]) => {
    switch (status) {
      case "won":
        return <Badge variant="success">Won / Active</Badge>;
      case "demo_scheduled":
        return (
          <Badge variant="purple" className="flex items-center gap-1">
            <Sparkles className="h-2.5 w-2.5" />
            Demo Booked
          </Badge>
        );
      case "quotation":
        return <Badge variant="info">Quotation Sent</Badge>;
      case "called":
        return <Badge variant="default">Pitch Done</Badge>;
      case "call_queued":
        return <Badge variant="warning">Call Queued</Badge>;
      case "new":
        return <Badge variant="outline">New Prospect</Badge>;
      case "lost":
        return <Badge variant="danger">Not Interested</Badge>;
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return "text-emerald-400 bg-emerald-500/10 border-emerald-500/20";
    if (score >= 80) return "text-indigo-400 bg-indigo-500/10 border-indigo-500/20";
    if (score >= 70) return "text-amber-400 bg-amber-500/10 border-amber-500/20";
    return "text-slate-400 bg-slate-800 border-slate-700";
  };

  const handleCallCompleted = (leadId: string, outcome: string) => {
    setLeads((prev) =>
      prev.map((l) =>
        l.id === leadId || l.id.includes(leadId.replace("-", ""))
          ? { ...l, status: "demo_scheduled", lastCallOutcome: outcome, lastCallDate: "Just now" }
          : l
      )
    );
  };

  return (
    <Card className="border border-slate-800 bg-slate-950/60 backdrop-blur-xl">
      <CardHeader className="flex flex-row items-center justify-between pb-3">
        <div>
          <CardTitle className="text-base text-white flex items-center gap-2">
            <Building2 className="h-4 w-4 text-emerald-400" />
            Visakhapatnam Apartments Pipeline
          </CardTitle>
          <CardDescription>
            AI-scored gated communities, RWA committees & calling queue
          </CardDescription>
        </div>
        <Link
          href="/dashboard/leads"
          className="text-xs text-emerald-400 hover:text-emerald-300 flex items-center gap-1 font-medium transition-colors"
        >
          View all 42 Societies <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </CardHeader>

      <CardContent className="pt-0">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-800/80 text-slate-400">
                <th className="pb-2.5 font-medium">Apartment / Locality</th>
                <th className="pb-2.5 font-medium">Contact Person</th>
                <th className="pb-2.5 font-medium">Units</th>
                <th className="pb-2.5 font-medium">AI Score</th>
                <th className="pb-2.5 font-medium">Pipeline Stage</th>
                <th className="pb-2.5 font-medium">Est. Value</th>
                <th className="pb-2.5 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {leads.map((lead) => (
                <tr key={lead.id} className="group hover:bg-slate-900/40 transition-colors">
                  <td className="py-3 font-semibold text-white">
                    <div className="flex flex-col">
                      <span className="text-slate-100 font-medium">{lead.name}</span>
                      <span className="text-[11px] text-slate-400 flex items-center gap-1">
                        <MapPin className="h-2.5 w-2.5 text-slate-500" />
                        {lead.area}, Vizag
                      </span>
                    </div>
                  </td>

                  <td className="py-3 text-slate-300">
                    <div className="font-medium text-slate-200">{lead.contactPerson}</div>
                    <div className="text-[11px] text-slate-400">
                      {lead.role} • {lead.phone}
                    </div>
                  </td>

                  <td className="py-3 text-slate-300">
                    <span className="font-mono text-slate-200 font-medium">{lead.units}</span>
                    <span className="text-[10px] text-slate-500 ml-1">Flats</span>
                  </td>

                  <td className="py-3">
                    <span
                      className={`px-2 py-0.5 rounded-full border text-[11px] font-bold ${getScoreColor(
                        lead.score
                      )}`}
                    >
                      {lead.score}/100
                    </span>
                  </td>

                  <td className="py-3">{getStatusBadge(lead.status)}</td>

                  <td className="py-3 font-mono font-medium text-emerald-400">
                    {formatINR(lead.monthlyValue)}
                    <span className="text-[10px] text-slate-500 font-normal">/mo</span>
                  </td>

                  <td className="py-3 text-right">
                    <button
                      onClick={() => setSelectedCallLeadId(lead.id)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/20 text-[11px] font-medium transition-all"
                    >
                      <PhoneCall className="h-3 w-3" />
                      <span>Call AI</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Hidden or triggered caller runner */}
        {selectedCallLeadId && (
          <div className="mt-3 pt-3 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
            <span>
              Triggering AI Telecaller for <strong>{selectedCallLeadId}</strong>...
            </span>
            <CallingAgentRunner
              presetLeadId={selectedCallLeadId}
              onModalClose={() => setSelectedCallLeadId(null)}
              onCallCompleted={handleCallCompleted}
            />
          </div>
        )}
      </CardContent>
    </Card>
  );
}
