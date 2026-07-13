import { NextResponse } from "next/server";

// Alerts, derived from overdue keys and escalation events. GET = list,
// PUT = acknowledge/resolve.
// TODO: implement on Supabase.
const notImplemented = () =>
  NextResponse.json({ error: "Not implemented" }, { status: 501 });

export async function GET() {
  return notImplemented();
}

export async function PUT() {
  return notImplemented();
}
