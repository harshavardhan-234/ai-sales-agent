import Link from "next/link";
import {
  Building2,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  TrendingUp,
  MapPin,
  CheckCircle2,
  Lock,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 flex flex-col justify-between selection:bg-emerald-500 selection:text-white relative overflow-hidden">
      {/* Background glowing orbs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-gradient-to-b from-emerald-600/15 via-teal-600/10 to-transparent blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Navigation */}
      <header className="max-w-7xl mx-auto w-full px-6 h-20 flex items-center justify-between relative z-10">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-emerald-600 via-teal-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-emerald-500/30">
            <Building2 className="h-6 w-6 text-white" />
          </div>
          <div>
            <span className="font-bold text-white tracking-tight text-lg">Smart Residency</span>
            <span className="text-xs px-2 py-0.5 ml-2 rounded bg-emerald-500/20 text-emerald-400 font-semibold border border-emerald-500/30">
              AI Sales & Telecalling
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Link href="/dashboard/leads">
            <Button variant="ghost" size="sm">
              Vizag Directory
            </Button>
          </Link>
          <Link href="/dashboard">
            <Button variant="primary" size="sm" className="bg-emerald-600 hover:bg-emerald-500">
              Open Dashboard
              <ArrowRight className="h-4 w-4 ml-1" />
            </Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-6xl mx-auto px-6 py-16 flex flex-col items-center text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 text-xs font-semibold mb-6">
          <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
          Autonomous AI Voice Calling & Lead Generation Agent for Visakhapatnam
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight max-w-4xl leading-tight">
          AI Telecaller & Sales Pipeline for{" "}
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400">
            Smart Residency Apartments
          </span>
        </h1>

        <p className="mt-6 text-lg text-slate-300 max-w-2xl font-normal leading-relaxed">
          Automatically dial Visakhapatnam apartment associations (RWAs), gated societies, and builders. AI pitches Smart Residency in Telugu or English, overcomes gate guard objections, books on-site live demos, and manages your deal pipeline.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link href="/dashboard">
            <Button size="lg" className="text-sm font-semibold bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-xl shadow-emerald-600/30">
              Launch Vizag AI Dashboard
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </Link>
          <Link href="/dashboard/leads">
            <Button variant="outline" size="lg" className="text-sm font-medium">
              <Building2 className="h-4 w-4 mr-2 text-emerald-400" />
              Explore 42 Vizag Societies
            </Button>
          </Link>
        </div>

        {/* Feature Grid */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 w-full text-left">
          <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-emerald-500/40 transition-all">
            <div className="h-10 w-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-4">
              <PhoneCall className="h-5 w-5" />
            </div>
            <h2 className="text-base font-bold text-white mb-2">Autonomous Voice Calling (Telugu / English)</h2>
            <p className="text-xs text-slate-400 leading-relaxed">
              Outbound AI phone calling agent converses with RWA Presidents & Secretaries, explaining visitor pass apps, security gate automation, and maintenance billing.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-emerald-500/40 transition-all">
            <div className="h-10 w-10 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400 mb-4">
              <MapPin className="h-5 w-5" />
            </div>
            <h2 className="text-base font-bold text-white mb-2">Visakhapatnam Leads Directory</h2>
            <p className="text-xs text-slate-400 leading-relaxed">
              Pre-loaded with major societies across Madhurawada, MVP Colony, Yendada, Seethammadhara, Gajuwaka, Rushikonda, and PM Palem.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-emerald-500/40 transition-all">
            <div className="h-10 w-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 mb-4">
              <TrendingUp className="h-5 w-5" />
            </div>
            <h2 className="text-base font-bold text-white mb-2">Demo Scheduling & Proposals</h2>
            <p className="text-xs text-slate-400 leading-relaxed">
              AI qualifies interest, books live on-site demo visits, drafts committee proposals, and dispatches WhatsApp brochures with human review.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto w-full px-6 py-6 border-t border-slate-800/60 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-3 relative z-10">
        <div>Smart Residency AI • Visakhapatnam Autonomous Sales Engine</div>
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
          <span>Human-in-the-Loop Proposal Approvals</span>
        </div>
      </footer>
    </div>
  );
}
