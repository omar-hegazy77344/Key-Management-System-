import { NextResponse } from "next/server";

// POST /api/vms/auth — admin login through the VMS -> Supabase bridge.
// Verifies VMS credentials, provisions/loads the Supabase user, and sets the
// session + vms_access_token cookies. Not implemented yet.
export async function POST() {
  return NextResponse.json({ error: "Not implemented" }, { status: 501 });
}
