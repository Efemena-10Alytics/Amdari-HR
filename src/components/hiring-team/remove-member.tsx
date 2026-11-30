"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, X } from "lucide-react";
import type { Member } from "./data";
import { Avatar, Banner, CheckRow, ContextCard, ReadOnlyRow } from "./ui";

const REASSIGNEE = "Emem · Engineering Lead";

export function RemoveMember({ member }: { member: Member }) {
  const [steps, setSteps] = useState<Record<string, boolean>>({
    "Frontend Developer opening reassigned": true,
    "Upcoming panel assignment transferred to Emem": true,
    "Notify the removed member and new assignee": true,
  });

  const contextLines = [
    member.email,
    `Previously assigned: ${member.roles}`,
    "Reassigned to: Emem",
    "Workspace owner: Zainab Akinfenwa",
    "Result: 7 active members + 2 invitations",
  ];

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
        Remove member
      </h1>
      <p className="mt-2 text-base text-[#64748B]">
        {member.name} · {member.permission}
      </p>

      <div className="mt-6 grid grid-cols-1 items-start gap-5 xl:grid-cols-[minmax(0,1.1fr)_minmax(0,0.6fr)]">
        <section className="app-card relative min-w-0 p-6">
          <Link
            href="/hiring-team"
            aria-label="Close"
            className="absolute top-6 right-6 text-[#64748B] transition-opacity hover:opacity-70"
          >
            <X className="size-5" aria-hidden />
          </Link>

          <h2 className="font-clash-display text-2xl font-semibold text-[#092A31]">
            Member removed
          </h2>
          <p className="mt-1 text-sm text-[#64748B]">
            {member.name} no longer has access to this workspace.
          </p>

          <div className="mt-5 flex items-center gap-3">
            <Avatar initials={member.initials} />
            <div className="min-w-0">
              <p className="truncate font-semibold text-[#092A31]">{member.name}</p>
              <p className="truncate text-sm text-[#64748B]">
                {member.email} · {member.permission}
              </p>
            </div>
          </div>

          <div className="mt-5">
            <Banner tone="amber" title="Access and upcoming responsibilities updated">
              Workspace sessions revoked. One assigned opening and one upcoming interview were
              reassigned; past scorecards remain attributed to {member.name.split(" ")[0]}.
            </Banner>
          </div>

          <div className="mt-5">
            <ReadOnlyRow label="Reassigned to" value={REASSIGNEE} />
          </div>

          <div className="mt-5 flex flex-col gap-3.5">
            {Object.keys(steps).map((label) => (
              <CheckRow
                key={label}
                label={label}
                checked={steps[label]}
                onChange={(checked) => setSteps((current) => ({ ...current, [label]: checked }))}
              />
            ))}
          </div>

          <div className="mt-5">
            <Banner tone="green" title="Removal confirmed">
              {member.name.split(" ")[0]} removed on 19 Oct 2026, 10:30 WAT. 7 active members + 2
              invitations now reserve 9 of 10 seats.
            </Banner>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-[#64748B]">
            Ownership is unaffected. Zainab Akinfenwa remains the workspace owner. Historical
            notes and evaluations are retained.
          </p>

          <hr className="my-5 border-[#EEF2F6]" />

          <div className="flex items-center justify-between gap-3">
            <Link
              href="/hiring-team"
              className="text-sm font-medium text-[#64748B] transition-opacity hover:opacity-80"
            >
              Close
            </Link>
            <Link
              href="/hiring-team"
              className="inline-flex h-12 items-center rounded-xl bg-[#156374] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#0f4d5a]"
            >
              Back to hiring team
            </Link>
          </div>
        </section>

        <ContextCard
          heading={`${member.name} · ${member.permission}`}
          lines={contextLines}
        />
      </div>
    </div>
  );
}
