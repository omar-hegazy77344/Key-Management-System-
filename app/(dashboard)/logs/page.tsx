import PageHeader from "@/components/PageHeader";
import { fetchLogs } from "@/lib/api-client";

export const dynamic = "force-dynamic";
const PROPERTY = "atlantis-the-palm";

const EVENT_COLOR: Record<string, string> = {
  Checkout: "text-amber-deep bg-amber-pale",
  Return: "text-good bg-good-soft",
  "Access Denied": "text-bad bg-bad-soft",
  "Recall Sent": "text-orange bg-orange-soft",
  Escalation: "text-bad bg-bad-soft",
  "Grant Access": "text-violet bg-violet-soft",
  "Policy Alert": "text-orange bg-orange-soft",
  System: "text-navy-soft bg-bg-subtle",
  Alert: "text-orange bg-orange-soft",
  "Shift Start": "text-navy-soft bg-bg-subtle",
};

export default async function LogsPage() {
  const { logs, total } = await fetchLogs({ property: PROPERTY, limit: 50 });

  return (
    <div>
      <PageHeader
        title="Audit Log"
        subtitle="Immutable. Server-signed. Every event across Atlantis The Palm."
        actions={
          <>
            <button className="btn btn-ghost">Export CSV</button>
            <button className="btn btn-secondary">Export PDF — Signed</button>
          </>
        }
      />

      <p className="text-[13px] text-navy-mute mb-3">
        Total events: <strong className="font-mono">{total.toLocaleString()}</strong> ·
        Showing {logs.length} most recent
      </p>

      <div className="bg-white border border-line rounded-lg overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-bg-subtle">
            <tr>
              <th className="text-left px-4 py-3 text-[11px] font-semibold uppercase tracking-wide text-navy-mute">Event</th>
              <th className="text-left px-4 py-3 text-[11px] font-semibold uppercase tracking-wide text-navy-mute">Key</th>
              <th className="text-left px-4 py-3 text-[11px] font-semibold uppercase tracking-wide text-navy-mute">User</th>
              <th className="text-left px-4 py-3 text-[11px] font-semibold uppercase tracking-wide text-navy-mute">Reader · Method</th>
              <th className="text-left px-4 py-3 text-[11px] font-semibold uppercase tracking-wide text-navy-mute">Timestamp</th>
              <th className="text-left px-4 py-3 text-[11px] font-semibold uppercase tracking-wide text-navy-mute">Event ID</th>
            </tr>
          </thead>
          <tbody>
            {logs.map((l) => (
              <tr
                key={l.eventId}
                className="border-t border-line hover:bg-bg-subtle/40"
              >
                <td className="px-4 py-3">
                  <span
                    className={`pill ${EVENT_COLOR[l.event] || "pill-standard"}`}
                  >
                    {l.event}
                  </span>
                </td>
                <td className="px-4 py-3 text-[13px] text-navy">{l.key}</td>
                <td className="px-4 py-3 text-[13px] text-navy-soft">
                  {l.user}
                </td>
                <td className="px-4 py-3 text-[12px] text-navy-soft">
                  {l.reader} · {l.method}
                </td>
                <td className="px-4 py-3 text-[12px] font-mono text-navy-soft">
                  {l.timestamp}
                </td>
                <td className="px-4 py-3 text-[12px] font-mono text-navy-mute">
                  {l.eventId}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
