// Resolves the signed-in admin and the property they're acting in. This is the
// only trusted source of the active property — never read it from a query param
// or request body. Returns null until the VMS auth bridge is in place.

export interface KmsAuthContext {
  userId: string; // Supabase auth user id
  vmsUserId: string; // VMS user id the admin profile is keyed on
  vmsAccessToken: string; // VMS JWT, for server-side VMS calls
  activePropertyId: string;
}

export async function getKmsAuthContext(): Promise<KmsAuthContext | null> {
  // TODO: read the Supabase session + admin profile, the vms_access_token
  // cookie, and a validated active_property_id, then return the context.
  return null;
}
