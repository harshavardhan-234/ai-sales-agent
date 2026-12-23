"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  PhoneCall,
  Users,
  Building2,
  CheckSquare,
  Send,
  MessageSquare,
  DollarSign,
  Settings,
  Sparkles,
  Bot,
  Zap,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navigationItems = [
  { name: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { name: "Vizag Apartments", href: "/dashboard/leads", icon: Building2 },
  { name: "RWA Proposals", href: "/dashboard/approvals", icon: CheckSquare, badge: "2" },
  { name: "Call Logs & Outreach", href: "/dashboard/emails", icon: PhoneCall },
  { name: "Gated Communities", href: "/dashboard/brands", icon: Users },
  { name: "Deals & Contracts", href: "/dashboard/deals", icon: DollarSign },
  { name: "Conversations", href: "/dashboard/conversations", icon: MessageSquare },
  { name: "WhatsApp Campaigns", href: "/dashboard/campaigns", icon: Send },
  { name: "Settings", href: "/dashboard/settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 border-r border-slate-800/80 bg-slate-950/80 backdrop-blur-xl flex flex-col justify-between shrink-0 h-screen sticky top-0">
      <div>
        {/* Brand Logo Header */}
        <div className="h-16 flex items-center gap-3 px-6 border-b border-slate-800/60">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-emerald-600 via-teal-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-emerald-500/30">
            <Building2 className="h-5 w-5 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-white tracking-tight text-sm">Smart Residency</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-semibold border border-emerald-500/30">
                AI
              </span>
            </div>
            <p className="text-[11px] text-slate-400">Vizag Apartment Agent</p>
          </div>
        </div>

        {/* AI Agent Status Pill */}
        <div className="mx-4 mt-4 p-3 rounded-lg bg-emerald-950/30 border border-emerald-500/20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-xs font-medium text-slate-300">AI Telecaller Active</span>
          </div>
          <Zap className="h-3.5 w-3.5 text-emerald-400" />
        </div>

        {/* Navigation items */}
        <nav className="px-3 mt-4 space-y-1">
          {navigationItems.map((item) => {
            const isActive =
              item.href === "/dashboard"
                ? pathname === "/dashboard"
                : pathname?.startsWith(item.href);
            const Icon = item.icon;

            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-all group",
                  isActive
                    ? "bg-emerald-600/15 text-emerald-400 border border-emerald-500/30 shadow-sm"
                    : "text-slate-400 hover:text-slate-100 hover:bg-slate-900/60"
                )}
              >
                <div className="flex items-center gap-3">
                  <Icon
                    className={cn(
                      "h-4 w-4 transition-colors",
                      isActive ? "text-emerald-400" : "text-slate-500 group-hover:text-slate-300"
                    )}
                  />
                  <span>{item.name}</span>
                </div>
                {item.badge && (
                  <span className="px-1.5 py-0.5 text-[10px] font-bold rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Region & Organization Profile Footer */}
      <div className="p-4 border-t border-slate-800/60">
        <div className="flex items-center gap-3 p-2 rounded-lg bg-slate-900/50 border border-slate-800/40">
          <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-emerald-500 to-teal-500 flex items-center justify-center font-bold text-white text-xs">
            SR
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-white truncate">Smart Residency</p>
            <p className="text-[11px] text-slate-400 truncate flex items-center gap-0.5">
              <MapPin className="h-2.5 w-2.5 text-slate-500" />
              Visakhapatnam Region
            </p>
          </div>
          <Sparkles className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
        </div>
      </div>
    </aside>
  );
}
