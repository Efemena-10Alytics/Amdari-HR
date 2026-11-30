"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Bell, ChevronDown, LogOut, Search } from "lucide-react";
import { useAuth } from "@/features/auth/auth-context";

/** Second crumb for the fixed routes; the first crumb is always "Recruitment". */
const CRUMBS: Record<string, string> = {
  "/": "Overview",
  "/applicants": "Applicants",
  "/jobs/create": "Create a job",
  "/open-roles": "Open roles",
  "/interviews": "Interviews",
  "/interviews/schedule": "Schedule interview",
  "/reports": "Reports",
  "/reports/create": "Create report",
  "/team-billing": "Team billing",
  "/hiring-team": "Hiring team",
  "/hiring-team/invite": "Invite members",
};

/** Crumbs for the detail routes, matched in order on suffix then prefix. */
const PATTERNS: [RegExp, string][] = [
  [/\/email$/, "Email applicant"],
  [/\/decision$/, "Application decision"],
  [/\/cancel$/, "Cancel interview"],
  [/\/reschedule$/, "Reschedule interview"],
  [/\/scorecard$/, "Interview scorecard"],
  [/\/edit$/, "Edit role"],
  [/\/remove$/, "Remove member"],
  [/^\/open-roles\/[^/]+\/applicants$/, "Role applicants"],
  [/^\/applicants\//, "Applicant profile"],
  [/^\/interviews\//, "Interview details"],
  [/^\/open-roles\//, "Role overview"],
  [/^\/reports\//, "Report detail"],
  [/^\/hiring-team\//, "Member details"],
];

function crumbFor(pathname: string): string {
  if (CRUMBS[pathname]) return CRUMBS[pathname];
  return PATTERNS.find(([pattern]) => pattern.test(pathname))?.[1] ?? "Overview";
}

/** Initials from the API's fullName, falling back to the email. */
function initialsOf(fullName: string | undefined, email: string | undefined): string {
  const parts = (fullName ?? "").trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (email ?? "HR").slice(0, 2).toUpperCase();
}

function UserMenu() {
  const { user, signOut } = useAuth();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (event: MouseEvent) => {
      if (!wrapRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const name = user?.fullName?.trim() || user?.email || "HR personnel";
  const title = user?.jobTitle?.trim() || "HR Personnel";

  return (
    <div ref={wrapRef} className="relative shrink-0">
      <button
        type="button"
        aria-expanded={open}
        aria-label="Account menu"
        onClick={() => setOpen((current) => !current)}
        className="flex shrink-0 items-center gap-2.5 rounded-xl px-1 py-1 text-left transition-colors hover:bg-[#F1F5F6]"
      >
        <span className="flex size-10 items-center justify-center rounded-full bg-[#E8EFF1] text-sm font-semibold text-[#156374]">
          {initialsOf(user?.fullName, user?.email)}
        </span>
        <span className="hidden flex-col leading-tight sm:flex">
          <span className="text-sm font-semibold text-[#092A31]">{name}</span>
          <span className="text-xs text-[#64748B]">{title}</span>
        </span>
        <ChevronDown className="size-4 shrink-0 text-[#64748B]" aria-hidden />
      </button>

      {open && (
        <div className="absolute top-full right-0 z-40 mt-1 w-64 overflow-hidden rounded-xl border border-[#EEF2F6] bg-white py-2 shadow-xl">
          <div className="px-4 pt-1 pb-3">
            <p className="truncate text-sm font-semibold text-[#092A31]">{name}</p>
            <p className="mt-0.5 truncate text-xs text-[#64748B]">{user?.email}</p>
          </div>

          <hr className="mb-2 border-[#EEF2F6]" />

          <button
            type="button"
            onClick={() => {
              setOpen(false);
              void signOut();
            }}
            className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-[#C0392B] transition-colors hover:bg-[#F4F8F9]"
          >
            <LogOut className="size-4" aria-hidden />
            Sign out
          </button>
        </div>
      )}
    </div>
  );
}

export function TopBar() {
  const pathname = usePathname();
  const crumb = crumbFor(pathname);

  return (
    <header className="sticky top-0 z-30 flex h-20 shrink-0 items-center gap-4 border-b border-[#EEF2F6] bg-white px-4 lg:px-8">
      <nav aria-label="Breadcrumb" className="hidden min-w-0 items-center gap-2 text-sm sm:flex">
        <span className="text-[#64748B]">Recruitment</span>
        <span className="text-[#CBD5E1]">/</span>
        <span className="truncate font-semibold text-[#092A31]">{crumb}</span>
      </nav>

      <div className="relative ml-auto w-full max-w-85">
        <Search
          className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-[#94A3B8]"
          aria-hidden
        />
        <input
          type="search"
          placeholder="Search applicants or roles"
          aria-label="Search applicants or roles"
          className="h-11 w-full rounded-xl border border-[#E6EDEF] bg-white pr-4 pl-11 text-sm text-[#092A31] outline-none placeholder:text-[#94A3B8] focus:border-[#156374]"
        />
      </div>

      <button
        type="button"
        aria-label="Notifications"
        className="relative flex size-10 shrink-0 items-center justify-center rounded-full text-[#092A31] transition-colors hover:bg-[#F1F5F6]"
      >
        <Bell className="size-5" aria-hidden />
        <span className="absolute top-2 right-2.5 size-2 rounded-full bg-[#FFC107]" aria-hidden />
      </button>

      <span className="hidden h-8 w-px bg-[#EEF2F6] sm:block" aria-hidden />

      <UserMenu />

    </header>
  );
}
