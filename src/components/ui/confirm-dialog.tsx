"use client";

import { useEffect, useState, type ReactNode } from "react";
import { TriangleAlert, X } from "lucide-react";
import { cn } from "@/lib/utils";

export type ConfirmTone = "danger" | "warning" | "neutral";

const TONE = {
  danger: {
    tile: "bg-[#FDECEC] text-[#C0392B]",
    button: "bg-[#C0392B] hover:bg-[#a53224]",
  },
  warning: {
    tile: "bg-[#FFF2CC] text-[#8A6D1B]",
    button: "bg-[#156374] hover:bg-[#0f4d5a]",
  },
  neutral: {
    tile: "bg-[#E8EFF1] text-[#156374]",
    button: "bg-[#156374] hover:bg-[#0f4d5a]",
  },
} as const;

/**
 * Asks before an action that is awkward or impossible to undo.
 *
 * `onConfirm` may be async: the dialog shows a pending state and stays open
 * until it settles, so a failure can be reported without the context vanishing.
 */
export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel,
  cancelLabel = "Cancel",
  tone = "danger",
  onConfirm,
  onClose,
  children,
}: {
  open: boolean;
  title: string;
  description: ReactNode;
  confirmLabel: string;
  cancelLabel?: string;
  tone?: ConfirmTone;
  onConfirm: () => void | Promise<void>;
  onClose: () => void;
  children?: ReactNode;
}) {
  const [pending, setPending] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !pending) onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose, pending]);

  if (!open) return null;

  const style = TONE[tone];

  const confirm = async () => {
    setPending(true);
    try {
      await onConfirm();
    } finally {
      setPending(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-[90] flex items-start justify-center overflow-y-auto bg-[#092A31]/45 p-4 py-16"
    >
      <button
        type="button"
        aria-label={`Close ${title}`}
        onClick={() => !pending && onClose()}
        className="absolute inset-0 cursor-default"
      />

      <div className="relative w-full max-w-125 rounded-2xl bg-white p-7 shadow-2xl">
        <button
          type="button"
          onClick={() => !pending && onClose()}
          aria-label="Close"
          className="absolute top-6 right-6 text-[#64748B] transition-opacity hover:opacity-70"
        >
          <X className="size-5" aria-hidden />
        </button>

        <span
          aria-hidden
          className={cn("flex size-12 items-center justify-center rounded-xl", style.tile)}
        >
          <TriangleAlert className="size-5" />
        </span>

        <h2 className="mt-4 font-clash-display text-2xl font-semibold text-[#092A31]">
          {title}
        </h2>
        <div className="mt-2 text-sm leading-relaxed text-[#475569]">{description}</div>

        {children}

        <div className="mt-7 flex flex-wrap items-center justify-end gap-3">
          <button
            type="button"
            disabled={pending}
            onClick={onClose}
            className="inline-flex h-12 items-center rounded-xl bg-[#EEF2F3] px-6 text-sm font-semibold text-[#092A31] transition-colors hover:bg-[#e3e9ea] disabled:opacity-60"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            disabled={pending}
            onClick={() => void confirm()}
            className={cn(
              "inline-flex h-12 items-center rounded-xl px-6 text-sm font-semibold text-white transition-colors disabled:opacity-60",
              style.button,
            )}
          >
            {pending ? "Working…" : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
