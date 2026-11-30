"use client";

import { useEffect, useState } from "react";
import { Check, ChevronDown, X } from "lucide-react";
import { EXPORT_FORMATS, EXPORT_INCLUSIONS, EXPORT_SCOPES, REPORT_NAME } from "./data";

function Select({
  id,
  label,
  options,
  value,
  onChange,
}: {
  id: string;
  label: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="mb-1.5 block text-sm text-[#092A31]">
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="h-12 w-full appearance-none rounded-xl border border-[#E6EDEF] bg-white pr-10 pl-4 text-sm text-[#092A31] outline-none focus:border-[#156374]"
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

export function ExportReportModal({
  open,
  onClose,
  scopeLabel = "All 12 open roles",
}: {
  open: boolean;
  onClose: () => void;
  scopeLabel?: string;
}) {
  const [format, setFormat] = useState(EXPORT_FORMATS[0]);
  const [scope, setScope] = useState(EXPORT_SCOPES[0]);
  const [included, setIncluded] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(EXPORT_INCLUSIONS.map((item) => [item.id, item.checked])),
  );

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
      aria-label="Export report"
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[#092A31]/45 p-4 py-10"
    >
      {/* Overlay click closes; the panel stops the bubble. */}
      <button
        type="button"
        aria-label="Close export dialog"
        onClick={onClose}
        className="absolute inset-0 cursor-default"
      />

      <div className="relative w-full max-w-210 rounded-2xl bg-white p-6 shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-6 right-6 text-[#64748B] transition-opacity hover:opacity-70"
        >
          <X className="size-5" aria-hidden />
        </button>

        <h2 className="font-clash-display text-2xl font-semibold text-[#092A31]">
          Export report
        </h2>
        <p className="mt-1 text-sm text-[#64748B]">
          {REPORT_NAME} · {scopeLabel}
        </p>

        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
          <Select
            id="export-format"
            label="Format"
            options={EXPORT_FORMATS}
            value={format}
            onChange={setFormat}
          />
          <Select
            id="export-scope"
            label="Scope"
            options={EXPORT_SCOPES}
            value={scope}
            onChange={setScope}
          />
        </div>

        <p className="mt-6 text-sm font-semibold text-[#092A31]">Included in this export</p>
        <div className="mt-3 flex flex-col gap-3.5">
          {EXPORT_INCLUSIONS.map((item) => {
            const checked = included[item.id];
            return (
              <label key={item.id} className="flex cursor-pointer items-center gap-3 text-sm">
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={(event) =>
                    setIncluded((current) => ({ ...current, [item.id]: event.target.checked }))
                  }
                  className="sr-only"
                />
                <span
                  aria-hidden
                  className={`flex size-4.5 shrink-0 items-center justify-center rounded transition-colors ${
                    checked ? "bg-[#156374] text-white" : "border border-[#CBD5E1] bg-white"
                  }`}
                >
                  {checked && <Check className="size-3" strokeWidth={3.5} />}
                </span>
                <span className="text-[#092A31]">{item.label}</span>
              </label>
            );
          })}
        </div>

        <div className="mt-6 flex items-start gap-3 rounded-xl bg-[#ECFBF1] p-4">
          <Check className="mt-0.5 size-4 shrink-0 text-[#1F7A4A]" aria-hidden />
          <div className="min-w-0">
            <p className="text-sm font-semibold text-[#092A31]">Report export ready</p>
            <p className="mt-0.5 text-sm text-[#475569]">
              amdari_hiring_funnel_oct_2026.pdf · 6 pages · 428 KB
            </p>
          </div>
        </div>

        <p className="mt-5 text-sm text-[#64748B]">
          Prepared 19 Oct 2026, 10:05 WAT. Data is accurate to the snapshot shown in this report.
        </p>

        <hr className="my-5 border-[#EEF2F6]" />

        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            className="text-sm font-medium text-[#64748B] transition-opacity hover:opacity-80"
          >
            Close
          </button>
          <button
            type="button"
            className="h-12 rounded-xl bg-[#156374] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#0f4d5a]"
          >
            Download PDF
          </button>
        </div>
      </div>
    </div>
  );
}
