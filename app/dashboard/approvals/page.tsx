import React from "react";
import { CheckSquare } from "lucide-react";
import { PendingApprovals } from "@/components/dashboard/pending-approvals";

export default function ApprovalsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
          <CheckSquare className="h-5 w-5 text-amber-400" />
          Pending Human Approvals
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Review, customize, and authorize AI-generated outbound emails and collaboration responses.
        </p>
      </div>

      <PendingApprovals />
    </div>
  );
}
