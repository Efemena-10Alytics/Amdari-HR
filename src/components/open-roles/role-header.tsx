"use client";

import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Pencil } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Role } from "./data";

/** Back link, title block and the Overview / Applicants tabs. */
export function RoleHeader({ role, tab }: { role: Role; tab: "overview" | "applicants" }) {
  return (
    <>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <Link
          href="/open-roles"
          className="inline-flex items-center gap-2 text-sm text-[#475569] transition-opacity hover:opacity-80"
        >
          <ArrowLeft className="size-4" aria-hidden />
          Back
        </Link>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            href={`/open-roles/${role.id}/edit`}
            className="inline-flex h-12 items-center gap-2 rounded-xl bg-[#E4EDEF] px-5 text-sm font-semibold text-[#092A31] transition-colors hover:bg-[#d8e5e8]"
          >
            <Pencil className="size-4" aria-hidden />
            Edit role
          </Link>
          <button
            type="button"
            className="inline-flex h-12 items-center gap-2 rounded-xl bg-[#156374] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#0f4d5a]"
          >
            Share link
            <ArrowUpRight className="size-4" aria-hidden />
          </button>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <h1 className="font-clash-display text-4xl font-semibold text-[#092A31]">{role.title}</h1>
        <span className="inline-flex h-7 items-center rounded-full bg-[#DCF5E4] px-3 text-xs font-medium text-[#1F7A4A]">
          {role.status}
        </span>
      </div>
      <p className="mt-2 text-base text-[#64748B]">
        {role.department} · {role.employmentType} &nbsp;•&nbsp; {role.workplace}
      </p>

      <nav className="mt-6 flex gap-8 border-b border-[#E2E8F0]">
        {(
          [
            ["overview", "Overview", `/open-roles/${role.id}`, null],
            [
              "applicants",
              "Applicants",
              `/open-roles/${role.id}/applicants`,
              String(role.applicants),
            ],
          ] as const
        ).map(([key, label, href, count]) => (
          <Link
            key={key}
            href={href}
            aria-current={tab === key ? "page" : undefined}
            className={cn(
              "-mb-px border-b-2 pb-3 text-base transition-colors",
              tab === key
                ? "border-[#156374] font-semibold text-[#092A31]"
                : "border-transparent text-[#64748B] hover:text-[#092A31]",
            )}
          >
            {label}
            {count && <span className="ml-2 text-sm text-[#94A3B8]">{count}</span>}
          </Link>
        ))}
      </nav>
    </>
  );
}
