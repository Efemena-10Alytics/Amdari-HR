"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BriefcaseBusiness,
  CalendarDays,
  ExternalLink,
  LayoutGrid,
  LineChart,
  User,
  Users,
} from "lucide-react";
import { BrandMark } from "./brand-mark";
import { cn } from "@/lib/utils";

const NAV = [
  { label: "Dashboard", href: "/", icon: LayoutGrid },
  { label: "Open roles", href: "/open-roles", icon: BriefcaseBusiness },
  { label: "Applicants", href: "/applicants", icon: User },
  { label: "Interviews", href: "/interviews", icon: CalendarDays },
  { label: "Reports", href: "/reports", icon: LineChart },
  { label: "Hiring team", href: "/hiring-team", icon: Users },
];

export function AppSidebar() {
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <aside className="hidden w-60 shrink-0 flex-col self-start overflow-y-auto border-r border-[#EEF2F6] bg-white lg:sticky lg:top-0 lg:flex lg:h-screen">
      <div className="flex h-20 items-center px-6">
        <Link href="/" aria-label="Amdari recruitment home">
          <BrandMark />
        </Link>
      </div>

      <nav className="flex flex-col gap-1 px-4 py-2">
        {NAV.map(({ label, href, icon: Icon }) => {
          const active = isActive(href);
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex h-12 items-center gap-3 rounded-xl px-4 text-sm transition-colors",
                active
                  ? "bg-[#156374] font-medium text-white"
                  : "text-[#475569] hover:bg-[#F1F5F6]",
              )}
            >
              <Icon className="size-5 shrink-0" aria-hidden />
              {label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto p-4">
        <div className="rounded-2xl bg-[#092A31] p-4 text-white">
          <p className="font-clash-display text-base font-semibold">Your careers page</p>
          <p className="mt-0.5 text-xs text-[#9FBAC0]">Live and ready for talent</p>
          <p className="mt-3 text-xs leading-relaxed text-[#C7D7DB]">
            Give great people a place to find their next opportunity.
          </p>
          <a
            href="https://www.amdari.io/hr-job-listing"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-[#E0C56B] text-sm font-semibold text-[#092A31] transition-opacity hover:opacity-90"
          >
            Preview careers
            <ExternalLink className="size-3.5" aria-hidden />
          </a>
        </div>
      </div>
    </aside>
  );
}
