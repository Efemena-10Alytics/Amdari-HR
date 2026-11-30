"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Plus, Search } from "lucide-react";
import { MetricCard } from "@/components/metric-card";
import { cn } from "@/lib/utils";
import { MEMBERS, PENDING_INVITATIONS, PERMISSION_FILTERS, TEAM_STATS } from "./data";
import { Avatar, Banner, Pill, SelectRow } from "./ui";

type Tab = "members" | "invitations";

export function HiringTeamOverview() {
  const [tab, setTab] = useState<Tab>("members");
  const [search, setSearch] = useState("");
  const [permission, setPermission] = useState(PERMISSION_FILTERS[0]);

  const members = useMemo(() => {
    const needle = search.trim().toLowerCase();
    return MEMBERS.filter((member) => {
      const matchesPermission =
        permission === PERMISSION_FILTERS[0] || member.permission === permission;
      const matchesSearch =
        !needle ||
        member.name.toLowerCase().includes(needle) ||
        member.email.toLowerCase().includes(needle);
      return matchesPermission && matchesSearch;
    });
  }, [permission, search]);

  return (
    <div className="min-w-0 px-4 py-8 lg:px-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <h1 className="font-clash-display text-4xl font-semibold text-[#092A31]">
            Hiring team
          </h1>
          <p className="mt-2 text-base text-[#64748B]">
            Give your colleagues the right access to make great hires together.
          </p>
        </div>
        <Link
          href="/hiring-team/invite"
          className="inline-flex h-12 items-center gap-2 rounded-xl bg-[#156374] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#0f4d5a]"
        >
          <Plus className="size-4" aria-hidden />
          Invite members
        </Link>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {TEAM_STATS.map((stat) => (
          <MetricCard key={stat.label} {...stat} chipTone="tint" />
        ))}
      </div>

      {/* Roster */}
      <section className="app-card mt-5 min-w-0 p-6">
        <div className="flex gap-6 border-b border-[#EEF2F6]">
          {(
            [
              ["members", "Members", MEMBERS.length],
              ["invitations", "Pending invitations", PENDING_INVITATIONS.length],
            ] as const
          ).map(([key, label, count]) => (
            <button
              key={key}
              type="button"
              onClick={() => setTab(key)}
              aria-current={tab === key ? "true" : undefined}
              className={cn(
                "-mb-px border-b-2 pb-3 text-sm transition-colors",
                tab === key
                  ? "border-[#156374] font-semibold text-[#092A31]"
                  : "border-transparent text-[#64748B] hover:text-[#092A31]",
              )}
            >
              {label} <span className="ml-1 text-[#94A3B8]">{count}</span>
            </button>
          ))}
        </div>

        {tab === "members" ? (
          <>
            <div className="mt-5 flex flex-wrap items-center gap-4">
              <div className="relative w-full sm:w-85">
                <Search
                  className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-[#94A3B8]"
                  aria-hidden
                />
                <input
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search members"
                  aria-label="Search members"
                  className="h-12 w-full rounded-xl border border-[#E6EDEF] bg-white pr-4 pl-11 text-sm text-[#092A31] outline-none placeholder:text-[#94A3B8] focus:border-[#156374]"
                />
              </div>
              <div className="w-full sm:w-50">
                <SelectRow
                  id="permission-filter"
                  options={PERMISSION_FILTERS}
                  value={permission}
                  onChange={setPermission}
                />
              </div>
              <p className="text-sm text-[#64748B]">
                Workspace access is managed by owners and admins.
              </p>
            </div>

            <div className="mt-5 overflow-x-auto">
              <table className="w-full min-w-200 border-collapse text-left">
                <thead>
                  <tr className="border-b border-[#EEF2F6] text-xs tracking-wide text-[#94A3B8] uppercase">
                    <th className="pb-3 font-medium">Member</th>
                    <th className="pb-3 font-medium">Permission</th>
                    <th className="pb-3 font-medium">Assigned roles</th>
                    <th className="pb-3 font-medium">Last active</th>
                    <th className="pb-3 font-medium">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {members.map((member) => (
                    <tr key={member.id} className="border-b border-[#F4F7F8] last:border-b-0">
                      <td className="py-4">
                        <div className="flex items-center gap-3">
                          <Avatar initials={member.initials} />
                          <div className="min-w-0">
                            <p className="truncate font-semibold text-[#092A31]">{member.name}</p>
                            <p className="truncate text-sm text-[#64748B]">{member.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4">
                        <Pill>{member.permission}</Pill>
                      </td>
                      <td className="py-4 text-sm text-[#475569]">{member.roles}</td>
                      <td className="py-4 text-sm text-[#475569]">{member.lastActive}</td>
                      <td className="py-4">
                        {member.isOwner ? (
                          <span className="text-sm text-[#64748B]">You · Owner</span>
                        ) : (
                          <div className="flex flex-col items-start gap-1">
                            <Link
                              href={`/hiring-team/${member.id}`}
                              className="text-sm font-medium text-[#156374] hover:underline"
                            >
                              Manage access
                            </Link>
                            <Link
                              href={`/hiring-team/${member.id}/remove`}
                              className="text-sm font-medium text-[#C0392B] hover:underline"
                            >
                              Remove member
                            </Link>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="mt-5 text-sm text-[#64748B]">
              {members.length === MEMBERS.length
                ? `Showing all ${MEMBERS.length} active members`
                : `Showing ${members.length} of ${MEMBERS.length} active members`}
            </p>
          </>
        ) : (
          <PendingTable />
        )}
      </section>

      {/* Pending invitations */}
      <section className="app-card mt-5 min-w-0 p-6">
        <h2 className="font-clash-display text-2xl font-semibold text-[#092A31]">
          Pending invitations
        </h2>
        <p className="mt-1 text-sm text-[#64748B]">
          Invitations reserve seats until accepted or removed.
        </p>
        <div className="mt-5">
          <PendingTable />
        </div>
      </section>

      <div className="mt-5">
        <Banner tone="tint" title="Access stays focused">
          Interviewers only see assigned candidates and scorecards. Billing and workspace settings
          are limited to owners and admins.
        </Banner>
      </div>
    </div>
  );
}

function PendingTable() {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-175 border-collapse text-left">
        <thead>
          <tr className="border-b border-[#EEF2F6] text-xs tracking-wide text-[#94A3B8] uppercase">
            <th className="pb-3 font-medium">Email</th>
            <th className="pb-3 font-medium">Permission</th>
            <th className="pb-3 font-medium">Assigned role</th>
            <th className="pb-3 font-medium">Status</th>
            <th className="pb-3 font-medium">Action</th>
          </tr>
        </thead>
        <tbody>
          {PENDING_INVITATIONS.map((invite) => (
            <tr key={invite.email} className="border-b border-[#F4F7F8] last:border-b-0">
              <td className="py-5 text-sm text-[#092A31]">{invite.email}</td>
              <td className="py-5 text-sm text-[#475569]">{invite.permission}</td>
              <td className="py-5 text-sm text-[#475569]">{invite.role}</td>
              <td className="py-5">
                <Pill tone="amber">{invite.status}</Pill>
              </td>
              <td className="py-5">
                <Link
                  href="/hiring-team/emem"
                  className="text-sm font-medium text-[#156374] hover:underline"
                >
                  Manage access →
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
