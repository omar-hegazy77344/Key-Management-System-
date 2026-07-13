"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Grid2x2,
  Key,
  Users,
  FileText,
  BarChart2,
  AlertTriangle,
  ChevronUp,
} from "lucide-react";

const NAV = [
  {
    label: "Operations",
    items: [
      { href: "/status", icon: Grid2x2, label: "Live Status Board", badge: "3", badgeColor: "red" },
      { href: "/keys", icon: Key, label: "Key Registry" },
      { href: "/users", icon: Users, label: "Users & Permissions" },
      { href: "/logs", icon: FileText, label: "Audit Logs" },
    ],
  },
  {
    label: "Intelligence",
    items: [
      { href: "/reports", icon: BarChart2, label: "Reports" },
      { href: "/alerts", icon: AlertTriangle, label: "Alerts & Escalations", badge: "5", badgeColor: "amber" },
    ],
  },
];

export default function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="fixed left-0 top-0 bottom-0 w-[260px] min-w-[260px] bg-white border-r border-line flex flex-col z-[100]">
      <div className="px-5 pt-6 pb-5 flex items-center gap-2">
        <span className="font-head font-bold text-[22px] text-navy">buzzin</span>
        <span className="bg-amber-pale text-amber-deep text-[11px] font-semibold uppercase tracking-[0.14em] rounded-md px-2 py-1">
          KMS
        </span>
      </div>
      <nav className="flex-1 overflow-y-auto px-3">
        {NAV.map((group) => (
          <div key={group.label}>
            <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-navy-mute px-2 pt-4 pb-1.5">
              {group.label}
            </div>
            {group.items.map((item) => {
              const active = pathname.startsWith(item.href);
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-2.5 px-3 py-2.5 rounded-md text-sm font-medium mb-0.5 border-l-[3px] transition-all ${
                    active
                      ? "bg-amber-pale text-amber-deep border-l-amber font-semibold"
                      : "text-navy-soft border-l-transparent hover:bg-bg-subtle hover:text-navy"
                  }`}
                >
                  <Icon className="w-[18px] h-[18px] flex-shrink-0" />
                  <span>{item.label}</span>
                  {item.badge ? (
                    <span
                      className={`ml-auto text-[11px] font-semibold min-w-[20px] h-5 inline-flex items-center justify-center rounded-pill px-1.5 ${
                        item.badgeColor === "red"
                          ? "bg-bad-soft text-bad"
                          : "bg-amber-pale text-amber-deep"
                      }`}
                    >
                      {item.badge}
                    </span>
                  ) : null}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>
      <div className="p-4 border-t border-line">
        <div className="flex items-center gap-2.5 px-2 py-1.5 rounded-md cursor-pointer hover:bg-bg-subtle">
          <div className="w-[34px] h-[34px] rounded-full bg-gradient-to-br from-amber to-amber-deep flex items-center justify-center text-white text-[12px] font-semibold">
            MA
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-[13px] font-semibold text-navy truncate">
              Marcus Aziz
            </div>
            <div className="text-[11px] text-navy-mute truncate">
              Facilities Director
            </div>
          </div>
          <ChevronUp className="w-3.5 h-3.5 text-navy-mute" />
        </div>
      </div>
    </aside>
  );
}
