import React from "react";
import {
  Users,
  Flame,
  CheckSquare,
  DollarSign,
  TrendingUp,
  ArrowUpRight,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";

interface StatsProps {
  stats: {
    totalLeads: number;
    hotLeads: number;
    pendingApprovals: number;
    activeConversations: number;
    totalDeals: number;
    potentialRevenue: number;
    expectedRevenue: number;
    totalEmails: number;
  };
}

export function OverviewStats({ stats }: StatsProps) {
  const cards = [
    {
      title: "Potential Pipeline",
      value: formatCurrency(stats.potentialRevenue),
      subtext: `Expected: ${formatCurrency(stats.expectedRevenue)}`,
      icon: DollarSign,
      gradient: "from-emerald-500/20 to-teal-500/10",
      iconColor: "text-emerald-400",
      borderColor: "border-emerald-500/20",
      growth: "+24% this month",
    },
    {
      title: "Pending Approvals",
      value: stats.pendingApprovals.toString(),
      subtext: "AI drafts awaiting your review",
      icon: CheckSquare,
      gradient: "from-amber-500/20 to-orange-500/10",
      iconColor: "text-amber-400",
      borderColor: "border-amber-500/20",
      badge: "Action Required",
    },
    {
      title: "Hot Leads (AI 80+)",
      value: stats.hotLeads.toString(),
      subtext: `Out of ${stats.totalLeads} total tracked leads`,
      icon: Flame,
      gradient: "from-purple-500/20 to-indigo-500/10",
      iconColor: "text-purple-400",
      borderColor: "border-purple-500/20",
      growth: "High match",
    },
    {
      title: "Active Conversations",
      value: stats.activeConversations.toString(),
      subtext: `${stats.totalDeals} formal deal negotiations`,
      icon: Users,
      gradient: "from-sky-500/20 to-blue-500/10",
      iconColor: "text-sky-400",
      borderColor: "border-sky-500/20",
      growth: "Active threads",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card, index) => {
        const Icon = card.icon;
        return (
          <Card
            key={index}
            className={`border ${card.borderColor} relative overflow-hidden group hover:border-slate-700 transition-all duration-300`}
          >
            <div
              className={`absolute -right-6 -bottom-6 w-24 h-24 rounded-full bg-gradient-to-br ${card.gradient} blur-2xl group-hover:scale-150 transition-transform duration-500`}
            />
            <CardContent className="p-5 flex flex-col justify-between h-full">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-400">{card.title}</span>
                <div className={`p-2 rounded-lg bg-slate-900/80 border border-slate-800 ${card.iconColor}`}>
                  <Icon className="h-4 w-4" />
                </div>
              </div>

              <div className="mt-3">
                <div className="text-2xl font-bold text-white tracking-tight">{card.value}</div>
                <div className="mt-1 flex items-center justify-between text-[11px] text-slate-400">
                  <span>{card.subtext}</span>
                  {card.growth && (
                    <span className="flex items-center text-emerald-400 font-medium ml-1">
                      <ArrowUpRight className="h-3 w-3 mr-0.5" />
                      {card.growth}
                    </span>
                  )}
                  {card.badge && (
                    <span className="text-amber-400 font-semibold px-1.5 py-0.5 rounded bg-amber-500/10 border border-amber-500/20">
                      {card.badge}
                    </span>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
