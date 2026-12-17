"use client";

import { useEffect, type ReactNode } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * The plain modal shell: a scrim, Escape and click-outside to close, and a
 * white panel. Anything with its own buttons and copy builds on this;
 * `ConfirmDialog` is the ready-made one for yes/no questions.
 */
export function Dialog({
  open,
  onClose,
  label,
  width = "max-w-200",
  children,
}: {
  open: boolean;
  onClose: () => void;
  label: string;
  /** Tailwind max-width for the panel. */
  width?: string;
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
      <div className={cn("relative w-full rounded-2xl bg-white p-8 shadow-2xl", width)}>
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
