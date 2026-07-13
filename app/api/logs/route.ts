import { NextResponse } from "next/server";

// Audit log over the append-only events table. Writes happen server-side as
// part of the operation that changes state, not from the client.
// TODO: implement on Supabase with cursor pagination.
const notImplemented = () =>
  NextResponse.json({ error: "Not implemented" }, { status: 501 });

export async function GET() {
  return notImplemented();
}

export async function POST() {
  return notImplemented();
}
