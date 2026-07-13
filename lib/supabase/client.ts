import { createBrowserClient } from "@supabase/ssr";

// Browser client — anon key only (safe to expose; RLS gates every request).
// Use this in Client Components.
export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  );
}
