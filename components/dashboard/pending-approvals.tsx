"use client";

import React, { useState, useEffect, useCallback } from "react";
import { CheckCircle2, XCircle, Edit3, Send, Sparkles, AlertCircle, Building2, RefreshCw } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface PendingItem {
  id: string;
  brandName: string;
  recipientEmail: string;
  subject: string;
  proposedBody: string;
  actionType: string;
  aiScore: number;
  reasoning: string;
  suggestedDeliverables: string[];
  budget: string;
}

const fallbackApprovals: PendingItem[] = [
  {
    id: "app-1",
    brandName: "Oxygen Towers (Seethammadhara)",
    recipientEmail: "oxygentowers.association@gmail.com",
    subject: "Smart Residency Proposal for Oxygen Towers RWA Committee (420 Flats)",
    proposedBody:
      "Respected President & Secretary garu,\n\nFollowing our discussion today with Sri P. Satyanarayana garu, we are pleased to submit the official Smart Residency deployment proposal for Oxygen Towers (420 Units, Seethammadhara):\n\n1. Smart Gate Guard App for 3 Entrance/Exit Gates (Simple Telugu UI, fast vehicle & visitor photo entry)\n2. Automated Resident & Visitor WhatsApp Alerts (Zero hardware cost)\n3. Automated UPI Maintenance Billing, WhatsApp due reminders, and digital payment receipts\n\nProposed Subscription: ₹18,000 / month (approx. ₹42 / flat / month).\n\nWe look forward to demonstrating the live app at your upcoming committee meeting this Sunday.\n\nWarm regards,\nSmart Residency Team | Visakhapatnam",
    actionType: "RWA Proposal & Quotation",
    aiScore: 92,
    reasoning: "High society readiness, 420 luxury units, committee specifically requested maintenance billing module.",
    suggestedDeliverables: ["3 Gate Guard Tablets", "WhatsApp UPI Integration", "Staff RFID Access"],
    budget: "₹18,000/mo",
  },
  {
    id: "app-2",
    brandName: "MVV City (Madhurawada)",
    recipientEmail: "president.mvvcity@gmail.com",
    subject: "Confirmation: Smart Residency Live Demonstration at MVV City (Saturday 5:00 PM)",
    proposedBody:
      "Dear Sri K. Rama Rao garu,\n\nThank you for taking our call today regarding Smart Residency. As agreed, our technical lead and community consultant will visit MVV City Association Office this Saturday at 5:00 PM for a 15-minute live demonstration for your executive committee.\n\nKey highlights for MVV City's 1,200 flats:\n• Pre-approval of visitors, cabs, and food delivery agents via resident app\n• Daily domestic staff attendance via QR code / mobile biometric\n• Special gated community introductory rate of ₹25/flat/month (₹30,000/mo total)\n\nLooking forward to meeting you and your committee members.\n\nBest regards,\nSmart Residency Team | Visakhapatnam",
    actionType: "Demo Confirmation & Pitch",
    aiScore: 96,
    reasoning: "Largest gated community in Madhurawada (1,200 flats), RWA President verbally confirmed on call.",
    suggestedDeliverables: ["Executive Demo", "Custom Pilot Trial (14 Days)", "Resident Onboarding Kit"],
    budget: "₹30,000/mo",
  },
];

export function PendingApprovals() {
  const [items, setItems] = useState<PendingItem[]>(fallbackApprovals);
  const [isLoading, setIsLoading] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editedText, setEditedText] = useState<{ [id: string]: string }>({});
  const [approvedIds, setApprovedIds] = useState<string[]>([]);
  const [actionFeedback, setActionFeedback] = useState<string | null>(null);

  const fetchApprovals = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/approvals");
      const data = await res.json();
      if (data.success && data.approvals && data.approvals.length > 0) {
        setItems(data.approvals);
      }
    } catch (err) {
      console.error("Failed to load approvals", err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchApprovals();

    const handleRefresh = () => {
      fetchApprovals();
    };

    window.addEventListener("dealpilot:refresh-approvals", handleRefresh);
    return () => {
      window.removeEventListener("dealpilot:refresh-approvals", handleRefresh);
    };
  }, [fetchApprovals]);

  const handleApprove = async (id: string) => {
    setApprovedIds((prev) => [...prev, id]);

    try {
      const editedBody = editedText[id];
      const res = await fetch(`/api/approvals/${id}/action`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "approve", editedBody }),
      });
      const data = await res.json();

      setActionFeedback(data.message || "Proposal approved & queued for sending!");
      setTimeout(() => setActionFeedback(null), 4000);
    } catch {
      // offline/mock fallback
      setActionFeedback("Proposal approved!");
      setTimeout(() => setActionFeedback(null), 3000);
    }

    setTimeout(() => {
      setItems((prev) => prev.filter((item) => item.id !== id));
      setApprovedIds((prev) => prev.filter((appId) => appId !== id));
    }, 1000);
  };

  const handleReject = async (id: string) => {
    try {
      await fetch(`/api/approvals/${id}/action`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "reject" }),
      });
    } catch {
      // fallback
    }

    setItems((prev) => prev.filter((item) => item.id !== id));
    setActionFeedback("Proposal rejected and archived.");
    setTimeout(() => setActionFeedback(null), 3000);
  };

  const handleStartEdit = (item: PendingItem) => {
    setEditingId(item.id);
    if (!editedText[item.id]) {
      setEditedText((prev) => ({ ...prev, [item.id]: item.proposedBody }));
    }
  };

  const handleSaveEdit = (id: string) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, proposedBody: editedText[id] } : item))
    );
    setEditingId(null);
  };

  return (
    <Card id="approval-queue-section" className="border border-slate-800">
      <CardHeader className="flex flex-row items-center justify-between pb-4">
        <div>
          <CardTitle className="text-base text-white flex items-center gap-2">
            <Building2 className="h-4 w-4 text-indigo-400" />
            Human-in-the-Loop: RWA Committee Proposals & Quotations
          </CardTitle>
          <CardDescription>
            AI drafts custom proposals and WhatsApp pitches following outbound calls. No quotation or pitch is sent without your review and approval.
          </CardDescription>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={fetchApprovals}
            disabled={isLoading}
            className="text-slate-400 hover:text-white h-7 px-2"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${isLoading ? "animate-spin" : ""}`} />
          </Button>
          <Badge variant="warning" className="font-semibold">
            {items.length} Pending Approval
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-4 pt-0">
        {actionFeedback && (
          <div className="p-3 bg-emerald-950/40 border border-emerald-500/30 rounded-lg text-xs text-emerald-300 flex items-center gap-2 transition-all">
            <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
            <span>{actionFeedback}</span>
          </div>
        )}

        {items.length === 0 ? (
          <div className="py-12 text-center text-slate-500 text-sm">
            <CheckCircle2 className="h-8 w-8 text-emerald-500 mx-auto mb-2 opacity-80" />
            All caught up! No pending drafts in the approval queue. Run the automation pipeline above to process new inquiries.
          </div>
        ) : (
          items.map((item) => {
            const isApproved = approvedIds.includes(item.id);
            const isEditing = editingId === item.id;

            return (
              <div
                key={item.id}
                className={`p-4 rounded-xl border transition-all ${
                  isApproved
                    ? "bg-emerald-950/20 border-emerald-500/40 opacity-80"
                    : "bg-slate-900/40 border-slate-800 hover:border-slate-700/80"
                }`}
              >
                {/* Header */}
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-800/60">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 font-bold text-xs">
                      <Building2 className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-white text-sm">{item.brandName}</span>
                        <span className="text-xs text-slate-400">({item.recipientEmail})</span>
                      </div>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-[11px] text-slate-400 font-mono">
                          Target Budget: <span className="text-emerald-400 font-semibold">{item.budget}</span>
                        </span>
                        <span className="text-slate-600">•</span>
                        <span className="text-[11px] text-slate-400">{item.actionType}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Badge variant={item.aiScore >= 90 ? "success" : "info"} className="text-xs">
                      AI Fit: {item.aiScore}/100
                    </Badge>
                  </div>
                </div>

                {/* AI Reasoning Pill */}
                <div className="mt-3 flex items-start gap-2 bg-indigo-950/20 border border-indigo-500/15 rounded-lg p-2.5 text-xs text-slate-300">
                  <AlertCircle className="h-4 w-4 text-indigo-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-indigo-300">AI Scoring & Fit Analysis: </span>
                    <span className="text-slate-300">{item.reasoning}</span>
                    <div className="flex flex-wrap gap-1.5 mt-1.5">
                      {item.suggestedDeliverables.map((d, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 bg-slate-900 rounded text-[10px] text-slate-300 border border-slate-800 font-mono"
                        >
                          {d}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Draft Content */}
                <div className="mt-3 bg-slate-950/80 rounded-lg p-3.5 border border-slate-800">
                  <div className="text-[11px] font-mono text-slate-400 mb-1.5">
                    Subject: <span className="text-slate-200">{item.subject}</span>
                  </div>

                  {isEditing ? (
                    <div className="space-y-2">
                      <textarea
                        value={editedText[item.id] ?? item.proposedBody}
                        onChange={(e) =>
                          setEditedText((prev) => ({ ...prev, [item.id]: e.target.value }))
                        }
                        rows={6}
                        className="w-full bg-slate-900 border border-indigo-500 rounded p-2 text-xs text-slate-100 focus:outline-none font-mono"
                      />
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setEditingId(null)}
                          className="text-xs"
                        >
                          Cancel
                        </Button>
                        <Button
                          variant="primary"
                          size="sm"
                          onClick={() => handleSaveEdit(item.id)}
                          className="text-xs"
                        >
                          Save Changes
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="text-xs text-slate-200 whitespace-pre-line leading-relaxed font-sans">
                      {item.proposedBody}
                    </div>
                  )}
                </div>

                {/* Actions Footer */}
                <div className="mt-4 flex items-center justify-between pt-2 border-t border-slate-800/40">
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleStartEdit(item)}
                      disabled={isApproved || isEditing}
                      className="text-xs text-slate-400 hover:text-white"
                    >
                      <Edit3 className="h-3.5 w-3.5 mr-1" />
                      Edit Proposal
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleReject(item.id)}
                      disabled={isApproved}
                      className="text-xs text-rose-400 hover:text-rose-300 hover:bg-rose-950/30"
                    >
                      <XCircle className="h-3.5 w-3.5 mr-1" />
                      Decline & Archive
                    </Button>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => handleApprove(item.id)}
                      disabled={isApproved}
                      className={`text-xs ${
                        isApproved
                          ? "bg-emerald-600 hover:bg-emerald-600"
                          : "bg-indigo-600 hover:bg-indigo-500"
                      }`}
                    >
                      {isApproved ? (
                        <>
                          <CheckCircle2 className="h-3.5 w-3.5 mr-1" />
                          Approved!
                        </>
                      ) : (
                        <>
                          <Send className="h-3.5 w-3.5 mr-1" />
                          Approve & Send
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </CardContent>
    </Card>
  );
}
