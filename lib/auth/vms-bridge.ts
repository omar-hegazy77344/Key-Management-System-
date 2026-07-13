// VMS -> Supabase auth bridge.
//
// VMS owns admin identity; Supabase owns the session. An admin signs in with
// their VMS credentials; we verify them against VMS, provision a matching
// Supabase user (password derived from the VMS user id, never the real one),
// and issue a Supabase session. The VMS password is never stored.
//
// Not implemented yet — pending the VMS auth endpoint details.

export interface VmsCredentials {
  email: string;
  password: string;
  otp?: string;
}

export interface VmsAuthResult {
  accessToken: string; // raw VMS JWT, stored httpOnly for later VMS calls
  vmsUserId: string; // stable identity the profile is keyed on
  vmsUserType: string; // VMS role string
  email: string;
}

export interface VmsProfile {
  vmsUserId: string;
  fullName: string;
  email: string;
  vmsUserType: string;
  accessibleProperties: unknown; // property ids the admin may access
}

// Verify credentials against VMS. The admin route passes a fixed strategy so a
// non-admin VMS account can't authenticate here.
export async function vmsAuthenticate(
  _creds: VmsCredentials,
): Promise<VmsAuthResult> {
  throw new Error("not implemented");
}

// Fetch the admin's profile and accessible properties from VMS.
export async function vmsGetProfile(
  _vmsUserId: string,
  _accessToken: string,
): Promise<VmsProfile> {
  throw new Error("not implemented");
}

// HMAC(secret, vmsUserId) -> deterministic Supabase password. The secret must
// stay constant, and an existing user's password must never be re-set.
export function deriveSupabasePasswordFromVmsUserId(_vmsUserId: string): string {
  throw new Error("not implemented");
}

// Map a VMS user type to a KMS role; unknown types fall back to a safe default.
export function mapVmsUserTypeToKmsRole(_vmsUserType: string): string {
  throw new Error("not implemented");
}

// Provision the Supabase user, upsert the admin profile, and sign in.
export async function createKmsSession(
  _auth: VmsAuthResult,
  _profile: VmsProfile,
): Promise<void> {
  throw new Error("not implemented");
}
