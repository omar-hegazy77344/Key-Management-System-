import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

// Per-request server client: anon key + the request's auth cookies, so RLS runs
// with the caller's identity. Create it per request (cookies() is request-scoped);
// don't share a singleton.
export async function createClient() {
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options),
            );
          } catch {
            // Called from a Server Component, where cookies are read-only.
            // Fine to ignore when middleware refreshes the session.
          }
        },
      },
    },
  );
}
