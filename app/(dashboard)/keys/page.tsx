import PageHeader from "@/components/PageHeader";
import { fetchKeys, fetchStats } from "@/lib/api-client";

export const dynamic = "force-dynamic";
const PROPERTY = "atlantis-the-palm";

const STATUS_PILL: Record<string, string> = {
  available: "pill pill-success",
  "checked-out": "pill pill-warning",
  overdue: "pill pill-danger",
  lost: "pill pill-danger",
  deactivated: "pill pill-standard",
};

export default async function KeysPage() {
  const [keys, stats] = await Promise.all([
    fetchKeys({ property: PROPERTY }),
    fetchStats(PROPERTY),
  ]);

  return (
    <div>
      <PageHeader
        title="Key Registry"
        subtitle={`Full inventory of ${stats.total} registered keys across Atlantis The Palm.`}
        actions={
          <>
            <button className="btn btn-secondary">Import CSV</button>
            <button className="btn btn-secondary">Export</button>
            <button className="btn btn-primary">+ Register New Key</button>
          </>
        }
      />

      <div className="flex gap-2.5 flex-wrap mb-5">
        <div className="px-3.5 py-1.5 bg-white border border-line-strong rounded-pill text-[12px] font-medium text-navy inline-flex items-center gap-1.5">
          <span className="dot bg-navy" /> {stats.total} Total
        </div>
        <div className="px-3.5 py-1.5 bg-white border border-line rounded-pill text-[12px] font-medium text-navy inline-flex items-center gap-1.5">
          <span className="dot bg-good" /> {stats.available} Available
        </div>
        <div className="px-3.5 py-1.5 bg-white border border-line rounded-pill text-[12px] font-medium text-navy inline-flex items-center gap-1.5">
          <span className="dot bg-amber" /> {stats.keysOut - stats.overdue} Checked Out
        </div>
        <div className="px-3.5 py-1.5 bg-white border border-line rounded-pill text-[12px] font-medium text-navy inline-flex items-center gap-1.5">
          <span className="dot bg-bad" /> {stats.overdue} Overdue
        </div>
        <div className="px-3.5 py-1.5 bg-white border border-line rounded-pill text-[12px] font-medium text-navy inline-flex items-center gap-1.5">
          <span className="dot border border-navy-mute bg-transparent" /> {stats.lostKeys} Lost
        </div>
      </div>

      <div className="bg-white border border-line rounded-lg overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-bg-subtle">
            <tr>
              <th className="text-left px-4 py-3 text-[11px] font-semibold uppercase tracking-wide text-navy-mute">Key</th>
              <th className="text-left px-4 py-3 text-[11px] font-semibold uppercase tracking-wide text-navy-mute">Type</th>
              <th className="text-left px-4 py-3 text-[11px] font-semibold uppercase tracking-wide text-navy-mute">Status</th>
              <th className="text-left px-4 py-3 text-[11px] font-semibold uppercase tracking-wide text-navy-mute">Holder / Duration</th>
              <th className="text-left px-4 py-3 text-[11px] font-semibold uppercase tracking-wide text-navy-mute">Department</th>
              <th className="text-left px-4 py-3 text-[11px] font-semibold uppercase tracking-wide text-navy-mute">Deadline</th>
            </tr>
          </thead>
          <tbody>
            {keys.map((k) => (
              <tr
                key={k.keyId}
                className="border-t border-line hover:bg-bg-subtle/40"
              >
                <td className="px-4 py-3">
                  <div className="font-semibold text-navy text-[13px]">{k.name}</div>
                  <div className="text-[11px] text-navy-mute font-mono">
                    {k.keyId} · {k.location}
                  </div>
                </td>
                <td className="px-4 py-3 capitalize text-[13px] text-navy-soft">
                  {k.type}
                </td>
                <td className="px-4 py-3">
                  <span className={STATUS_PILL[k.status] || "pill pill-standard"}>
                    {k.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-[13px]">
                  {k.holder ? (
                    <>
                      <div className="font-medium text-navy">{k.holder}</div>
                      <div className="text-[11px] text-navy-mute">
                        {k.duration}
                      </div>
                    </>
                  ) : (
                    <span className="text-navy-mute">—</span>
                  )}
                </td>
                <td className="px-4 py-3 text-[13px] text-navy-soft">
                  {k.departments.join(", ")}
                </td>
                <td className="px-4 py-3 text-[13px] font-mono text-navy-soft">
                  {k.deadline || "—"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
