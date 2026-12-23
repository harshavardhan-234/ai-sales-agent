"use client";

import React, { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Bot, Mail, ShieldCheck, ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function LoginPage() {
  const router = useRouter();
  const [loadingGoogle, setLoadingGoogle] = useState(false);
  const [loadingDemo, setLoadingDemo] = useState(false);

  const handleGoogleSignIn = async () => {
    setLoadingGoogle(true);
    try {
      await signIn("google", { callbackUrl: "/dashboard" });
    } catch {
      setLoadingGoogle(false);
    }
  };

  const handleDemoSignIn = async () => {
    setLoadingDemo(true);
    try {
      const res = await signIn("demo-creator", {
        redirect: false,
        email: "alex@techcreator.com",
      });
      if (res?.ok) {
        router.push("/dashboard");
      }
    } finally {
      setLoadingDemo(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#090d16] flex items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-indigo-600/15 rounded-full blur-3xl pointer-events-none" />

      <Card className="max-w-md w-full border border-slate-800 relative z-10 shadow-2xl">
        <CardHeader className="text-center pb-4">
          <div className="h-12 w-12 rounded-2xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-sky-400 mx-auto flex items-center justify-center shadow-lg shadow-indigo-500/30 mb-3">
            <Bot className="h-6 w-6 text-white" />
          </div>
          <CardTitle className="text-xl text-white justify-center">Welcome to DealPilot</CardTitle>
          <CardDescription>
            Autonomous AI Sales Agent & Brand Collaboration SaaS
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4 pt-2">
          {/* Google Sign In */}
          <Button
            variant="outline"
            className="w-full justify-center text-sm py-2.5 bg-slate-900/80 hover:bg-slate-800 text-white border-slate-700"
            onClick={handleGoogleSignIn}
            disabled={loadingGoogle || loadingDemo}
          >
            <svg className="h-4 w-4 mr-2" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
              />
            </svg>
            {loadingGoogle ? "Connecting to Google..." : "Continue with Google (OAuth 2.0)"}
          </Button>

          <div className="relative flex items-center justify-center my-3">
            <span className="w-full border-t border-slate-800" />
            <span className="absolute bg-[#0f172a] px-3 text-[11px] text-slate-500 uppercase tracking-wider font-semibold">
              Or Instant Demo
            </span>
          </div>

          {/* Quick Demo Creator Sign In */}
          <Button
            variant="primary"
            className="w-full justify-center text-sm py-2.5"
            onClick={handleDemoSignIn}
            disabled={loadingGoogle || loadingDemo}
          >
            <Sparkles className="h-4 w-4 mr-2" />
            {loadingDemo ? "Signing in..." : "Enter as Demo Creator (Quick Test)"}
          </Button>

          {/* Security Guarantee */}
          <div className="p-3 rounded-lg bg-slate-950/60 border border-slate-800/80 space-y-1.5 text-[11px] text-slate-400 mt-4">
            <div className="flex items-center gap-1.5 text-slate-300 font-semibold">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
              <span>Production Security Guarantees</span>
            </div>
            <p>• Zero password storage. Refresh tokens encrypted at rest via AES-256-GCM.</p>
            <p>• Multi-tenant isolated database queries scoped to authenticated userId.</p>
            <p>• Human-in-the-loop: AI never sends emails without your explicit approval.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
