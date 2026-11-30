"use client";

import { useEffect, type ReactNode } from "react";
import { Check, ChevronDown, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { SIGNED_IN, type Applicant, type Stage } from "./data";

const STAGE_STYLE: Record<Stage, string> = {
  New: "bg-[#E8EFF1] text-[#0C3640]",
  Screening: "bg-[#DDEBF2] text-[#1B5674]",
  Interview: "bg-[#FFF2CC] text-[#8A6D1B]",
  "Offer sent": "bg-[#DCF5E4] text-[#1F7A4A]",
  "Not proceeding": "bg-[#FDECEC] text-[#C0392B]",
};

export function StagePill({ stage }: { stage: Stage }) {
  return (
    <span
      className={cn(
        "inline-flex h-7 shrink-0 items-center rounded-full px-3 text-xs font-medium",
        STAGE_STYLE[stage],
      )}
    >
      {stage}
    </span>
  );
}

export function Avatar({ initials, size = "md" }: { initials: string; size?: "md" | "lg" }) {
  return (
    <span
      aria-hidden
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full bg-[#E8EFF1] font-semibold text-[#156374]",
        size === "lg" ? "size-12 text-sm" : "size-9 text-xs",
      )}
    >
      {initials}
    </span>
  );
}

/** The confirmation strips the saved-state screens end on. */
export function Banner({
  tone,
  title,
  children,
}: {
  tone: "green" | "amber" | "rose";
  title: string;
  children?: ReactNode;
}) {
  const style = {
    green: "bg-[#ECFBF1] text-[#1F7A4A]",
    amber: "bg-[#FFF8E6] text-[#8A6D1B]",
    rose: "bg-[#FDEFEF] text-[#C0392B]",
  }[tone];

  return (
    <div className={cn("flex items-start gap-3 rounded-xl p-4", style)}>
      <span className="mt-0.5 shrink-0" aria-hidden>
        {tone === "amber" ? (
          <span className="font-semibold">!</span>
        ) : (
          <Check className="size-4" />
        )}
      </span>
      <div className="min-w-0">
        <p className="text-sm font-semibold text-[#092A31]">{title}</p>
        {children && <p className="mt-0.5 text-sm text-[#475569]">{children}</p>}
      </div>
    </div>
  );
}

const CONTROL =
  "h-13 w-full rounded-xl bg-[#F7F9FA] px-4 text-sm text-[#092A31] outline-none focus:ring-1 focus:ring-[#156374]";

export function Field({
  id,
  label,
  children,
}: {
  id?: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="mb-1.5 block text-sm text-[#092A31]">
        {label}
      </label>
      {children}
    </div>
  );
}

export function TextInput({
  id,
  value,
  onChange,
}: {
  id: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <input
      id={id}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      className={CONTROL}
    />
  );
}

export function SelectInput({
  id,
  options,
  value,
  onChange,
}: {
  id: string;
  options: readonly string[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="relative">
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={cn(CONTROL, "appearance-none pr-10")}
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
  );
}

export function TextArea({
  id,
  rows = 4,
  value,
  onChange,
}: {
  id: string;
  rows?: number;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <textarea
      id={id}
      rows={rows}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      className="w-full resize-y rounded-xl bg-[#F7F9FA] px-4 py-3 text-sm leading-relaxed text-[#092A31] outline-none focus:ring-1 focus:ring-[#156374]"
    />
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

/** Scrim + panel shared by the export and stage dialogs. */
export function Dialog({
  open,
  onClose,
  label,
  children,
}: {
  open: boolean;
  onClose: () => void;
  label: string;
  children: ReactNode;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={label}
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[#092A31]/45 p-4 py-10"
    >
      <button
        type="button"
        aria-label={`Close ${label}`}
        onClick={onClose}
        className="absolute inset-0 cursor-default"
      />
      <div className="relative w-full max-w-200 rounded-2xl bg-white p-8 shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-7 right-7 text-[#64748B] transition-opacity hover:opacity-70"
        >
          <X className="size-5" aria-hidden />
        </button>
        {children}
      </div>
    </div>
  );
}

/** The right rail the email and decision screens share. */
export function ContextCard({
  applicant,
  stageLine,
}: {
  applicant: Applicant;
  stageLine: string;
}) {
  return (
    <aside className="app-card h-fit p-6">
      <h2 className="font-clash-display text-2xl font-semibold text-[#092A31]">Context</h2>

      <p className="mt-5 font-semibold text-[#092A31]">
        {applicant.name} · {applicant.appliedFor}
      </p>

      <div className="mt-4 flex flex-col gap-1 text-sm leading-relaxed text-[#475569]">
        <span className="break-words">{applicant.email}</span>
        <span>
          {applicant.department} · {applicant.employmentType} · {applicant.workplace}
        </span>
        <span>
          Applied {applicant.applied} · {applicant.source}
        </span>
        <span>{stageLine}</span>
      </div>

      <hr className="my-5 border-[#EEF2F6]" />

      <p className="text-sm text-[#64748B]">
        Managed by {applicant.managedBy} · {SIGNED_IN.role}
      </p>
      <p className="mt-2 text-sm text-[#64748B]">{SIGNED_IN.timestamp}</p>
    </aside>
  );
}
