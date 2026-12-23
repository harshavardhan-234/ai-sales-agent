"use client";

import React, { useState } from "react";
import {
  Sparkles,
  Bot,
  Zap,
  Play,
  CheckCircle2,
  AlertCircle,
  Clock,
  ArrowRight,
  ShieldCheck,
  Building2,
  Mail,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface AutomationRunnerProps {
  onCompleted?: () => void;
}

export function AutomationRunner({ onCompleted }: AutomationRunnerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"preset" | "custom">("preset");
  const [selectedPreset, setSelectedPreset] = useState("deal-supabase");
  const [isRunning, setIsRunning] = useState(false);
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  // Custom email state
  const [customSubject, setCustomSubject] = useState(
    "Sponsorship Inquiry: Q4 Developer Tools Campaign"
  );
  const [customSenderName, setCustomSenderName] = useState("Sarah Jenkins");
  const [customSenderEmail, setCustomSenderEmail] = useState("sarah@linear.app");
  const [customBody, setCustomBody] = useState(
    `Hi Alex,\n\nI love your recent deep-dives on developer productivity. We are launching Linear Asks and would love to sponsor an integrated 60-second spot in an upcoming video. Our budget is around $3,000 for this placement.\n\nLet me know if you have openings in November!`
  );

  const presets = [
    {
      id: "deal-supabase",
      name: "Supabase",
      tag: "High Budget ($3,500)",
      badge: "Tech / DevTools",
      desc: "PostgreSQL & Auth features, direct match with channel niche.",
    },
    {
      id: "deal-nordvpn",
      name: "NordVPN",
      tag: "Dual Placement ($5,600)",
      badge: "Cybersecurity",
      desc: "Standard 60-90s mid-roll tier offer across 2 videos.",
    },
    {
      id: "deal-notion",
      name: "Notion",
      tag: "Flat Fee ($3,000)",
      badge: "Productivity",
      desc: "Engineering wiki & AI integration for software teams.",
    },
    {
      id: "deal-scam-barter",
      name: "Shady Phone Case (Spam/Barter)",
      tag: "Free Gifts Only ($0)",
      badge: "Spam Alert",
      desc: "Low-effort barter offer, AI should flag low score & refuse pitch.",
    },
  ];

  const handleRunAutomation = async () => {
    setIsRunning(true);
    setCurrentStep(1); // Ingestion
    setError(null);
    setResult(null);

    try {
      // Simulate visual progress stages for agent transparency
      setTimeout(() => setCurrentStep(2), 350); // Classification
      setTimeout(() => setCurrentStep(3), 750); // Brand Research & Scoring
      setTimeout(() => setCurrentStep(4), 1150); // Pitch Generation

      let res;
      if (activeTab === "preset") {
        res = await fetch("/api/automation/simulate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ presetId: selectedPreset }),
        });
      } else {
        res = await fetch("/api/automation/process", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            subject: customSubject,
            bodyText: customBody,
            sender: { name: customSenderName, email: customSenderEmail },
          }),
        });
      }

      const data = await res.json();
      if (!data.success) {
        throw new Error(data.error || "Automation failed");
      }

      setCurrentStep(5); // Complete & Queued
      setResult(data.result);

      // Trigger event for pending approvals refresh
      if (typeof window !== "undefined") {
        window.dispatchEvent(new CustomEvent("dealpilot:refresh-approvals"));
      }

      if (onCompleted) {
        onCompleted();
      }
    } catch (err: any) {
      setError(err.message || "Failed to run automation");
    } finally {
      setIsRunning(false);
    }
  };

  return (
    <>
      <Button
        variant="primary"
        size="sm"
        onClick={() => setIsOpen(true)}
        className="relative overflow-hidden group shadow-lg shadow-indigo-600/25 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 border-0"
      >
        <Zap className="h-3.5 w-3.5 mr-1.5 text-amber-300 animate-pulse" />
        <span className="font-semibold text-xs">Run AI Automation</span>
      </Button>

      {isOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative text-left">
            {/* Modal Header */}
            <div className="p-6 border-b border-slate-800 flex items-center justify-between sticky top-0 bg-slate-900/90 backdrop-blur-md z-10">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                  <Bot className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    Autonomous Sales Agent Pipeline
                    <Badge variant="success" className="text-[10px]">
                      Live Engine
                    </Badge>
                  </h3>
                  <p className="text-xs text-slate-400">
                    Test how the AI monitors inquiries, researches brands, scores fit, and queues drafts.
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Tab Selector */}
              <div className="flex border-b border-slate-800 text-xs font-medium">
                <button
                  onClick={() => setActiveTab("preset")}
                  className={`pb-3 px-4 flex items-center gap-2 border-b-2 transition-all ${
                    activeTab === "preset"
                      ? "border-indigo-500 text-indigo-400 font-semibold"
                      : "border-transparent text-slate-400 hover:text-slate-300"
                  }`}
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  Preset Brand Inquiries
                </button>
                <button
                  onClick={() => setActiveTab("custom")}
                  className={`pb-3 px-4 flex items-center gap-2 border-b-2 transition-all ${
                    activeTab === "custom"
                      ? "border-indigo-500 text-indigo-400 font-semibold"
                      : "border-transparent text-slate-400 hover:text-slate-300"
                  }`}
                >
                  <Mail className="h-3.5 w-3.5" />
                  Custom Inbound Email
                </button>
              </div>

              {/* Tab 1: Presets */}
              {activeTab === "preset" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {presets.map((preset) => {
                    const isSelected = selectedPreset === preset.id;
                    return (
                      <div
                        key={preset.id}
                        onClick={() => setSelectedPreset(preset.id)}
                        className={`p-3.5 rounded-xl border cursor-pointer transition-all ${
                          isSelected
                            ? "bg-indigo-950/40 border-indigo-500 ring-1 ring-indigo-500"
                            : "bg-slate-950/50 border-slate-800 hover:border-slate-700"
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-semibold text-white text-xs">{preset.name}</span>
                          <span
                            className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${
                              preset.badge === "Spam Alert"
                                ? "bg-rose-500/20 text-rose-300 border border-rose-500/30"
                                : "bg-indigo-500/20 text-indigo-300 border border-indigo-500/30"
                            }`}
                          >
                            {preset.badge}
                          </span>
                        </div>
                        <div className="text-[11px] font-mono text-emerald-400 mb-1">{preset.tag}</div>
                        <p className="text-[11px] text-slate-400 line-clamp-2">{preset.desc}</p>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Tab 2: Custom Email */}
              {activeTab === "custom" && (
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-[11px] text-slate-400 block mb-1">Sender Name</label>
                      <input
                        type="text"
                        value={customSenderName}
                        onChange={(e) => setCustomSenderName(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] text-slate-400 block mb-1">Sender Email</label>
                      <input
                        type="email"
                        value={customSenderEmail}
                        onChange={(e) => setCustomSenderEmail(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-[11px] text-slate-400 block mb-1">Subject</label>
                    <input
                      type="text"
                      value={customSubject}
                      onChange={(e) => setCustomSubject(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] text-slate-400 block mb-1">Email Body</label>
                    <textarea
                      rows={4}
                      value={customBody}
                      onChange={(e) => setCustomBody(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-xs text-white focus:outline-none focus:border-indigo-500 font-sans"
                    />
                  </div>
                </div>
              )}

              {/* Run Button */}
              <div className="pt-2">
                <Button
                  variant="primary"
                  onClick={handleRunAutomation}
                  disabled={isRunning}
                  className="w-full py-2.5 text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2"
                >
                  {isRunning ? (
                    <>
                      <Clock className="h-4 w-4 animate-spin text-indigo-200" />
                      <span>AI Multi-Agents Processing Email...</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5 text-white" />
                      <span>Trigger AI Autonomous Pipeline</span>
                    </>
                  )}
                </Button>
              </div>

              {/* Live Multi-Agent Pipeline Visualization */}
              {(isRunning || result || error) && (
                <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-300 flex items-center gap-2">
                      <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
                      Pipeline Live Execution Trace
                    </span>
                    {result && (
                      <span className="text-[11px] font-mono text-emerald-400">
                        {result.executionTimeMs}ms total latency
                      </span>
                    )}
                  </div>

                  <div className="space-y-2 text-xs">
                    {/* Step 1 */}
                    <div className="flex items-center gap-2">
                      {currentStep >= 1 ? (
                        <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                      ) : (
                        <div className="h-4 w-4 rounded-full border border-slate-700 shrink-0" />
                      )}
                      <span className={currentStep >= 1 ? "text-slate-200" : "text-slate-500"}>
                        1. Ingest Inbound Email Message
                      </span>
                    </div>

                    {/* Step 2 */}
                    <div className="flex items-center gap-2">
                      {currentStep >= 2 ? (
                        <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                      ) : (
                        <div className="h-4 w-4 rounded-full border border-slate-700 shrink-0" />
                      )}
                      <span className={currentStep >= 2 ? "text-slate-200" : "text-slate-500"}>
                        2. Classification Agent: Category ({result?.extracted?.category || "Analyzing..."}), Intent & Budget Extraction
                      </span>
                    </div>

                    {/* Step 3 */}
                    <div className="flex items-center gap-2">
                      {currentStep >= 3 ? (
                        <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                      ) : (
                        <div className="h-4 w-4 rounded-full border border-slate-700 shrink-0" />
                      )}
                      <span className={currentStep >= 3 ? "text-slate-200" : "text-slate-500"}>
                        3. Brand Research & Lead Scoring: Fit Score ({result?.brandScore?.totalScore ? `${result.brandScore.totalScore}/100` : "Scoring..."}), Due Diligence
                      </span>
                    </div>

                    {/* Step 4 & 5 */}
                    <div className="flex items-center gap-2">
                      {currentStep >= 4 ? (
                        <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                      ) : (
                        <div className="h-4 w-4 rounded-full border border-slate-700 shrink-0" />
                      )}
                      <span className={currentStep >= 4 ? "text-slate-200" : "text-slate-500"}>
                        4. Pitch Generation Agent: Tailored reply pitch with creator pricing floor ($2,500)
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      {currentStep >= 5 ? (
                        <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                      ) : (
                        <div className="h-4 w-4 rounded-full border border-slate-700 shrink-0" />
                      )}
                      <span className={currentStep >= 5 ? "text-emerald-400 font-semibold" : "text-slate-500"}>
                        5. Queued into Human Approval Queue (Awaiting your review!)
                      </span>
                    </div>
                  </div>

                  {/* Summary Box when Done */}
                  {result && (
                    <div className="mt-4 pt-3 border-t border-slate-800/80 bg-slate-900/60 p-3 rounded-lg space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-white">
                          Brand: {result.brandScore.brandName}
                        </span>
                        <Badge
                          variant={result.brandScore.totalScore >= 70 ? "success" : "warning"}
                        >
                          Score: {result.brandScore.totalScore}/100
                        </Badge>
                      </div>

                      {result.pitch ? (
                        <div className="text-[11px] text-slate-300 bg-slate-950 p-2 rounded border border-slate-800 font-mono line-clamp-3">
                          {result.pitch.body}
                        </div>
                      ) : (
                        <div className="text-[11px] text-rose-400 bg-rose-950/20 p-2 rounded border border-rose-900/30">
                          Low score or barter detected ({result.brandScore.totalScore}/100). No pitch queued to protect creator brand integrity.
                        </div>
                      )}

                      <div className="flex items-center justify-end gap-2 pt-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setIsOpen(false);
                            // Scroll to approval queue
                            const el = document.getElementById("approval-queue-section");
                            if (el) el.scrollIntoView({ behavior: "smooth" });
                          }}
                          className="text-xs"
                        >
                          View in Approval Queue
                          <ArrowRight className="h-3.5 w-3.5 ml-1" />
                        </Button>
                      </div>
                    </div>
                  )}

                  {error && (
                    <div className="p-3 bg-rose-950/30 border border-rose-500/30 rounded-lg text-xs text-rose-300 flex items-center gap-2">
                      <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" />
                      <span>{error}</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
