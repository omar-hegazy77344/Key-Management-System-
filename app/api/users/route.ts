import { NextResponse } from "next/server";

// Key users — the staff/contractors who hold keys, not dashboard admins.
// GET = list, POST = enrol.
// TODO: implement on Supabase.
const notImplemented = () =>
  NextResponse.json({ error: "Not implemented" }, { status: 501 });

export async function GET() {
  return notImplemented();
}

export async function POST() {
  return notImplemented();
}
