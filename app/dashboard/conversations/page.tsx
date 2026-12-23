import React from "react";
import { MessageSquare, Bot, User, Clock } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function ConversationsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
          <MessageSquare className="h-5 w-5 text-indigo-400" />
          Active Brand Conversations
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Full email conversation threads with automated reply tracking and follow-up status.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1 space-y-2">
          <div className="p-3.5 rounded-lg bg-indigo-950/20 border border-indigo-500/30 cursor-pointer">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-white">Supabase</span>
              <Badge variant="purple">Awaiting Reply</Badge>
            </div>
            <p className="text-[11px] text-slate-400 truncate mt-1">Re: Sponsorship proposal for Tech Odyssey</p>
            <span className="text-[10px] text-slate-500 mt-2 block">Updated 2h ago</span>
          </div>

          <div className="p-3.5 rounded-lg bg-slate-900/40 border border-slate-800 hover:border-slate-700 cursor-pointer transition-colors">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-white">Vercel</span>
              <Badge variant="success">Negotiation</Badge>
            </div>
            <p className="text-[11px] text-slate-400 truncate mt-1">Q4 Next.js 15 Announcement Sponsorship</p>
            <span className="text-[10px] text-slate-500 mt-2 block">Updated 5h ago</span>
          </div>
        </div>

        <Card className="md:col-span-2 border border-slate-800 p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
            <div>
              <h2 className="text-sm font-semibold text-white">Supabase — Re: Sponsorship proposal</h2>
              <span className="text-xs text-slate-400">Alex Hansen (alex@supabase.io)</span>
            </div>
            <span className="text-xs text-slate-500 font-mono">Thread ID: th_92f8a1</span>
          </div>

          <div className="space-y-4 text-xs">
            <div className="p-3 rounded-lg bg-slate-900/60 border border-slate-800">
              <div className="flex items-center gap-2 mb-1.5 text-slate-400">
                <User className="h-3.5 w-3.5 text-sky-400" />
                <span className="font-semibold text-slate-300">Alex Hansen (Supabase)</span>
                <span>• 3h ago</span>
              </div>
              <p className="text-slate-300 leading-relaxed">
                Hey Alex, loved your recent deep dive on Postgres embeddings! We are planning our Q4 developer advocacy campaign and would love to sponsor an upcoming video. What are your available slots and rates for an integration?
              </p>
            </div>

            <div className="p-3 rounded-lg bg-indigo-950/30 border border-indigo-500/20">
              <div className="flex items-center gap-2 mb-1.5 text-slate-400">
                <Bot className="h-3.5 w-3.5 text-indigo-400" />
                <span className="font-semibold text-indigo-300">Outreach Agent (Draft approved by Alex)</span>
                <span>• 2h ago</span>
              </div>
              <p className="text-slate-300 leading-relaxed">
                Hi Alex, thanks for reaching out! For Q4, our 60-second integrated sponsorship is $2,500. We could focus the integration on your new Auth V2 or Edge Functions. Let me know if you would like our media kit!
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
