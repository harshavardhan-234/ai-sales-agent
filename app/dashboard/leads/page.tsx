"use client";

import React, { useState } from "react";
import {
  Building2,
  Filter,
  Plus,
  Download,
  Search,
  PhoneCall,
  MapPin,
  CheckCircle2,
  Sparkles,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { formatINR } from "@/lib/utils";
import {
  INITIAL_VIZAG_LEADS,
  VIZAG_LOCALITIES,
  VizagApartmentLead,
} from "@/lib/data/vizag-apartments";
import { AddApartmentModal } from "@/components/dashboard/add-apartment-modal";
import { CallingAgentRunner } from "@/components/dashboard/calling-agent-runner";

export default function LeadsPage() {
  const [leads, setLeads] = useState<VizagApartmentLead[]>(INITIAL_VIZAG_LEADS);
  const [selectedLocality, setSelectedLocality] = useState("All Localities");
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [activeCallLeadId, setActiveCallLeadId] = useState<string | null>(null);

  // Filtering
  const filteredLeads = leads.filter((lead) => {
    const matchesLocality =
      selectedLocality === "All Localities" ||
      lead.area.toLowerCase().includes(selectedLocality.toLowerCase());

    const matchesSearch =
      lead.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.contactPerson.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.phone.includes(searchQuery) ||
      lead.area.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === "all" || lead.status === statusFilter;

    return matchesLocality && matchesSearch && matchesStatus;
  });

  const handleAddNewLead = (newLead: VizagApartmentLead) => {
    setLeads((prev) => [newLead, ...prev]);
  };

  const handleExportCSV = () => {
    const headers = "ID,Apartment Name,Locality,Units,Contact Person,Role,Phone,Score,Status,Monthly Value\n";
    const rows = filteredLeads
      .map(
        (l) =>
          `"${l.id}","${l.name}","${l.area}","${l.units}","${l.contactPerson}","${l.role}","${l.phone}","${l.score}","${l.status}","${l.monthlyValue}"`
      )
      .join("\n");

    const blob = new Blob([headers + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `smart_residency_vizag_leads_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getStatusBadge = (status: VizagApartmentLead["status"]) => {
    switch (status) {
      case "won":
        return <Badge variant="success">Won / Active</Badge>;
      case "demo_scheduled":
        return (
          <Badge variant="purple" className="flex items-center gap-1">
            <Sparkles className="h-2.5 w-2.5" />
            Demo Scheduled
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

  return (
    <div className="space-y-6">
      {/* Top Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
            <Building2 className="h-5 w-5 text-emerald-400" />
            Visakhapatnam Apartments Directory & Calling CRM
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Manage gated communities, RWA committees, builders, and trigger autonomous AI calls across Vizag.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button variant="outline" size="sm" onClick={handleExportCSV} className="text-xs">
            <Download className="h-3.5 w-3.5 mr-1.5" />
            Export CSV
          </Button>

          <AddApartmentModal
            onAddLead={handleAddNewLead}
            onImportBulk={() => setLeads(INITIAL_VIZAG_LEADS)}
          />

          <CallingAgentRunner
            presetLeadId={activeCallLeadId || undefined}
            onModalClose={() => setActiveCallLeadId(null)}
            onCallCompleted={(id, outcome) => {
              setLeads((prev) =>
                prev.map((l) =>
                  l.id === id || l.id.includes(id.replace("-", ""))
                    ? { ...l, status: "demo_scheduled", lastCallOutcome: outcome }
                    : l
                )
              );
            }}
          />
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-500" />
          <input
            type="text"
            placeholder="Search apartment, contact person, or phone number..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 text-xs text-white pl-9 pr-3 py-2 rounded-lg focus:outline-none focus:border-emerald-500 placeholder:text-slate-500"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Locality Dropdown */}
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <MapPin className="h-3.5 w-3.5 text-slate-500" />
            <select
              value={selectedLocality}
              onChange={(e) => setSelectedLocality(e.target.value)}
              className="bg-slate-950 border border-slate-800 text-xs text-slate-200 rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-emerald-500"
            >
              {VIZAG_LOCALITIES.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
          </div>

          {/* Status Dropdown */}
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <Filter className="h-3.5 w-3.5 text-slate-500" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-slate-950 border border-slate-800 text-xs text-slate-200 rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-emerald-500"
            >
              <option value="all">All Stages</option>
              <option value="new">New Prospect</option>
              <option value="call_queued">Call Queued</option>
              <option value="called">Pitch Done</option>
              <option value="demo_scheduled">Demo Scheduled</option>
              <option value="quotation">Quotation Sent</option>
              <option value="won">Won / Active</option>
            </select>
          </div>
        </div>
      </div>

      {/* Directory Table */}
      <Card className="border border-slate-800 bg-slate-950/60 backdrop-blur-xl">
        <CardHeader className="py-4 border-b border-slate-800/80 flex flex-row items-center justify-between">
          <CardTitle className="text-sm font-semibold text-white flex items-center gap-2">
            <span>Visakhapatnam Societies ({filteredLeads.length})</span>
          </CardTitle>
          <span className="text-xs text-slate-400">
            Click <strong>&quot;Dial AI&quot;</strong> on any society to initiate live Telugu/English pitch
          </span>
        </CardHeader>

        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-800/80 text-slate-400 bg-slate-900/40">
                  <th className="py-3 px-4 font-medium">Apartment Name</th>
                  <th className="py-3 px-4 font-medium">Locality</th>
                  <th className="py-3 px-4 font-medium">Units</th>
                  <th className="py-3 px-4 font-medium">Contact Person</th>
                  <th className="py-3 px-4 font-medium">Phone Number</th>
                  <th className="py-3 px-4 font-medium">AI Score</th>
                  <th className="py-3 px-4 font-medium">Stage</th>
                  <th className="py-3 px-4 font-medium">Monthly Plan</th>
                  <th className="py-3 px-4 font-medium text-right">Outreach</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/50">
                {filteredLeads.map((lead) => (
                  <tr key={lead.id} className="hover:bg-slate-900/40 transition-colors group">
                    <td className="py-3.5 px-4 font-semibold text-white">
                      <div className="flex flex-col">
                        <span>{lead.name}</span>
                        <span className="text-[11px] text-slate-500 font-normal">
                          {lead.notes?.slice(0, 45)}...
                        </span>
                      </div>
                    </td>

                    <td className="py-3.5 px-4 text-slate-300">
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3 w-3 text-emerald-400" />
                        {lead.area}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 font-mono text-slate-200">
                      {lead.units} <span className="text-[10px] text-slate-500">flats</span>
                    </td>

                    <td className="py-3.5 px-4 text-slate-300">
                      <div className="font-medium text-slate-200">{lead.contactPerson}</div>
                      <div className="text-[10px] text-slate-400">{lead.role}</div>
                    </td>

                    <td className="py-3.5 px-4 font-mono text-slate-300">
                      {lead.phone}
                    </td>

                    <td className="py-3.5 px-4">
                      <span
                        className={`px-2 py-0.5 rounded-full border text-[11px] font-bold ${getScoreColor(
                          lead.score
                        )}`}
                      >
                        {lead.score}/100
                      </span>
                    </td>

                    <td className="py-3.5 px-4">{getStatusBadge(lead.status)}</td>

                    <td className="py-3.5 px-4 font-mono font-medium text-emerald-400">
                      {formatINR(lead.monthlyValue)}
                      <span className="text-[10px] text-slate-500 font-normal">/mo</span>
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => setActiveCallLeadId(lead.id)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600/15 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/30 text-xs font-medium transition-all shadow-sm"
                      >
                        <PhoneCall className="h-3 w-3 text-emerald-400" />
                        <span>Dial AI</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
