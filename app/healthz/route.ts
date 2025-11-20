import { NextResponse } from "next/server";

export const GET = async () => {
  return NextResponse.json({
    ok: true,
    version: process.env.APP_VERSION ?? "1.0",
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  });
};
