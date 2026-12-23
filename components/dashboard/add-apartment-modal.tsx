"use client";

import React, { useState } from "react";
import {
  Building2,
  Plus,
  X,
  MapPin,
  Phone,
  User,
  Hash,
  DollarSign,
  Upload,
  CheckCircle2,
  FileSpreadsheet,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { VIZAG_LOCALITIES, VizagApartmentLead } from "@/lib/data/vizag-apartments";

interface AddApartmentModalProps {
  onAddLead: (lead: VizagApartmentLead) => void;
  onImportBulk?: () => void;
}

export function AddApartmentModal({ onAddLead, onImportBulk }: AddApartmentModalProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [tab, setTab] = useState<"single" | "csv">("single");

  // Form State
  const [name, setName] = useState("");
  const [area, setArea] = useState("Madhurawada");
  const [units, setUnits] = useState(120);
  const [contactPerson, setContactPerson] = useState("");
  const [role, setRole] = useState<VizagApartmentLead["role"]>("RWA President");
  const [phone, setPhone] = useState("+91 ");
  const [monthlyBudget, setMonthlyBudget] = useState(10000);
  const [language, setLanguage] = useState<"Telugu" | "English" | "Bilingual">("Telugu");
  const [notes, setNotes] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !contactPerson) return;

    const newLead: VizagApartmentLead = {
      id: `vizag-${Date.now()}`,
      name,
      area,
      pincode: "530048",
      units: Number(units) || 100,
      contactPerson,
      role,
      phone,
      email: `${contactPerson.toLowerCase().replace(/\s+/g, ".")}@gmail.com`,
      score: 85,
      status: "new",
      monthlyValue: Number(monthlyBudget) || 10000,
      languagePreference: language,
      lastCallOutcome: "Newly added. Queued for AI calling.",
      lastCallDate: "Just now",
      notes,
    };

    onAddLead(newLead);
    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      setIsOpen(false);
      setName("");
      setContactPerson("");
      setPhone("+91 ");
      setNotes("");
    }, 1200);
  };

  const handleBulkSampleImport = () => {
    if (onImportBulk) onImportBulk();
    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      setIsOpen(false);
    }, 1200);
  };

  return (
    <>
      <Button
        variant="primary"
        size="sm"
        onClick={() => setIsOpen(true)}
        className="gap-1.5 text-xs bg-indigo-600 hover:bg-indigo-500"
      >
        <Plus className="h-3.5 w-3.5" />
        <span>Add Vizag Apartment</span>
      </Button>

      {isOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-xl overflow-hidden shadow-2xl relative my-8">
            {/* Modal Header */}
            <div className="p-5 border-b border-slate-800 flex items-center justify-between bg-slate-950/70">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
                  <Building2 className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-white">
                    Add Visakhapatnam Apartment Lead
                  </h2>
                  <p className="text-xs text-slate-400">
                    Register a new society, RWA committee, or builder for AI outreach
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="h-8 w-8 rounded-lg bg-slate-800 text-slate-400 hover:text-white flex items-center justify-center transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Tab switch */}
            <div className="px-6 pt-4 flex gap-3 border-b border-slate-800 pb-3">
              <button
                type="button"
                onClick={() => setTab("single")}
                className={`text-xs font-semibold pb-1 border-b-2 transition-all ${
                  tab === "single"
                    ? "border-indigo-500 text-indigo-400"
                    : "border-transparent text-slate-400 hover:text-slate-200"
                }`}
              >
                Single Apartment Entry
              </button>
              <button
                type="button"
                onClick={() => setTab("csv")}
                className={`text-xs font-semibold pb-1 border-b-2 transition-all ${
                  tab === "csv"
                    ? "border-indigo-500 text-indigo-400"
                    : "border-transparent text-slate-400 hover:text-slate-200"
                }`}
              >
                Bulk Import / CSV
              </button>
            </div>

            {/* Content */}
            <div className="p-6">
              {isSuccess ? (
                <div className="py-12 flex flex-col items-center justify-center text-center space-y-3">
                  <CheckCircle2 className="h-12 w-12 text-emerald-400 animate-bounce" />
                  <h3 className="text-sm font-bold text-white">Lead Successfully Added!</h3>
                  <p className="text-xs text-slate-400">
                    Lead is now queued for AI calling and pipeline tracking.
                  </p>
                </div>
              ) : tab === "single" ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-medium text-slate-300 flex items-center gap-1">
                        <Building2 className="h-3 w-3 text-slate-400" />
                        Apartment / Society Name *
                      </label>
                      <input
                        required
                        type="text"
                        placeholder="e.g. Sri Krishna Enclave"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 text-xs text-white rounded-lg p-2.5 focus:outline-none focus:border-indigo-500"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-medium text-slate-300 flex items-center gap-1">
                        <MapPin className="h-3 w-3 text-slate-400" />
                        Vizag Locality *
                      </label>
                      <select
                        value={area}
                        onChange={(e) => setArea(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 text-xs text-white rounded-lg p-2.5 focus:outline-none focus:border-indigo-500"
                      >
                        {VIZAG_LOCALITIES.filter((l) => l !== "All Localities").map((loc) => (
                          <option key={loc} value={loc}>
                            {loc}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-medium text-slate-300 flex items-center gap-1">
                        <Hash className="h-3 w-3 text-slate-400" />
                        Total Units / Flats
                      </label>
                      <input
                        type="number"
                        min={10}
                        value={units}
                        onChange={(e) => setUnits(Number(e.target.value))}
                        className="w-full bg-slate-950 border border-slate-800 text-xs text-white rounded-lg p-2.5 focus:outline-none focus:border-indigo-500"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-medium text-slate-300 flex items-center gap-1">
                        <User className="h-3 w-3 text-slate-400" />
                        Contact Person Name *
                      </label>
                      <input
                        required
                        type="text"
                        placeholder="e.g. Ramesh Varma"
                        value={contactPerson}
                        onChange={(e) => setContactPerson(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 text-xs text-white rounded-lg p-2.5 focus:outline-none focus:border-indigo-500"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-medium text-slate-300">Designation / Role</label>
                      <select
                        value={role}
                        onChange={(e) => setRole(e.target.value as any)}
                        className="w-full bg-slate-950 border border-slate-800 text-xs text-white rounded-lg p-2.5 focus:outline-none focus:border-indigo-500"
                      >
                        <option value="RWA President">RWA President</option>
                        <option value="Secretary">Secretary</option>
                        <option value="Builder / Developer">Builder / Developer</option>
                        <option value="Facility Manager">Facility Manager</option>
                        <option value="Treasurer">Treasurer</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-medium text-slate-300 flex items-center gap-1">
                        <Phone className="h-3 w-3 text-slate-400" />
                        Phone / Mobile Number *
                      </label>
                      <input
                        required
                        type="text"
                        placeholder="+91 98480 12345"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 text-xs text-white rounded-lg p-2.5 focus:outline-none focus:border-indigo-500"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-medium text-slate-300 flex items-center gap-1">
                        <DollarSign className="h-3 w-3 text-slate-400" />
                        Estimated Monthly Plan (₹)
                      </label>
                      <input
                        type="number"
                        step={500}
                        value={monthlyBudget}
                        onChange={(e) => setMonthlyBudget(Number(e.target.value))}
                        className="w-full bg-slate-950 border border-slate-800 text-xs text-white rounded-lg p-2.5 focus:outline-none focus:border-indigo-500"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-medium text-slate-300">
                        Calling Language Preference
                      </label>
                      <select
                        value={language}
                        onChange={(e) => setLanguage(e.target.value as any)}
                        className="w-full bg-slate-950 border border-slate-800 text-xs text-white rounded-lg p-2.5 focus:outline-none focus:border-indigo-500"
                      >
                        <option value="Telugu">Telugu (తెలుగు)</option>
                        <option value="English">English</option>
                        <option value="Bilingual">Bilingual (Telugu + English)</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-medium text-slate-300">Notes / Society Background</label>
                    <textarea
                      rows={2}
                      placeholder="e.g. Wants gate barrier automation and monthly maintenance collection."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 text-xs text-white rounded-lg p-2.5 focus:outline-none focus:border-indigo-500"
                    />
                  </div>

                  <div className="pt-2 flex justify-end gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => setIsOpen(false)}
                      className="text-xs"
                    >
                      Cancel
                    </Button>
                    <Button type="submit" variant="primary" size="sm" className="text-xs">
                      Save & Queue for AI Call
                    </Button>
                  </div>
                </form>
              ) : (
                <div className="space-y-5 text-center py-4">
                  <div className="border-2 border-dashed border-slate-700 rounded-xl p-8 bg-slate-950/50 flex flex-col items-center justify-center space-y-3">
                    <div className="h-12 w-12 rounded-full bg-indigo-500/10 text-indigo-400 flex items-center justify-center">
                      <FileSpreadsheet className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white">
                        Upload Visakhapatnam Apartments CSV
                      </h4>
                      <p className="text-[11px] text-slate-400 mt-0.5">
                        Import columns: Apartment Name, Area, Units, Contact Person, Phone, Email
                      </p>
                    </div>
                    <Button variant="outline" size="sm" className="text-xs gap-1.5 mt-2">
                      <Upload className="h-3.5 w-3.5" />
                      <span>Choose .CSV File</span>
                    </Button>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between text-left">
                    <div>
                      <h5 className="text-xs font-semibold text-white">
                        Don&apos;t have a file ready?
                      </h5>
                      <p className="text-[11px] text-slate-400">
                        Load 10+ pre-verified Top Visakhapatnam Gated Communities in 1-Click.
                      </p>
                    </div>
                    <Button
                      size="sm"
                      variant="primary"
                      onClick={handleBulkSampleImport}
                      className="text-xs bg-indigo-600 hover:bg-indigo-500"
                    >
                      Load Vizag Sample Leads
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
