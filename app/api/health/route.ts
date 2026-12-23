import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/db/mongodb";
import { getValidatedEnv } from "@/schemas/env.schema";
import { logger } from "@/lib/logger";

export async function GET() {
  const startTime = Date.now();
  let dbStatus = "disconnected";
  let dbLatency = 0;

  try {
    getValidatedEnv();
  } catch (err) {
    logger.error({ err }, "Environment validation failed on health check");
    return NextResponse.json(
      { status: "unhealthy", reason: "Invalid environment configuration" },
      { status: 500 }
    );
  }

  try {
    const dbStartTime = Date.now();
    const conn = await connectToDatabase();
    dbLatency = Date.now() - dbStartTime;
    dbStatus = conn.connection.readyState === 1 ? "connected" : "connecting";
  } catch (error) {
    logger.warn({ error }, "Database connection check during health check encountered error");
    dbStatus = "unavailable";
  }

  return NextResponse.json({
    status: "ok",
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    latencyMs: Date.now() - startTime,
    database: {
      status: dbStatus,
      latencyMs: dbLatency,
    },
    version: "0.1.0",
    service: "AI Sales & Brand Collaboration Agent SaaS",
  });
}
