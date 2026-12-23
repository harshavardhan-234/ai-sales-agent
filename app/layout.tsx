import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Smart Residency AI | Autonomous Sales & Calling Agent for Apartments (Vizag)",
  description:
    "Autonomous AI sales and telecalling agent for Smart Residency. Discovers Visakhapatnam apartment communities, dials automated Telugu & English voice pitches, qualifies RWA leads, and books on-site demos.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-[#090d16] text-slate-100 antialiased selection:bg-indigo-500 selection:text-white">
        {children}
      </body>
    </html>
  );
}
