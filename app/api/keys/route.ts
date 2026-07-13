import { NextResponse } from "next/server";

// Keys for the active property. GET = list, POST = register.
// TODO: implement on Supabase — property comes from the session, RLS isolates.
const notImplemented = () =>
  NextResponse.json({ error: "Not implemented" }, { status: 501 });

export async function GET() {
  return notImplemented();
}

export async function POST() {
  return notImplemented();
}
