import { NextResponse } from "next/server";

// A single key: fetch, update, or deactivate. Deactivation is a soft status
// change — keys are never hard-deleted because event history references them.
// TODO: implement on Supabase.
const notImplemented = () =>
  NextResponse.json({ error: "Not implemented" }, { status: 501 });

export async function GET() {
  return notImplemented();
}

export async function PUT() {
  return notImplemented();
}

export async function DELETE() {
  return notImplemented();
}
