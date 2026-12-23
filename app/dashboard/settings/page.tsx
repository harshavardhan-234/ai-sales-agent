"use client";

import React, { useState } from "react";
import { Settings, Youtube, Mail, Bot, Shield, Save, Check } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function SettingsPage() {
  const [saved, setSaved] = useState(false);
  const [minBudget, setMinBudget] = useState(1500);
  const [channelName, setChannelName] = useState("Tech & Coding Odyssey");
  const [subscribers, setSubscribers] = useState(154000);
  const [avgViews, setAvgViews] = useState(45000);
  const [requireApproval, setRequireApproval] = useState(true);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
            <Settings className="h-5 w-5 text-indigo-400" />
            Agent & Creator Profile Settings
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Configure how the AI agent calculates rates, personalizes pitches, and interacts with Gmail.
          </p>
        </div>
        <Button variant="primary" size="sm" onClick={handleSave}>
          {saved ? (
            <>
              <Check className="h-3.5 w-3.5 mr-1" /> Saved!
            </>
          ) : (
            <>
              <Save className="h-3.5 w-3.5 mr-1" /> Save Settings
            </>
          )}
        </Button>
      </div>

      {/* Creator Profile */}
      <Card className="border border-slate-800">
        <CardHeader className="pb-4">
          <CardTitle className="text-sm text-white">
            <Youtube className="h-4 w-4 text-red-500" />
            YouTube Channel Profile
          </CardTitle>
          <CardDescription>
            The Outreach & Research agents use this information to calculate audience alignment and sponsorship rates.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 pt-0 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-slate-400 block mb-1">Channel Name</label>
              <input
                type="text"
                value={channelName}
                onChange={(e) => setChannelName(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-slate-200 focus:outline-none focus:border-indigo-500"
              />
            </div>
            <div>
              <label className="text-slate-400 block mb-1">Channel Niche</label>
              <input
                type="text"
                defaultValue="AI, Developer Tools, Coding Tutorials"
                className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-slate-200 focus:outline-none focus:border-indigo-500"
              />
            </div>
            <div>
              <label className="text-slate-400 block mb-1">Subscribers</label>
              <input
                type="number"
                value={subscribers}
                onChange={(e) => setSubscribers(Number(e.target.value))}
                className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-slate-200 focus:outline-none focus:border-indigo-500 font-mono"
              />
            </div>
            <div>
              <label className="text-slate-400 block mb-1">Average 30-Day Video Views</label>
              <input
                type="number"
                value={avgViews}
                onChange={(e) => setAvgViews(Number(e.target.value))}
                className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-slate-200 focus:outline-none focus:border-indigo-500 font-mono"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Pricing & AI Guardrails */}
      <Card className="border border-slate-800">
        <CardHeader className="pb-4">
          <CardTitle className="text-sm text-white">
            <Shield className="h-4 w-4 text-emerald-400" />
            Pricing Floor & AI Guardrails
          </CardTitle>
          <CardDescription>
            Strict rules and constraints enforced on all autonomous agents.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 pt-0 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-slate-400 block mb-1">Minimum Sponsorship Budget ($ USD)</label>
              <input
                type="number"
                value={minBudget}
                onChange={(e) => setMinBudget(Number(e.target.value))}
                className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-slate-200 focus:outline-none focus:border-indigo-500 font-mono"
              />
              <span className="text-[11px] text-slate-500 mt-1 block">
                Offers below this will trigger polite counter-proposals or auto-decline recommendations.
              </span>
            </div>
            <div>
              <label className="text-slate-400 block mb-1">Follow-up Schedule (Days)</label>
              <input
                type="text"
                defaultValue="3, 7, 14"
                className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-slate-200 focus:outline-none focus:border-indigo-500 font-mono"
              />
              <span className="text-[11px] text-slate-500 mt-1 block">
                Days after initial contact before subsequent follow-up drafts are queued.
              </span>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between">
            <div>
              <span className="font-semibold text-white block">Require Human Approval Before Sending</span>
              <span className="text-[11px] text-slate-400">
                All generated emails will pause in the approval queue until you confirm.
              </span>
            </div>
            <input
              type="checkbox"
              checked={requireApproval}
              onChange={(e) => setRequireApproval(e.target.checked)}
              className="h-4 w-4 rounded border-slate-700 bg-slate-900 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
