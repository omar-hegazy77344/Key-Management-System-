import PageHeader from "@/components/PageHeader";
import { fetchAlerts } from "@/lib/api-client";
import type { AlertDoc } from "@/lib/types";

export const dynamic = "force-dynamic";
const PROPERTY = "atlantis-the-palm";

const SEVERITY_STYLE: Record<
  string,
  { border: string; badge: string; label: string }
> = {
  critical: {
    border: "border-l-bad",
    badge: "bg-bad-soft text-bad",
    label: "OVERDUE — Critical",
  },
  high: {
    border: "border-l-bad",
    badge: "bg-bad-soft text-bad",
    label: "OVERDUE — High",
  },
  medium: {
    border: "border-l-orange",
    badge: "bg-orange-soft text-orange",
    label: "MONITORING",
  },
  info: {
    border: "border-l-[#2563EB]",
    badge: "bg-[rgba(59,130,246,0.1)] text-[#2563EB]",
    label: "INFO",
  },
  resolved: {
    border: "border-l-good",
    badge: "bg-good-soft text-good",
    label: "RESOLVED",
  },
};

function AlertCard({ a }: { a: AlertDoc }) {
  const style = SEVERITY_STYLE[a.severity] || SEVERITY_STYLE.info;
  return (
    <div
      className={`bg-white border border-line rounded-lg p-5 mb-3.5 border-l-[4px] ${style.border} ${
        a.severity === "resolved" ? "opacity-70" : ""
      }`}
    >
      <div className="mb-2">
        <span
          className={`pill ${style.badge}`}
          style={{ background: undefined }}
        >
          {style.label}
        </span>
      </div>
      <h3 className="text-[15px] font-semibold text-navy mb-2.5">{a.title}</h3>
      <p className="text-[13px] text-navy-soft mb-3.5">{a.description}</p>
      {a.escalationTimeline && a.escalationTimeline.length > 0 ? (
        <div className="border-l-2 border-line-strong pl-3 mb-3">
          {a.escalationTimeline.map((step, i) => (
            <div
              key={i}
              className={`text-[12px] py-1 ${
                step.status === "done"
                  ? "text-good"
                  : step.status === "current"
                    ? "text-amber-deep font-semibold"
                    : "text-navy-soft"
              }`}
            >
              {step.status === "done" ? "✓ " : step.status === "current" ? "⟳ " : "○ "}
              {step.label}
            </div>
          ))}
        </div>
      ) : null}
      <div className="flex gap-2 flex-wrap">
        <button className="btn btn-secondary btn-sm">Acknowledge</button>
        <button className="btn btn-ghost btn-sm">View</button>
      </div>
    </div>
  );
}

export default async function AlertsPage() {
  const alerts = await fetchAlerts(PROPERTY);
  const active = alerts.filter((a) => a.status === "active");
  const resolved = alerts.filter((a) => a.status !== "active");

  return (
    <div>
      <PageHeader
        title="Alerts & Escalations"
        subtitle="Active alerts and escalation history for Atlantis The Palm."
        actions={<button className="btn btn-secondary">Configure Alert Rules</button>}
      />

      <p className="text-[13px] text-navy-mute mb-4">
        Active alerts: <strong className="text-bad">{active.length}</strong>
      </p>

      <h2 className="font-head text-[16px] font-bold text-navy mb-3 mt-6">
        Active Alerts · Requires Action ({active.length})
      </h2>
      {active.map((a) => (
        <AlertCard key={a.alertId} a={a} />
      ))}

      {resolved.length > 0 ? (
        <>
          <h2 className="font-head text-[16px] font-bold text-navy mb-3 mt-8">
            Recent · Resolved
          </h2>
          {resolved.map((a) => (
            <AlertCard key={a.alertId} a={a} />
          ))}
        </>
      ) : null}
    </div>
  );
}
