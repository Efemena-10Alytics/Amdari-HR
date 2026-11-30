"use client";

import { Check, ChevronDown, Info, TriangleAlert } from "lucide-react";
import { cn } from "@/lib/utils";

export function Avatar({ initials, size = "md" }: { initials: string; size?: "sm" | "md" }) {
  return (
    <span
      aria-hidden
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full bg-[#E8EFF1] font-semibold text-[#156374]",
        size === "sm" ? "size-8 text-xs" : "size-9 text-xs",
      )}
    >
      {initials}
    </span>
  );
}

const PILL_TONE = {
  tint: "bg-[#E8EFF1] text-[#0C3640]",
  green: "bg-[#DCF5E4] text-[#1F7A4A]",
  amber: "bg-[#FFF2CC] text-[#8A6D1B]",
};

export function Pill({
  children,
  tone = "tint",
}: {
  children: React.ReactNode;
  tone?: keyof typeof PILL_TONE;
}) {
  return (
    <span
      className={cn(
        "inline-flex h-7 items-center rounded-full px-3 text-xs font-medium",
        PILL_TONE[tone],
      )}
    >
      {children}
    </span>
  );
}

const BANNER_TONE = {
  green: { wrap: "bg-[#ECFBF1]", icon: "text-[#1F7A4A]" },
  amber: { wrap: "bg-[#FFF8E6]", icon: "text-[#B07D18]" },
  tint: { wrap: "bg-[#EEF3F4]", icon: "text-[#156374]" },
};

/** The confirmation and notice strips used across these screens. */
export function Banner({
  tone,
  title,
  children,
}: {
  tone: keyof typeof BANNER_TONE;
  title: string;
  children: React.ReactNode;
}) {
  const style = BANNER_TONE[tone];
  const Icon = tone === "green" ? Check : tone === "amber" ? TriangleAlert : Info;

  return (
    <div className={cn("flex items-start gap-3 rounded-xl p-4", style.wrap)}>
      <Icon className={cn("mt-0.5 size-4 shrink-0", style.icon)} aria-hidden />
      <div className="min-w-0">
        <p className="text-sm font-semibold text-[#092A31]">{title}</p>
        <p className="mt-0.5 text-sm leading-relaxed text-[#475569]">{children}</p>
      </div>
    </div>
  );
}

export function CheckRow({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <label className="flex cursor-pointer items-center gap-3 text-sm text-[#092A31]">
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className="sr-only"
      />
      <span
        aria-hidden
        className={cn(
          "flex size-4.5 shrink-0 items-center justify-center rounded transition-colors",
          checked ? "bg-[#156374] text-white" : "border border-[#CBD5E1] bg-white",
        )}
      >
        {checked && <Check className="size-3" strokeWidth={3.5} />}
      </span>
      {label}
    </label>
  );
}

export function SelectRow({
  id,
  label,
  options,
  value,
  onChange,
}: {
  id: string;
  label?: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="min-w-0">
      {label && (
        <label htmlFor={id} className="mb-1.5 block text-sm text-[#092A31]">
          {label}
        </label>
      )}
      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="h-12 w-full appearance-none rounded-xl bg-[#F7F9FA] pr-10 pl-4 text-sm text-[#092A31] outline-none focus:ring-1 focus:ring-[#156374]"
        >
          {options.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-[#092A31]"
          aria-hidden
        />
      </div>
    </div>
  );
}

export function ReadOnlyRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0">
      <p className="mb-1.5 text-sm text-[#092A31]">{label}</p>
      <p className="flex h-12 items-center rounded-xl bg-[#F7F9FA] px-4 text-sm text-[#092A31]">
        {value}
      </p>
    </div>
  );
}

/** The right-hand summary panel on the invite and remove screens. */
export function ContextCard({ heading, lines }: { heading: string; lines: string[] }) {
  return (
    <section className="app-card min-w-0 p-6">
      <h2 className="font-clash-display text-2xl font-semibold text-[#092A31]">Context</h2>

      <p className="mt-5 text-sm font-semibold text-[#092A31]">{heading}</p>
      <div className="mt-3 flex flex-col gap-1 text-sm text-[#475569]">
        {lines.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>

      <hr className="my-5 border-[#EEF2F6]" />

      <p className="text-sm text-[#475569]">Managed by Zainab Akinfenwa · HR Manager</p>
      <p className="mt-2 text-sm text-[#475569]">19 Oct 2026 · West Africa Time (UTC+1)</p>
    </section>
  );
}
