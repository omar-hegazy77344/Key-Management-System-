import { NextResponse } from "next/server";

// POST /api/vms/logout — clears the Supabase session and VMS cookies.
export async function POST() {
  return NextResponse.json({ error: "Not implemented" }, { status: 501 });
}
