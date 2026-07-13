import React from "react";

export default function StatCard({
  icon,
  label,
  value,
  meta,
  tint,
  valueColor,
}: {
  icon?: React.ReactNode;
  label: string;
  value: string | number;
  meta?: React.ReactNode;
  tint?: boolean;
  valueColor?: string;
}) {
  return (
    <div
      className={`flex-1 min-w-[200px] rounded-lg p-5 border border-line ${
        tint ? "bg-amber-tint" : "bg-white"
      }`}
    >
      <div className="flex items-center gap-1.5 text-[12px] font-medium text-navy-mute mb-2">
        {icon}
        <span>{label}</span>
      </div>
      <div
        className="font-head text-[28px] font-extrabold leading-none"
        style={{ color: valueColor || "#1E2547" }}
      >
        {value}
      </div>
      {meta ? (
        <div className="text-[12px] text-navy-mute mt-2">{meta}</div>
      ) : null}
    </div>
  );
}
