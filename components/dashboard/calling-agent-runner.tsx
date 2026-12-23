"use client";

import React, { useState, useEffect } from "react";
import {
  Phone,
  PhoneCall,
  PhoneForwarded,
  PhoneOff,
  Sparkles,
  Bot,
  Zap,
  Play,
  CheckCircle2,
  AlertCircle,
  Building2,
  Clock,
  Volume2,
  User,
  MapPin,
  Calendar,
  X,
  FileText,
  Send,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CALLING_SCRIPTS, INITIAL_VIZAG_LEADS, CallingScriptStep } from "@/lib/data/vizag-apartments";

interface CallingAgentRunnerProps {
  onCallCompleted?: (leadId: string, outcome: string) => void;
  presetLeadId?: string;
  onModalClose?: () => void;
}

export function CallingAgentRunner({ onCallCompleted, presetLeadId, onModalClose }: CallingAgentRunnerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedApartmentKey, setSelectedApartmentKey] = useState<string>("mvv-city");
  const [targetPhone, setTargetPhone] = useState<string>("+91 8688002234");
  const [language, setLanguage] = useState<"Telugu" | "English">("Telugu");
  const [isCalling, setIsCalling] = useState(false);
  const [callStatus, setCallStatus] = useState<"idle" | "dialing" | "ringing" | "connected" | "ended">("idle");
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  const [transcript, setTranscript] = useState<CallingScriptStep[]>([]);
  const [callDuration, setCallDuration] = useState<number>(0);
  const [callQualified, setCallQualified] = useState(false);
  const [realCallLoading, setRealCallLoading] = useState(false);
  const [realCallMsg, setRealCallMsg] = useState<string | null>(null);

  const activeScript = CALLING_SCRIPTS[selectedApartmentKey] || CALLING_SCRIPTS["mvv-city"];

  const handleRealCall = async () => {
    if (!targetPhone.trim()) {
      setRealCallMsg("Please enter a phone number to call.");
      return;
    }
    setRealCallLoading(true);
    setRealCallMsg(null);
    try {
      const res = await fetch("/api/calls/dial", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          phoneNumber: targetPhone.trim(),
          apartmentName: activeScript.leadName,
          contactPerson: activeScript.contactPerson,
          area: activeScript.area,
          language,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setRealCallMsg(`Success! Outbound call placed to ${data.to}. Your phone will ring now! (Call SID: ${data.callSid || data.callId})`);
      } else {
        setRealCallMsg(data.error || data.message || "Failed to place call.");
      }
    } catch (err: any) {
      setRealCallMsg(`Network error: ${err.message}`);
    } finally {
      setRealCallLoading(false);
    }
  };

  // Open with specific preset if triggered
  useEffect(() => {
    if (presetLeadId) {
      const match = INITIAL_VIZAG_LEADS.find(
        (l) => l.id === presetLeadId || l.id.toLowerCase().includes(presetLeadId.toLowerCase())
      );
      if (match) {
        setTargetPhone(match.phone);
        if (match.id.includes("celest") || match.name.toLowerCase().includes("celest")) {
          setSelectedApartmentKey("the-celest");
        } else if (match.id.includes("mvv-mk") || match.name.toLowerCase().includes("mk park")) {
          setSelectedApartmentKey("mvv-mk-park");
        } else if (match.name.toLowerCase().includes("oxygen")) {
          setSelectedApartmentKey("oxygen-towers");
        } else {
          setSelectedApartmentKey("mvv-city");
        }
      } else if (presetLeadId.includes("celest")) {
        setSelectedApartmentKey("the-celest");
        setTargetPhone("+91 98481 22450");
      } else if (presetLeadId.includes("mvv-mk") || presetLeadId.includes("mk-park")) {
        setSelectedApartmentKey("mvv-mk-park");
        setTargetPhone("+91 94401 55670");
      } else if (presetLeadId.includes("oxygen")) {
        setSelectedApartmentKey("oxygen-towers");
        setTargetPhone("+91 7989349043");
      } else {
        setSelectedApartmentKey("mvv-city");
        setTargetPhone("+91 8688002234");
      }
      setIsOpen(true);
    }
  }, [presetLeadId]);

  const closeModal = () => {
    setIsOpen(false);
    if (onModalClose) onModalClose();
  };

  // Duration timer
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (callStatus === "connected") {
      interval = setInterval(() => {
        setCallDuration((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [callStatus]);

  const startCall = async () => {
    setIsCalling(true);
    setCallStatus("dialing");
    setTranscript([]);
    setCurrentStepIndex(0);
    setCallDuration(0);
    setCallQualified(false);

    // Dialing -> Ringing
    await new Promise((r) => setTimeout(r, 1200));
    setCallStatus("ringing");

    // Ringing -> Connected
    await new Promise((r) => setTimeout(r, 1800));
    setCallStatus("connected");

    // Play dialogue steps progressively
    const steps = activeScript.steps;
    for (let i = 0; i < steps.length; i++) {
      setCurrentStepIndex(i);
      setTranscript((prev) => [...prev, steps[i]]);
      await new Promise((r) => setTimeout(r, steps[i].durationMs || 3000));
    }

    // Call successfully wrapped
    setCallStatus("ended");
    setIsCalling(false);
    setCallQualified(true);

    if (onCallCompleted) {
      onCallCompleted(
        selectedApartmentKey,
        "Call Qualified: Demo Scheduled & WhatsApp Brochure Sent"
      );
    }
  };

  const endCallPrematurely = () => {
    setCallStatus("ended");
    setIsCalling(false);
  };

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <>
      <Button
        variant="primary"
        size="sm"
        onClick={() => setIsOpen(true)}
        className="gap-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-medium shadow-lg shadow-emerald-600/20"
      >
        <PhoneCall className="h-4 w-4" />
        <span>Launch AI Calling Agent</span>
      </Button>

      {isOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-3xl overflow-hidden shadow-2xl relative my-8">
            {/* Modal Header */}
            <div className="p-5 border-b border-slate-800 flex items-center justify-between bg-slate-950/70">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center shadow-md shadow-emerald-500/20">
                  <PhoneCall className="h-5 w-5 text-white" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-base font-bold text-white">
                      Smart Residency AI Telecaller
                    </h2>
                    <Badge variant="success" className="text-[10px]">
                      Vizag Autonomous Voice
                    </Badge>
                  </div>
                  <p className="text-xs text-slate-400">
                    Real-time outbound AI phone pitch for Visakhapatnam apartment associations
                  </p>
                </div>
              </div>
              <button
                onClick={closeModal}
                className="h-8 w-8 rounded-lg bg-slate-800 text-slate-400 hover:text-white flex items-center justify-center transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-6">
              {/* Target Apartment & Language Selector */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                    <Building2 className="h-3.5 w-3.5 text-emerald-400" />
                    Select Target Vizag Apartment:
                  </label>
                  <select
                    disabled={isCalling}
                    value={selectedApartmentKey}
                    onChange={(e) => {
                      const key = e.target.value;
                      setSelectedApartmentKey(key);
                      if (key === "the-celest") setTargetPhone("+91 98481 22450");
                      else if (key === "mvv-mk-park") setTargetPhone("+91 94401 55670");
                      else if (key === "mvv-city") setTargetPhone("+91 8688002234");
                      else if (key === "oxygen-towers") setTargetPhone("+91 7989349043");
                    }}
                    className="w-full bg-slate-950 border border-slate-800 text-xs text-white rounded-lg p-2.5 focus:outline-none focus:border-emerald-500"
                  >
                    <option value="the-celest">
                      The Celest (Gajuwaka Highway) — 260 Flats • K. V. Jagannadha Rao (President)
                    </option>
                    <option value="mvv-mk-park">
                      MVV & MK Park (Gajuwaka) — 420 Flats • M. Srinivasa Reddy (Secretary)
                    </option>
                    <option value="mvv-city">
                      MVV City (Madhurawada) — 1,200 Flats • K. Rama Rao (President)
                    </option>
                    <option value="oxygen-towers">
                      Oxygen Towers (Seethammadhara) — 420 Flats • P. Satyanarayana (Secretary)
                    </option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                    <Volume2 className="h-3.5 w-3.5 text-teal-400" />
                    Voice Pitch Language:
                  </label>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={isCalling}
                      onClick={() => setLanguage("Telugu")}
                      className={`flex-1 py-2 text-xs font-medium rounded-lg border transition-all ${language === "Telugu"
                          ? "bg-emerald-500/20 border-emerald-500/50 text-emerald-300 shadow-sm"
                          : "bg-slate-950 border-slate-800 text-slate-400 hover:text-white"
                        }`}
                    >
                      Telugu (తెలుగు) — Recommended
                    </button>
                    <button
                      type="button"
                      disabled={isCalling}
                      onClick={() => setLanguage("English")}
                      className={`flex-1 py-2 text-xs font-medium rounded-lg border transition-all ${language === "English"
                          ? "bg-emerald-500/20 border-emerald-500/50 text-emerald-300 shadow-sm"
                          : "bg-slate-950 border-slate-800 text-slate-400 hover:text-white"
                        }`}
                    >
                      English
                    </button>
                  </div>
                </div>
              </div>

              {/* Destination Phone Number to Call */}
              <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                  <label className="text-xs font-semibold text-slate-200 flex items-center gap-1.5">
                    <Phone className="h-3.5 w-3.5 text-indigo-400" />
                    <span>Destination Mobile / Phone Number:</span>
                  </label>
                  <span className="text-[11px] text-slate-400">
                    Type any number or click a quick preset:
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                  <div className="relative flex-1">
                    <input
                      type="tel"
                      disabled={isCalling || realCallLoading}
                      value={targetPhone}
                      onChange={(e) => setTargetPhone(e.target.value)}
                      placeholder="+91 86880 02234"
                      className="w-full bg-slate-900 border border-slate-700/80 rounded-lg px-3 py-2 text-xs sm:text-sm text-white placeholder-slate-500 font-mono focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                    />
                  </div>

                  {/* Quick Preset Buttons */}
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <button
                      type="button"
                      disabled={isCalling || realCallLoading}
                      onClick={() => setTargetPhone("+91 8688002234")}
                      className={`px-2.5 py-1.5 rounded-md text-[11px] font-mono border transition-all ${
                        targetPhone.includes("8688002234")
                          ? "bg-indigo-500/20 border-indigo-500/50 text-indigo-300 font-bold"
                          : "bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      8688002234
                    </button>
                    <button
                      type="button"
                      disabled={isCalling || realCallLoading}
                      onClick={() => setTargetPhone("+91 7330898234")}
                      className={`px-2.5 py-1.5 rounded-md text-[11px] font-mono border transition-all ${
                        targetPhone.includes("7330898234")
                          ? "bg-indigo-500/20 border-indigo-500/50 text-indigo-300 font-bold"
                          : "bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      7330898234
                    </button>
                    <button
                      type="button"
                      disabled={isCalling || realCallLoading}
                      onClick={() => setTargetPhone("+91 7989349043")}
                      className={`px-2.5 py-1.5 rounded-md text-[11px] font-mono border transition-all ${
                        targetPhone.includes("7989349043")
                          ? "bg-indigo-500/20 border-indigo-500/50 text-indigo-300 font-bold"
                          : "bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      Oxygen RWA
                    </button>
                  </div>
                </div>
              </div>

              {/* Live Call Simulator Panel */}
              <div className="rounded-xl border border-slate-800 bg-slate-950 p-5 space-y-4 relative overflow-hidden">
                {/* Glowing ring if connected */}
                {callStatus === "connected" && (
                  <div className="absolute top-0 right-0 w-64 h-32 bg-emerald-500/10 blur-3xl pointer-events-none" />
                )}

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800/80">
                  <div className="flex items-center gap-3">
                    <div
                      className={`h-11 w-11 rounded-full flex items-center justify-center transition-all ${callStatus === "connected"
                          ? "bg-emerald-500/20 text-emerald-400 ring-4 ring-emerald-500/10 animate-pulse"
                          : callStatus === "dialing" || callStatus === "ringing"
                            ? "bg-amber-500/20 text-amber-400 ring-4 ring-amber-500/10 animate-ping"
                            : "bg-slate-800 text-slate-400"
                        }`}
                    >
                      <User className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-white">
                          {activeScript.contactPerson}
                        </span>
                        <Badge variant="outline" className="text-[10px]">
                          {activeScript.role}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-slate-400">
                        <span className="flex items-center gap-1">
                          <Building2 className="h-3 w-3 text-slate-500" />
                          {activeScript.leadName}
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1 text-slate-400">
                          <MapPin className="h-3 w-3 text-slate-500" />
                          {activeScript.area}, Visakhapatnam
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    {/* Status Pill */}
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs">
                      {callStatus === "idle" && (
                        <span className="text-slate-400">Ready to Dial</span>
                      )}
                      {callStatus === "dialing" && (
                        <span className="text-amber-400 flex items-center gap-1.5">
                          <Clock className="h-3.5 w-3.5 animate-spin" /> Dialing {targetPhone}...
                        </span>
                      )}
                      {callStatus === "ringing" && (
                        <span className="text-amber-400 flex items-center gap-1.5">
                          <Volume2 className="h-3.5 w-3.5 animate-bounce" /> Ringing...
                        </span>
                      )}
                      {callStatus === "connected" && (
                        <span className="text-emerald-400 flex items-center gap-1.5 font-mono">
                          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
                          Connected ({formatTimer(callDuration)})
                        </span>
                      )}
                      {callStatus === "ended" && (
                        <span className="text-teal-300 flex items-center gap-1.5">
                          <CheckCircle2 className="h-3.5 w-3.5 text-teal-400" /> Call Ended
                        </span>
                      )}
                    </div>

                    {/* Action Buttons */}
                    {!isCalling && callStatus !== "connected" && (
                      <div className="flex items-center gap-2">
                        <Button
                          size="sm"
                          onClick={handleRealCall}
                          disabled={realCallLoading || !targetPhone.trim()}
                          className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs gap-1.5 shadow-md shadow-indigo-600/30 font-semibold"
                        >
                          <PhoneCall className="h-3.5 w-3.5 text-indigo-200" />
                          <span>{realCallLoading ? "Dialing..." : `Dial Phone (${targetPhone})`}</span>
                        </Button>
                        <Button
                          size="sm"
                          onClick={startCall}
                          variant="outline"
                          className="text-white text-xs gap-1.5"
                        >
                          <PhoneForwarded className="h-3.5 w-3.5 text-emerald-400" />
                          <span>Simulate</span>
                        </Button>
                      </div>
                    )}

                    {isCalling && (
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={endCallPrematurely}
                        className="text-xs gap-1.5"
                      >
                        <PhoneOff className="h-3.5 w-3.5" />
                        <span>Hang Up</span>
                      </Button>
                    )}
                  </div>
                </div>

                {realCallMsg && (
                  <div className="p-3 rounded-lg bg-indigo-950/60 border border-indigo-500/40 text-xs text-indigo-200 flex items-center justify-between gap-2 animate-in fade-in">
                    <span>{realCallMsg}</span>
                    <button
                      onClick={() => setRealCallMsg(null)}
                      className="text-slate-400 hover:text-white"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                )}

                {/* Simulated Audio Waveform Bar */}
                {callStatus === "connected" && (
                  <div className="flex items-center justify-center gap-1 py-1 px-4 bg-emerald-950/20 border border-emerald-500/20 rounded-lg">
                    <span className="text-[11px] text-emerald-400 font-medium mr-2">
                      Voice Activity:
                    </span>
                    {[40, 75, 30, 90, 60, 100, 45, 80, 50, 95, 35, 70, 85, 40].map((h, i) => (
                      <div
                        key={i}
                        className="w-1 bg-emerald-400 rounded-full animate-pulse transition-all duration-300"
                        style={{
                          height: `${Math.max(8, Math.round(h * Math.random()))}px`,
                          animationDelay: `${i * 80}ms`,
                        }}
                      />
                    ))}
                  </div>
                )}

                {/* Live Transcript Stream */}
                <div className="space-y-3 min-h-[180px] max-h-[260px] overflow-y-auto pr-2">
                  {transcript.length === 0 && callStatus === "idle" && (
                    <div className="h-36 flex flex-col items-center justify-center text-center text-slate-500 space-y-2">
                      <PhoneCall className="h-8 w-8 text-slate-600" />
                      <p className="text-xs">
                        Click <strong>&quot;Dial Prospect&quot;</strong> to simulate AI calling{" "}
                        {activeScript.contactPerson} ({activeScript.leadName}).
                      </p>
                      <p className="text-[11px] text-slate-600">
                        The AI will introduce Smart Residency, pitch visitor management & billing in{" "}
                        {language}, answer objections, and schedule an on-site demo.
                      </p>
                    </div>
                  )}

                  {transcript.map((item, idx) => (
                    <div
                      key={idx}
                      className={`p-3 rounded-xl border text-xs space-y-1.5 transition-all ${item.speaker === "ai"
                          ? "bg-slate-900 border-indigo-500/30 text-slate-200 ml-4"
                          : "bg-emerald-950/30 border-emerald-500/30 text-emerald-100 mr-4"
                        }`}
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className={`font-semibold text-[11px] flex items-center gap-1.5 ${item.speaker === "ai" ? "text-indigo-400" : "text-emerald-400"
                            }`}
                        >
                          {item.speaker === "ai" ? (
                            <Bot className="h-3 w-3" />
                          ) : (
                            <User className="h-3 w-3" />
                          )}
                          {item.speakerName}
                        </span>
                        <span className="text-[10px] text-slate-500">Live Transcript</span>
                      </div>

                      {/* Display in selected language */}
                      <p className="text-xs leading-relaxed font-sans">
                        {language === "Telugu" ? item.telugu : item.english}
                      </p>

                      {/* Secondary subtitle translation */}
                      <p className="text-[11px] text-slate-400 italic">
                        {language === "Telugu" ? item.english : item.telugu}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Call Qualification & Next Steps Panel */}
              {callQualified && (
                <div className="p-4 rounded-xl bg-gradient-to-r from-emerald-950/40 via-teal-950/30 to-slate-900 border border-emerald-500/40 space-y-3 animate-in fade-in slide-in-from-bottom-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                      <span className="text-xs font-bold text-white">
                        Lead Successfully Qualified! (AI Score: 95/100)
                      </span>
                    </div>
                    <Badge variant="success" className="text-[10px]">
                      Demo Confirmed
                    </Badge>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-[11px]">
                    <div className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800">
                      <span className="text-slate-400 block mb-0.5">Booked Event:</span>
                      <span className="text-white font-medium flex items-center gap-1">
                        <Calendar className="h-3 w-3 text-emerald-400" />
                        Saturday, 5:00 PM
                      </span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800">
                      <span className="text-slate-400 block mb-0.5">Location:</span>
                      <span className="text-white font-medium flex items-center gap-1">
                        <MapPin className="h-3 w-3 text-teal-400" />
                        Association Office, {activeScript.leadName}
                      </span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800">
                      <span className="text-slate-400 block mb-0.5">Automatic Action:</span>
                      <span className="text-white font-medium flex items-center gap-1">
                        <Send className="h-3 w-3 text-indigo-400" />
                        WhatsApp Brochure Sent
                      </span>
                    </div>
                  </div>

                  <div className="flex justify-end gap-2 pt-2">
                    <Button
                      size="sm"
                      variant="primary"
                      onClick={() => setIsOpen(false)}
                      className="text-xs bg-emerald-600 hover:bg-emerald-500"
                    >
                      View Updated Pipeline in Dashboard
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
