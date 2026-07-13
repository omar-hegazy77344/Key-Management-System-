"use client";
import { usePathname } from "next/navigation";
import { Search, Bell, Settings } from "lucide-react";

const PAGE_NAMES: Record<string, string> = {
  "/status": "Live Status Board",
  "/keys": "Key Registry",
  "/users": "Users & Permissions",
  "/logs": "Audit Logs",
  "/reports": "Reports",
  "/alerts": "Alerts & Escalations",
};

export default function Topbar() {
  const pathname = usePathname();
  const pageName = PAGE_NAMES[pathname] || pathname;

  return (
    <header className="h-16 bg-white border-b border-line flex items-center px-7 sticky top-0 z-[90] gap-4">
      <div className="text-[13px] text-navy-mute whitespace-nowrap">
        Buzzin Platform / KMS /{" "}
        <span className="text-navy font-medium">{pageName}</span>
      </div>
      <div className="flex-1" />

      <div className="flex items-center gap-2 bg-bg-subtle rounded-pill px-3.5 py-1.5 cursor-pointer">
        <div>
          <div className="text-[10px] font-semibold uppercase tracking-[0.06em] text-navy-mute">
            Property
          </div>
          <div className="text-[13px] font-semibold text-navy">
            Atlantis The Palm
          </div>
        </div>
      </div>

      <div className="relative">
        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-navy-mute pointer-events-none" />
        <input
          type="text"
          placeholder="Search keys, users, events…"
          className="w-[260px] h-[38px] bg-bg-subtle border border-line rounded-pill pl-9 pr-3.5 text-[13px] text-navy outline-none focus:bg-white focus:border-amber transition"
        />
      </div>

      <button
        type="button"
        className="w-[38px] h-[38px] rounded-md flex items-center justify-center text-navy-soft hover:bg-bg-subtle hover:text-navy relative"
      >
        <Bell className="w-5 h-5" />
        <span className="absolute top-2 right-2 w-2 h-2 bg-bad rounded-full border-2 border-white" />
      </button>

      <button
        type="button"
        className="w-[38px] h-[38px] rounded-md flex items-center justify-center text-navy-soft hover:bg-bg-subtle hover:text-navy"
      >
        <Settings className="w-5 h-5" />
      </button>
    </header>
  );
}
