"use client";

import { useState, type ReactNode } from "react";
import { Eye, EyeOff, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { AlertCycleSvg } from "./svg";

/** The white card every auth form sits in. */
export function AuthCard({
  title,
  subtitle,
  className,
  children,
}: {
  title: string;
  subtitle: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("rounded-2xl border border-gray-100 bg-white p-4 sm:p-6", className)}>
      <p className="font-medium text-[#092A31]">{title}</p>
      <p className="mt-1 text-sm text-[#64748B]">{subtitle}</p>
      {children}
    </div>
  );
}

export function ErrorAlert({
  message,
  onDismiss,
}: {
  message: string;
  onDismiss?: () => void;
}) {
  return (
    <div
      role="alert"
      className="mt-4 flex items-start gap-2.5 rounded-lg bg-[#FDECEC] p-3 text-sm text-[#C0392B]"
    >
      <AlertCycleSvg className="mt-0.5 size-4 shrink-0" />
      <p className="min-w-0 flex-1 leading-relaxed">{message}</p>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss"
          className="shrink-0 transition-opacity hover:opacity-70"
        >
          <X className="size-4" aria-hidden />
        </button>
      )}
    </div>
  );
}

const INPUT =
  "w-full rounded-md bg-[#F8FAFC] px-4 py-3 text-sm text-[#092A31] placeholder:text-[#94A3B8] focus:border-transparent focus:ring-2 focus:ring-[#156374] focus:outline-none";

export function TextField({
  id,
  label,
  type = "text",
  value,
  onChange,
  placeholder,
  autoComplete,
  inputMode,
  required = true,
}: {
  id: string;
  label: string;
  type?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  autoComplete?: string;
  inputMode?: "text" | "numeric" | "email";
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-[#092A31]">
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        autoComplete={autoComplete}
        inputMode={inputMode}
        required={required}
        className={INPUT}
      />
    </div>
  );
}

export function PasswordField({
  id,
  label,
  value,
  onChange,
  placeholder,
  autoComplete = "current-password",
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  autoComplete?: string;
}) {
  const [visible, setVisible] = useState(false);

  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-[#092A31]">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type={visible ? "text" : "password"}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          autoComplete={autoComplete}
          required
          className={cn(INPUT, "rounded-lg pr-12")}
        />
        <button
          type="button"
          onClick={() => setVisible((current) => !current)}
          aria-label={visible ? "Hide password" : "Show password"}
          className="absolute top-1/2 right-3 -translate-y-1/2 p-1 text-[#64748B] transition-colors hover:text-[#092A31]"
        >
          {visible ? <EyeOff className="size-5" aria-hidden /> : <Eye className="size-5" aria-hidden />}
        </button>
      </div>
    </div>
  );
}

export function SubmitButton({
  pending,
  disabled,
  children,
  pendingLabel,
}: {
  pending: boolean;
  disabled?: boolean;
  children: ReactNode;
  pendingLabel: string;
}) {
  return (
    <button
      type="submit"
      disabled={pending || disabled}
      className="h-10 w-full rounded-md bg-[#0F4652] text-base font-medium text-white transition-colors hover:bg-[#0d3d47] disabled:opacity-70"
    >
      {pending ? pendingLabel : children}
    </button>
  );
}
