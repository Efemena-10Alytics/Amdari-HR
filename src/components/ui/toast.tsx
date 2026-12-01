"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Check, Info, TriangleAlert, X } from "lucide-react";
import { cn } from "@/lib/utils";

export type ToastTone = "success" | "error" | "info";

type Toast = {
  id: number;
  tone: ToastTone;
  title: string;
  description?: string;
};

type ToastValue = {
  toast: (toast: Omit<Toast, "id">) => void;
  success: (title: string, description?: string) => void;
  error: (title: string, description?: string) => void;
  info: (title: string, description?: string) => void;
};

const ToastContext = createContext<ToastValue | null>(null);

const DISMISS_AFTER_MS = 5000;

const TONE = {
  success: {
    icon: Check,
    bar: "bg-[#1F7A4A]",
    iconWrap: "bg-[#DCF5E4] text-[#1F7A4A]",
  },
  error: {
    icon: TriangleAlert,
    bar: "bg-[#C0392B]",
    iconWrap: "bg-[#FDECEC] text-[#C0392B]",
  },
  info: {
    icon: Info,
    bar: "bg-[#156374]",
    iconWrap: "bg-[#E8EFF1] text-[#156374]",
  },
} as const;

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const nextId = useRef(1);
  // Cleared on unmount so a dismissal cannot fire after the tree is gone.
  const timers = useRef<number[]>([]);

  useEffect(
    () => () => {
      timers.current.forEach((timer) => window.clearTimeout(timer));
    },
    [],
  );

  const dismiss = useCallback((id: number) => {
    setToasts((current) => current.filter((item) => item.id !== id));
  }, []);

  const toast = useCallback(
    ({ tone, title, description }: Omit<Toast, "id">) => {
      const id = nextId.current++;
      setToasts((current) => [...current, { id, tone, title, description }]);
      timers.current.push(
        window.setTimeout(() => dismiss(id), DISMISS_AFTER_MS),
      );
    },
    [dismiss],
  );

  const value = useMemo<ToastValue>(
    () => ({
      toast,
      success: (title, description) => toast({ tone: "success", title, description }),
      error: (title, description) => toast({ tone: "error", title, description }),
      info: (title, description) => toast({ tone: "info", title, description }),
    }),
    [toast],
  );

  return (
    <ToastContext.Provider value={value}>
      {children}

      <div
        role="region"
        aria-label="Notifications"
        className="pointer-events-none fixed top-4 right-4 z-[100] flex w-[min(24rem,calc(100vw-2rem))] flex-col gap-3"
      >
        {toasts.map((item) => {
          const tone = TONE[item.tone];
          const Icon = tone.icon;
          return (
            <div
              key={item.id}
              role={item.tone === "error" ? "alert" : "status"}
              className="pointer-events-auto flex gap-3 overflow-hidden rounded-xl border border-[#EEF2F6] bg-white p-4 shadow-xl"
            >
              <span className={cn("w-1 shrink-0 rounded-full", tone.bar)} aria-hidden />

              <span
                aria-hidden
                className={cn(
                  "mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full",
                  tone.iconWrap,
                )}
              >
                <Icon className="size-4" strokeWidth={2.5} />
              </span>

              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-[#092A31]">{item.title}</p>
                {item.description && (
                  <p className="mt-0.5 text-sm leading-relaxed break-words text-[#475569]">
                    {item.description}
                  </p>
                )}
              </div>

              <button
                type="button"
                aria-label="Dismiss notification"
                onClick={() => dismiss(item.id)}
                className="shrink-0 text-[#94A3B8] transition-colors hover:text-[#092A31]"
              >
                <X className="size-4" aria-hidden />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast(): ToastValue {
  const value = useContext(ToastContext);
  if (!value) throw new Error("useToast must be used inside ToastProvider");
  return value;
}
