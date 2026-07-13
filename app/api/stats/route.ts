import { NextResponse } from "next/server";

// Dashboard counts (available / out / overdue / total) for the active property.
// TODO: implement as a single aggregate query on Supabase.
export async function GET() {
  return NextResponse.json({ error: "Not implemented" }, { status: 501 });
}
