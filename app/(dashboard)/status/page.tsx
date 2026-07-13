import { Key, Database, AlertCircle, Clock } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import StatCard from "@/components/StatCard";
import { fetchKeys, fetchStats } from "@/lib/api-client";
import type { KeyDoc } from "@/lib/types";

export const dynamic = "force-dynamic";

const PROPERTY = "atlantis-the-palm";

function KeyCard({ k }: { k: KeyDoc }) {
  const isOverdue = k.status === "overdue";
  return (
    <div
      className={`bg-white rounded-md p-3.5 border border-line hover:shadow-sm transition cursor-pointer ${
        isOverdue ? "border-l-[3px] border-l-bad" : ""
      }`}
    >
      <div className="flex items-start justify-between gap-2 mb-1">
        <span className="text-[13px] font-semibold text-navy">{k.name}</span>
        {k.critical ? <span className="pill pill-critical">CRITICAL</span> : null}
      </div>
      <div className="text-[12px] text-navy-mute mb-2">{k.location}</div>
      {k.holder ? (
        <div className="flex items-center gap-2 my-2 p-1.5 bg-bg-subtle rounded-sm">
          <div
            className="w-6 h-6 rounded-full flex items-center justify-center text-white text-[10px] font-semibold flex-shrink-0"
            style={{ background: k.holderColor || "#1E2547" }}
          >
            {k.holderInit}
          </div>
          <div className="min-w-0">
            <div className="text-[12px] font-semibold text-navy truncate">
              {k.holder}
            </div>
            <div className="text-[10px] text-navy-mute truncate">
              {k.departments[0]}
            </div>
          </div>
        </div>
      ) : null}
      {k.duration ? (
        <div
          className={`flex items-center gap-1 text-[11px] font-medium ${
            isOverdue ? "text-bad" : "text-navy-soft"
          }`}
        >
          <Clock className="w-3 h-3" />
          <span>{isOverdue ? `${k.duration} overdue` : k.duration}</span>
        </div>
      ) : null}
      <div className="flex items-center gap-1 mt-2 flex-wrap">
        {k.level === "master" ? (
          <span className="pill pill-master">MASTER</span>
        ) : k.level === "restricted" ? (
          <span className="pill pill-restricted">RESTRICTED</span>
        ) : (
          <span className="pill pill-standard">STANDARD</span>
        )}
        {k.permit ? <span className="pill pill-permit">PERMIT</span> : null}
      </div>
      <div className="text-[10px] font-mono text-navy-mute mt-2">{k.keyId}</div>
    </div>
  );
}

export default async function StatusPage() {
  const [keys, stats] = await Promise.all([
    fetchKeys({ property: PROPERTY }),
    fetchStats(PROPERTY),
  ]);

  const available = keys.filter((k) => k.status === "available");
  const checkedOut = keys.filter((k) => k.status === "checked-out");
  const overdue = keys.filter((k) => k.status === "overdue");

  return (
    <div>
      <PageHeader
        label="Key Management System"
        title="Live Status Board · Today"
        subtitle={`Real-time view of every key across Atlantis The Palm. Updates from all registered key stations.`}
        actions={
          <>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-good-tint border border-good-soft rounded-pill text-[12px] font-semibold text-good">
              <span className="dot bg-good animate-pulse" />
              LIVE
            </div>
            <button className="btn btn-secondary">Export Shift Report</button>
            <button className="btn btn-primary">+ Register New Key</button>
          </>
        }
      />

      <div className="flex gap-4 mb-6 flex-wrap">
        <StatCard
          icon={<Key className="w-3.5 h-3.5" />}
          label="Keys Currently Out"
          value={stats.keysOut}
          meta={<><span className="text-orange font-semibold">↑ 4</span> vs yesterday</>}
          tint
        />
        <StatCard
          icon={<Database className="w-3.5 h-3.5" />}
          label="Total Registered"
          value={stats.total}
          meta={`${stats.stations} stations · ${stats.departments} departments`}
        />
        <StatCard
          icon={<AlertCircle className="w-3.5 h-3.5" />}
          label="Overdue Right Now"
          value={stats.overdue}
          valueColor="#DC2626"
          meta={<span className="text-bad font-semibold">Auto-escalated to Security</span>}
        />
        <StatCard
          icon={<Clock className="w-3.5 h-3.5" />}
          label="Avg Checkout Time"
          value={stats.avgCheckout}
          meta={<><span className="text-good font-semibold">↓ 3s</span> vs last week</>}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <div className="flex items-center gap-2 mb-3 px-2">
            <span className="dot bg-good" />
            <span className="font-semibold text-navy text-sm">Available</span>
            <span className="text-navy-mute text-sm">({available.length})</span>
          </div>
          <div className="space-y-2.5">
            {available.slice(0, 8).map((k) => (
              <KeyCard k={k} key={k.keyId} />
            ))}
            {available.length > 8 ? (
              <div className="text-center py-3 text-[12px] text-navy-mute bg-card-tint rounded-md border border-dashed border-line">
                {available.length - 8} more available keys
              </div>
            ) : null}
          </div>
        </div>

        <div>
          <div className="flex items-center gap-2 mb-3 px-2">
            <span className="dot bg-amber" />
            <span className="font-semibold text-navy text-sm">Checked Out</span>
            <span className="text-navy-mute text-sm">({checkedOut.length})</span>
          </div>
          <div className="space-y-2.5">
            {checkedOut.map((k) => (
              <KeyCard k={k} key={k.keyId} />
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center gap-2 mb-3 px-2">
            <span className="dot bg-bad" />
            <span className="font-semibold text-navy text-sm">
              Overdue / Attention
            </span>
            <span className="text-navy-mute text-sm">({overdue.length})</span>
          </div>
          <div className="space-y-2.5">
            {overdue.map((k) => (
              <KeyCard k={k} key={k.keyId} />
            ))}
            {overdue.length === 0 ? (
              <div className="text-center py-6 text-[13px] text-good bg-good-tint rounded-md border border-good-soft">
                ✓ All keys on track.
              </div>
            ) : (
              <div className="text-center py-3 text-[12px] text-good bg-good-tint rounded-md border border-good-soft mt-2">
                ✓ All other {available.length + checkedOut.length} keys on track.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
