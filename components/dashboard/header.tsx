"use client";

import React, { useState } from "react";
import {
  Bell,
  Search,
  RefreshCw,
  Plus,
  MailCheck,
  CheckCircle2,
  PhoneCall,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function Header() {
  const [syncing, setSyncing] = useState(false);
  const [synced, setSynced] = useState(false);

  const [syncStatusText, setSyncStatusText] = useState("Just now");

  const handleSync = async () => {
    setSyncing(true);
    try {
      const res = await fetch("/api/gmail/sync", { method: "POST" });
      const data = await res.json();
      if (data.connected) {
        setSyncStatusText("Active (" + (data.syncedCount || 0) + " new)");
        setSynced(true);
      } else {
        setSyncStatusText("Simulated Mode");
        setSynced(true);
      }
      if (typeof window !== "undefined") {
        window.dispatchEvent(new CustomEvent("dealpilot:refresh-approvals"));
      }
    } catch {
      setSyncStatusText("Offline");
      setSynced(true);
    } finally {
      setSyncing(false);
      setTimeout(() => setSynced(false), 3000);
    }
  };

  return (
    <header className="h-16 border-b border-slate-800/80 bg-slate-950/60 backdrop-blur-xl px-6 flex items-center justify-between sticky top-0 z-30">
      {/* Search Input */}
      <div className="relative w-80">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
        <input
          type="text"
          placeholder="Search Vizag apartments, RWA committees, contacts..."
          className="w-full bg-slate-900/60 border border-slate-800 text-xs text-slate-200 pl-9 pr-4 py-2 rounded-lg focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all placeholder:text-slate-500"
        />
      </div>

      {/* Action Buttons & Telecaller Status */}
      <div className="flex items-center gap-3">
        {/* Telecaller Status Indicator */}
        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900/70 border border-slate-800 text-xs text-slate-300">
          <PhoneCall className="h-3.5 w-3.5 text-emerald-400" />
          <span>AI Calling Agent:</span>
          <span className="text-emerald-400 font-mono text-[11px]">Ready (Vizag)</span>
        </div>

        {/* Sync / Refresh Button */}
        <Button
          variant="outline"
          size="sm"
          onClick={handleSync}
          disabled={syncing}
          className="relative text-xs"
        >
          {synced ? (
            <>
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
              <span>Synced!</span>
            </>
          ) : (
            <>
              <RefreshCw className={`h-3.5 w-3.5 ${syncing ? "animate-spin text-emerald-400" : ""}`} />
              <span>{syncing ? "Refreshing..." : "Sync Pipeline"}</span>
            </>
          )}
        </Button>

        {/* Notifications */}
        <button
          aria-label="View notifications"
          className="relative h-9 w-9 rounded-lg border border-slate-800 bg-slate-900/60 flex items-center justify-center text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-all cursor-pointer"
        >
          <Bell className="h-4 w-4" />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-emerald-500 ring-2 ring-slate-950" />
        </button>
      </div>
    </header>
  );
}
