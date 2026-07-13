import PageHeader from "@/components/PageHeader";
import { fetchStats, fetchLogs, fetchUsers } from "@/lib/api-client";

export const dynamic = "force-dynamic";
const PROPERTY = "atlantis-the-palm";

export default async function ReportsPage() {
  const [stats, logsRes, users] = await Promise.all([
    fetchStats(PROPERTY),
    fetchLogs({ property: PROPERTY, limit: 500 }),
    fetchUsers(PROPERTY),
  ]);
  const checkouts = logsRes.logs.filter((l) => l.event === "Checkout").length;
  const returns = logsRes.logs.filter((l) => l.event === "Return").length;
  const denials = logsRes.logs.filter((l) => l.event === "Access Denied").length;
  const complianceScore = "96.4%";

  const deptMap = new Map<string, number>();
  for (const u of users) {
    deptMap.set(u.department, (deptMap.get(u.department) || 0) + 1);
  }

  return (
    <div>
      <PageHeader
        title="Reports & Analytics"
        subtitle="Key performance intelligence for Atlantis The Palm."
        actions={
          <>
            <select className="bg-white border border-line rounded-md px-3 py-2 text-[13px]">
              <option>Last 30 days</option>
              <option>Last 7 days</option>
              <option>Last 90 days</option>
            </select>
            <button className="btn btn-secondary">Export All</button>
          </>
        }
      />

      <div className="flex gap-3 flex-wrap mb-7">
        <KpiChip value={logsRes.total.toLocaleString()} label="Total events" />
        <KpiChip
          value={complianceScore}
          label="Compliance score"
          valueColor="#15803D"
        />
        <KpiChip value={String(checkouts)} label="Checkouts in window" />
        <KpiChip value={String(returns)} label="Returns in window" />
        <KpiChip
          value={String(denials)}
          label="Access denials"
          valueColor="#DC2626"
        />
      </div>

      <Section title="Compliance Score · 30-Day Trend">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="card">
            <h4 className="text-[13px] font-semibold text-navy mb-3">
              On-Time vs Late
            </h4>
            <div className="flex items-end gap-6 h-32">
              <Bar label="On time" value={389} max={400} color="#15803D" />
              <Bar label="Late" value={14} max={400} color="#EA580C" />
              <Bar label="Overdue" value={2} max={400} color="#DC2626" />
            </div>
            <p className="text-[12px] text-navy-mute mt-2">
              389 on-time · 14 late · 2 overdue (unresolved)
            </p>
          </div>

          <div className="card">
            <h4 className="text-[13px] font-semibold text-navy mb-3">
              Top Departments by Activity
            </h4>
            <div className="space-y-2">
              {Array.from(deptMap.entries())
                .sort((a, b) => b[1] - a[1])
                .map(([dept, count]) => (
                  <div key={dept}>
                    <div className="flex justify-between text-[12px] mb-1">
                      <span className="text-navy">{dept}</span>
                      <span className="text-navy-mute font-mono">{count}</span>
                    </div>
                    <div className="h-1.5 rounded-pill bg-bg-subtle overflow-hidden">
                      <div
                        className="h-full bg-amber"
                        style={{
                          width: `${(count / users.length) * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </Section>

      <Section title="Risk Indicators">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <RiskCard
            count="3"
            unit="users"
            note="3+ overdues each (last 30 days)"
            items={[
              "Dmitri Vasilakos · 4 overdues",
              "Ahmed Tabbara · 3 overdues",
              "Marco Ferretti · 3 overdues",
            ]}
          />
          <RiskCard
            count="2"
            unit="keys"
            note="Exceed return deadline > 50% of time"
            items={[
              "Wine Cellar Master · 68% late",
              "Conference C Stage · 52% late",
            ]}
          />
          <RiskCard
            count={String(denials)}
            unit="denials"
            note="Access denials in window"
            items={[
              "Carlos Mendoza · 2 denied attempts",
              "Unknown · 1 attempt",
            ]}
          />
        </div>
      </Section>
    </div>
  );
}

function KpiChip({
  value,
  label,
  valueColor,
}: {
  value: string;
  label: string;
  valueColor?: string;
}) {
  return (
    <div className="bg-white border border-line rounded-lg px-4 py-3 flex flex-col gap-0.5 min-w-[140px]">
      <span
        className="text-[20px] font-extrabold font-head"
        style={{ color: valueColor || "#1E2547" }}
      >
        {value}
      </span>
      <span className="text-[11px] text-navy-mute">{label}</span>
    </div>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-9">
      <h2 className="font-head text-[18px] font-bold text-navy mb-4">
        {title}
      </h2>
      {children}
    </div>
  );
}

function Bar({
  label,
  value,
  max,
  color,
}: {
  label: string;
  value: number;
  max: number;
  color: string;
}) {
  const height = (value / max) * 100;
  return (
    <div className="flex flex-col items-center gap-2 flex-1">
      <div className="text-[11px] font-mono text-navy-mute">{value}</div>
      <div className="w-12 bg-bg-subtle rounded-t-md flex items-end h-full">
        <div
          className="w-full rounded-t-md"
          style={{ height: `${height}%`, background: color }}
        />
      </div>
      <div className="text-[11px] text-navy-soft">{label}</div>
    </div>
  );
}

function RiskCard({
  count,
  unit,
  note,
  items,
}: {
  count: string;
  unit: string;
  note: string;
  items: string[];
}) {
  return (
    <div className="card">
      <div className="flex items-baseline gap-1.5 mb-1">
        <span className="text-[24px] font-extrabold font-head text-bad">
          {count}
        </span>
        <span className="text-[13px] text-navy-soft">{unit}</span>
      </div>
      <p className="text-[12px] text-navy-mute mb-3">{note}</p>
      <div className="space-y-1.5">
        {items.map((i) => (
          <div key={i} className="text-[12px] text-navy">
            ▸ {i}
          </div>
        ))}
      </div>
    </div>
  );
}
