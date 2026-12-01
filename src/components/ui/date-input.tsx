"use client";

import { cn } from "@/lib/utils";

/**
 * Native date picker. The API stores a real date, so a fixed list of label
 * strings cannot serve real postings.
 *
 * `value` is an ISO day (YYYY-MM-DD), which is both what `<input type="date">`
 * expects and what the API returns.
 */
export function DateInput({
  id,
  value,
  onChange,
  className,
  min,
}: {
  id: string;
  value: string;
  onChange: (value: string) => void;
  className?: string;
  min?: string;
}) {
  return (
    <input
      id={id}
      type="date"
      value={value}
      min={min}
      onChange={(event) => onChange(event.target.value)}
      className={cn(
        "h-12 w-full rounded-xl border border-[#E6EDEF] bg-white px-4 text-sm outline-none focus:border-[#156374]",
        value ? "text-[#092A31]" : "text-[#94A3B8]",
        className,
      )}
    />
  );
}
