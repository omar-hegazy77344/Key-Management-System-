import { NextResponse } from "next/server";

// Properties the signed-in admin may access — a local mirror of VMS data.
// TODO: implement on Supabase.
export async function GET() {
  return NextResponse.json({ error: "Not implemented" }, { status: 501 });
}
