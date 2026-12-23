import React from "react";
import { Building2, Search, ExternalLink, Sparkles } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const mockBrands = [
  {
    name: "Supabase",
    website: "https://supabase.com",
    industry: "Developer Tools / Cloud Database",
    score: 94,
    audienceMatch: "96%",
    budgetPotential: "High ($2.5k-$5k)",
    summary:
      "Open-source Firebase alternative with PostgreSQL, Auth, and Storage. Actively sponsors developer channels with high technical engagement.",
  },
  {
    name: "Vercel",
    website: "https://vercel.com",
    industry: "Frontend Cloud & Deployment",
    score: 91,
    audienceMatch: "92%",
    budgetPotential: "High ($3k-$8k)",
    summary:
      "Platform for Next.js, AI SDK, and serverless hosting. Strong history of sponsoring high-quality web engineering content.",
  },
  {
    name: "Linear",
    website: "https://linear.app",
    industry: "Issue Tracking & Project Management",
    score: 96,
    audienceMatch: "95%",
    budgetPotential: "Very High ($3k-$6k)",
    summary:
      "Purpose-built tool for modern software teams. Highly aesthetic brand with strict brand voice requirements.",
  },
];

export default function BrandsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
            <Building2 className="h-5 w-5 text-indigo-400" />
            Brand Intelligence & Research
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Autonomous research gathered on prospective sponsors: audience match, budget potential, and brand profiles.
          </p>
        </div>
        <div className="relative w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-500" />
          <input
            type="text"
            placeholder="Search brands..."
            className="w-full bg-slate-900/60 border border-slate-800 text-xs text-slate-200 pl-8 pr-3 py-1.5 rounded-lg focus:outline-none focus:border-indigo-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {mockBrands.map((brand, i) => (
          <Card key={i} className="border border-slate-800 flex flex-col justify-between">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base text-white">{brand.name}</CardTitle>
                <span className="px-2 py-0.5 rounded-full text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20">
                  {brand.score}/100
                </span>
              </div>
              <p className="text-[11px] text-slate-400 font-mono">{brand.industry}</p>
            </CardHeader>
            <CardContent className="space-y-3 pt-0 text-xs text-slate-300">
              <p className="text-slate-400 text-xs">{brand.summary}</p>
              <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px]">
                <span className="text-slate-400">Audience Match:</span>
                <span className="font-semibold text-white">{brand.audienceMatch}</span>
              </div>
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-slate-400">Budget Potential:</span>
                <span className="font-semibold text-emerald-400">{brand.budgetPotential}</span>
              </div>
              <a
                href={brand.website}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex items-center gap-1 text-[11px] text-indigo-400 hover:text-indigo-300"
              >
                Visit Website <ExternalLink className="h-3 w-3" />
              </a>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
