"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PERMISSION_LEVELS, type Member } from "./data";
import { Avatar, Banner, CheckRow, Pill, SelectRow } from "./ui";

const PERMISSION_SCOPES = [
  { label: "Manage applicants and stages for assigned roles", checked: true },
  { label: "Schedule interviews and view team scorecards", checked: true },
  { label: "Manage team billing and workspace ownership", checked: false },
];

const ASSIGNED_OPENINGS = [
  "Frontend Developer · Design & Engineering",
  "Backend Developer · Design & Engineering",
  "Product Designer · Design & Engineering",
];

const RECENT_ACTIVITY = [
  {
    at: "19 Oct, 08:30 WAT",
    what: "Reviewed the technical interview agenda for Zainab Bello.",
  },
  { at: "18 Oct, 15:10 WAT", what: "Updated Frontend Developer applicant evaluations." },
];

export function MemberDetails({ member }: { member: Member }) {
  const [permission, setPermission] = useState(member.permission);
  const [scopes, setScopes] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(PERMISSION_SCOPES.map((scope) => [scope.label, scope.checked])),
  );
  const [openings, setOpenings] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(ASSIGNED_OPENINGS.map((opening) => [opening, true])),
  );

  return (
    <div className="min-w-0 px-4 py-8 lg:px-8">
      <Link
        href="/hiring-team"
        className="inline-flex items-center gap-2 text-sm text-[#475569] transition-opacity hover:opacity-80"
      >
        <ArrowLeft className="size-4" aria-hidden />
        Back to hiring team
      </Link>

      <h1 className="mt-5 font-clash-display text-4xl font-semibold text-[#092A31]">
        Member details &amp; access
      </h1>
      <p className="mt-2 text-base text-[#64748B]">
        Manage permissions and assigned openings without changing historical activity.
      </p>

      <div className="mt-6">
        <Banner tone="green" title="Access changes saved">
          {member.name}&apos;s {permission} access and three assigned openings are up to date.
        </Banner>
      </div>

      <div className="mt-6 grid grid-cols-1 items-start gap-5 xl:grid-cols-[minmax(0,1.1fr)_minmax(0,0.8fr)]">
        <div className="flex min-w-0 flex-col gap-5">
          {/* Profile */}
          <section className="app-card p-6">
            <h2 className="font-clash-display text-2xl font-semibold text-[#092A31]">
              Member profile
            </h2>

            <div className="mt-5 flex items-center gap-3">
              <Avatar initials={member.initials} />
              <div className="min-w-0">
                <p className="truncate font-semibold text-[#092A31]">{member.name}</p>
                <p className="truncate text-sm text-[#64748B]">
                  {member.email} · Engineering Lead
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-4">
              <Pill tone="green">Active</Pill>
              <p className="text-sm text-[#475569]">
                Joined 2 Sep 2026 · Last active today, 08:30 WAT
              </p>
            </div>
          </section>

          {/* Permissions */}
          <section className="app-card p-6">
            <h2 className="font-clash-display text-2xl font-semibold text-[#092A31]">
              Workspace permissions
            </h2>

            <div className="mt-5">
              <SelectRow
                id="permission-level"
                label="Permission level"
                options={PERMISSION_LEVELS}
                value={permission}
                onChange={(value) => setPermission(value as Member["permission"])}
              />
            </div>

            <div className="mt-5 flex flex-col gap-3.5">
              {PERMISSION_SCOPES.map((scope) => (
                <CheckRow
                  key={scope.label}
                  label={scope.label}
                  checked={scopes[scope.label]}
                  onChange={(checked) =>
                    setScopes((current) => ({ ...current, [scope.label]: checked }))
                  }
                />
              ))}
            </div>

            <p className="mt-4 text-xs text-[#94A3B8]">
              Owners and admins retain workspace-wide access.
            </p>
          </section>

          {/* Assigned openings */}
          <section className="app-card p-6">
            <h2 className="font-clash-display text-2xl font-semibold text-[#092A31]">
              Assigned openings
            </h2>

            <div className="mt-5 flex flex-col gap-3.5">
              {ASSIGNED_OPENINGS.map((opening) => (
                <CheckRow
                  key={opening}
                  label={opening}
                  checked={openings[opening]}
                  onChange={(checked) =>
                    setOpenings((current) => ({ ...current, [opening]: checked }))
                  }
                />
              ))}
            </div>

            <p className="mt-4 text-xs text-[#94A3B8]">
              {member.name} can access applicants and evaluations for these three openings.
            </p>
          </section>
        </div>

        <div className="flex min-w-0 flex-col gap-5">
          {/* Recent activity */}
          <section className="app-card p-6">
            <h2 className="font-clash-display text-2xl font-semibold text-[#092A31]">
              Recent activity
            </h2>

            <div className="mt-5 flex flex-col">
              {RECENT_ACTIVITY.map((entry, index) => (
                <div
                  key={entry.at}
                  className={index > 0 ? "mt-5 border-t border-[#EEF2F6] pt-5" : ""}
                >
                  <p className="text-sm text-[#64748B]">{entry.at}</p>
                  <p className="mt-2 text-sm leading-relaxed text-[#092A31]">{entry.what}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Pending invitation */}
          <section className="app-card p-6">
            <h2 className="font-clash-display text-2xl font-semibold text-[#092A31]">
              Pending invitation management
            </h2>

            <div className="mt-5 flex items-center gap-3">
              <Avatar initials="A" />
              <div className="min-w-0">
                <p className="truncate font-semibold text-[#092A31]">Amara</p>
                <p className="truncate text-sm text-[#64748B]">
                  amara@amdari.com · Interviewer
                </p>
              </div>
            </div>

            <div className="mt-4">
              <Pill tone="amber">Pending invitation</Pill>
            </div>

            <p className="mt-4 text-sm text-[#475569]">Assigned opening: Product Designer</p>
            <p className="mt-1 text-sm text-[#475569]">
              Invited 19 Oct 2026 · Expires 26 Oct 2026
            </p>

            <div className="mt-5">
              <Banner tone="green" title="Invitation resent">
                A fresh invitation email was delivered to amara@amdari.com at 10:22 WAT. The
                reserved seat is unchanged.
              </Banner>
            </div>

            <p className="mt-4 text-sm text-[#64748B]">
              Latest invitation delivery is recorded here; no duplicate member was created.
            </p>
          </section>
        </div>
      </div>

      <hr className="mt-8 border-[#EEF2F6]" />

      <div className="flex flex-wrap items-center justify-between gap-3 py-5">
        <p className="text-sm text-[#64748B]">✓ All changes saved · 19 Oct 2026</p>
        <Link
          href="/hiring-team"
          className="inline-flex h-12 items-center rounded-xl bg-[#156374] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#0f4d5a]"
        >
          Back to hiring team
        </Link>
      </div>
    </div>
  );
}
