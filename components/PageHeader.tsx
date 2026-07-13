import React from "react";

export default function PageHeader({
  label,
  title,
  subtitle,
  actions,
}: {
  label?: string;
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
}) {
  return (
    <div className="mb-6 flex items-start justify-between gap-4 flex-wrap">
      <div className="flex-1 min-w-0">
        {label ? (
          <div className="text-[11px] font-semibold uppercase tracking-[0.1em] text-navy-mute mb-1">
            {label}
          </div>
        ) : null}
        <h1 className="font-head text-[26px] font-extrabold text-navy flex items-center gap-2.5">
          {title}
        </h1>
        {subtitle ? (
          <p className="text-sm text-navy-soft mt-1.5 leading-relaxed max-w-[640px]">
            {subtitle}
          </p>
        ) : null}
      </div>
      {actions ? (
        <div className="flex items-center gap-2.5 flex-shrink-0">
          {actions}
        </div>
      ) : null}
    </div>
  );
}
