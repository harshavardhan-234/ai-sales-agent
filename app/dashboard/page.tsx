import React from "react";
import { OverviewStats } from "@/components/dashboard/overview-stats";
import { PendingApprovals } from "@/components/dashboard/pending-approvals";
import { RecentLeads } from "@/components/dashboard/recent-leads";
import { RecentEmails } from "@/components/dashboard/recent-emails";
import { Sparkles, Bot, Building2, MapPin, PhoneCall } from "lucide-react";
import { CallingAgentRunner } from "@/components/dashboard/calling-agent-runner";

export default async function DashboardPage() {
  // Metrics tailored for Smart Residency in Visakhapatnam
  const stats = {
    totalLeads: 42,
    hotLeads: 12,
    pendingApprovals: 2,
    activeConversations: 18,
    totalDeals: 6,
    potentialRevenue: 1480000,
    expectedRevenue: 980000,
    totalEmails: 84,
  };

  return (
    <div className="space-y-8">
      {/* Top Banner / Smart Residency Vizag Header */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-emerald-950/60 via-slate-900/90 to-teal-950/40 border border-emerald-500/20 backdrop-blur-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 w-80 h-full bg-emerald-500/10 blur-3xl pointer-events-none" />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1.5">
                <Bot className="h-3 w-3 text-emerald-400" />
                AI Telecalling & Sales Agent Active
              </span>
              <span className="text-xs text-slate-400 font-mono">Vizag Region Engine</span>
            </div>
            <h1 className="text-2xl font-bold text-white tracking-tight">
              Good morning, Smart Residency Team
            </h1>
            <p className="text-xs text-slate-300 mt-1 max-w-xl leading-relaxed">
              Your AI Sales Agent is actively prospecting Visakhapatnam apartment associations (RWAs), gated communities, and builders. Dialing Telugu/English pitches, answering resident objections, and booking on-site demos.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <CallingAgentRunner />

            <div className="flex items-center gap-3 bg-slate-950/70 border border-slate-800 p-3 rounded-xl">
              <div className="h-9 w-9 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                <Building2 className="h-5 w-5" />
              </div>
              <div>
                <div className="text-xs font-semibold text-white flex items-center gap-1">
                  <span>Visakhapatnam, AP</span>
                </div>
                <div className="text-[11px] text-slate-400">
                  42 Tracked Societies • 8,400+ Units
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* KPI Metric Cards */}
      <OverviewStats stats={stats} />

      {/* Pending Approvals (Human-in-the-loop priority for RWA proposals) */}
      <PendingApprovals />

      {/* 2-Column Grid: Pipeline Leads & Live Calls/Comms */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RecentLeads />
        <RecentEmails />
      </div>
    </div>
  );
}
