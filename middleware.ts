import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Pass-through for now. Once auth is wired, this will refresh the Supabase
// session cookies and redirect unauthenticated requests to /sign-in. Kept
// disabled so the dashboard stays reachable while there's no auth.
export function middleware(_request: NextRequest) {
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
