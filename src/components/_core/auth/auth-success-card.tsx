"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const COPY: Record<string, { title: string; body: string; cta: string; href: string }> = {
  "forgot-password": {
    title: "Password updated",
    body: "Your password has been changed. Sign in with your new password to continue.",
    cta: "Back to login",
    href: "/auth/sign-in",
  },
  "verify-email": {
    title: "Email verified",
    body: "Thanks for confirming your address. Your HR account is ready to use.",
    cta: "Go to dashboard",
    href: "/",
  },
};

const DEFAULT = {
  title: "All set",
  body: "That worked. You can carry on from here.",
  cta: "Go to dashboard",
  href: "/",
};

export function AuthSuccessCard({ className }: { className?: string }) {
  const searchParams = useSearchParams();
  const copy = COPY[searchParams.get("type") ?? ""] ?? DEFAULT;

  return (
    <div
      className={cn(
        "rounded-2xl border border-gray-100 bg-white p-6 text-center sm:p-8",
        className,
      )}
    >
      <span
        aria-hidden
        className="mx-auto flex size-14 items-center justify-center rounded-full bg-[#DCF5E4] text-[#1F7A4A]"
      >
        <Check className="size-7" strokeWidth={3} />
      </span>

      <h1 className="mt-5 font-clash-display text-2xl font-semibold text-[#092A31]">
        {copy.title}
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-[#64748B]">{copy.body}</p>

      <Link
        href={copy.href}
        className="mt-6 flex h-10 w-full items-center justify-center rounded-md bg-[#0F4652] text-base font-medium text-white transition-colors hover:bg-[#0d3d47]"
      >
        {copy.cta}
      </Link>
    </div>
  );
}
