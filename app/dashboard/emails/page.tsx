import React from "react";
import { Mail, RefreshCw } from "lucide-react";
import { RecentEmails } from "@/components/dashboard/recent-emails";
import { Button } from "@/components/ui/button";

export default function EmailsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
            <Mail className="h-5 w-5 text-indigo-400" />
            Classified Email Inbox
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Real-time Gmail synchronized messages classified as Collaboration, Sponsorship, Newsletter, or Spam.
          </p>
        </div>
        <Button variant="outline" size="sm">
          <RefreshCw className="h-3.5 w-3.5 mr-1.5" />
          Fetch History
        </Button>
      </div>

      <RecentEmails />
    </div>
  );
}
