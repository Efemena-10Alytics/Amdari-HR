import { User } from "lucide-react";

const CHIP_TONE = {
  green: "bg-[#E9F7EF] text-[#1F7A4A]",
  tint: "bg-[#E8EFF1] text-[#0C3640]",
};

/** The top-ruled metric card used across Reports and Hiring team. */
export function MetricCard({
  label,
  value,
  chip,
  period,
  chipTone = "green",
}: {
  label: string;
  value: string;
  chip: string;
  period: string;
  chipTone?: keyof typeof CHIP_TONE;
}) {
  return (
    <div className="min-w-0 overflow-hidden rounded-2xl border border-[#EEF2F6] border-t-2 border-t-[#156374] bg-white p-5">
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm text-[#475569]">{label}</p>
        <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-[#E8EFF1] text-[#156374]">
          <User className="size-4" aria-hidden />
        </span>
      </div>
      <p className="mt-2 font-clash-display text-4xl font-semibold text-[#092A31]">{value}</p>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className={`rounded-md px-1.5 py-0.5 text-xs font-medium ${CHIP_TONE[chipTone]}`}>
          {chip}
        </span>
        <span className="text-xs text-[#94A3B8]">{period}</span>
      </div>
    </div>
  );
}
