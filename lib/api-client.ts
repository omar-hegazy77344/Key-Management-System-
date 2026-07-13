import { headers } from "next/headers";
import type {
  KeyDoc,
  UserDoc,
  LogDoc,
  AlertDoc,
  StatsResponse,
} from "./types";

async function getBaseUrl(): Promise<string> {
  const envBase =
    process.env.NEXT_PUBLIC_BASE_URL ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : null);
  if (envBase) return envBase;
  try {
    const h = await headers();
    const host = h.get("host");
    const proto = h.get("x-forwarded-proto") || "http";
    if (host) return `${proto}://${host}`;
  } catch {
    // headers() only works in request scope
  }
  return "http://localhost:3000";
}

async function safeFetch<T>(path: string, fallback: T): Promise<T> {
  try {
    const base = await getBaseUrl();
    const res = await fetch(`${base}${path}`, { cache: "no-store" });
    if (!res.ok) return fallback;
    return (await res.json()) as T;
  } catch {
    return fallback;
  }
}

export async function fetchKeys(params?: {
  property?: string;
  status?: string;
  category?: string;
}): Promise<KeyDoc[]> {
  const qs = new URLSearchParams();
  if (params?.property) qs.set("property", params.property);
  if (params?.status) qs.set("status", params.status);
  if (params?.category) qs.set("category", params.category);
  const data = await safeFetch<{ keys: KeyDoc[] }>(
    `/api/keys${qs.toString() ? `?${qs}` : ""}`,
    { keys: [] },
  );
  return data.keys;
}

export async function fetchUsers(property?: string): Promise<UserDoc[]> {
  const qs = property ? `?property=${encodeURIComponent(property)}` : "";
  const data = await safeFetch<{ users: UserDoc[] }>(
    `/api/users${qs}`,
    { users: [] },
  );
  return data.users;
}

export async function fetchLogs(params?: {
  property?: string;
  limit?: number;
}): Promise<{ logs: LogDoc[]; total: number }> {
  const qs = new URLSearchParams();
  if (params?.property) qs.set("property", params.property);
  if (params?.limit) qs.set("limit", String(params.limit));
  const data = await safeFetch<{ logs: LogDoc[]; total: number }>(
    `/api/logs${qs.toString() ? `?${qs}` : ""}`,
    { logs: [], total: 0 },
  );
  return data;
}

export async function fetchAlerts(property?: string): Promise<AlertDoc[]> {
  const qs = property ? `?property=${encodeURIComponent(property)}` : "";
  const data = await safeFetch<{ alerts: AlertDoc[] }>(
    `/api/alerts${qs}`,
    { alerts: [] },
  );
  return data.alerts;
}

export async function fetchStats(property?: string): Promise<StatsResponse> {
  const qs = property ? `?property=${encodeURIComponent(property)}` : "";
  const data = await safeFetch<{ stats: StatsResponse }>(
    `/api/stats${qs}`,
    {
      stats: {
        keysOut: 0,
        available: 0,
        overdue: 0,
        total: 0,
        avgCheckout: "—",
        lostKeys: 0,
        stations: 0,
        departments: 0,
      },
    },
  );
  return data.stats;
}
