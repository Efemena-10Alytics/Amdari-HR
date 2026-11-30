"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, X } from "lucide-react";
import { INVITE_PERMISSIONS, PENDING_INVITATIONS } from "./data";
import { Banner, CheckRow, ContextCard, Pill, SelectRow } from "./ui";

const CONTEXT_LINES = [
  "Growth plan · 10 included seats",
  "8 active team members",
  "2 pending invitations",
  "10 of 10 seats now reserved",
  "Invitation links expire 26 Oct 2026",
];

export function InviteMembers() {
  const [emails, setEmails] = useState(
    PENDING_INVITATIONS.map((invite) => invite.email).join("\n"),
  );
  const [permission, setPermission] = useState(INVITE_PERMISSIONS[0]);
  const [sendEmails, setSendEmails] = useState(true);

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
        Invite members
      </h1>
      <p className="mt-2 text-base text-[#64748B]">Add colleagues to your hiring team</p>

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
            Invitations sent
          </h2>
          <p className="mt-1 text-sm text-[#64748B]">
            Two colleagues have been invited to your Amdari workspace.
          </p>

          <div className="mt-6">
            <label htmlFor="invite-emails" className="mb-1.5 block text-sm text-[#092A31]">
              Invited email addresses
            </label>
            <textarea
              id="invite-emails"
              rows={4}
              value={emails}
              onChange={(event) => setEmails(event.target.value)}
              className="w-full resize-y rounded-xl bg-[#F7F9FA] px-4 py-3 text-sm leading-relaxed text-[#092A31] outline-none focus:ring-1 focus:ring-[#156374]"
            />
          </div>

          <div className="mt-5">
            <SelectRow
              id="invite-permission"
              label="Permission"
              options={INVITE_PERMISSIONS}
              value={permission}
              onChange={setPermission}
            />
          </div>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-125 border-collapse text-left">
              <thead>
                <tr className="border-y border-[#EEF2F6] bg-[#FAFCFC] text-xs tracking-wide text-[#94A3B8] uppercase">
                  <th className="py-3 pl-4 font-medium">Invitee</th>
                  <th className="py-3 font-medium">Assigned opening</th>
                  <th className="py-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {PENDING_INVITATIONS.map((invite) => (
                  <tr key={invite.email} className="border-b border-[#F4F7F8] last:border-b-0">
                    <td className="py-5 pl-4 text-sm text-[#092A31]">{invite.email}</td>
                    <td className="py-5 text-sm text-[#475569]">{invite.role}</td>
                    <td className="py-5">
                      <Pill tone="amber">{invite.status}</Pill>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-5">
            <CheckRow
              label="Send invitation emails with workspace access instructions"
              checked={sendEmails}
              onChange={setSendEmails}
            />
          </div>

          <div className="mt-5">
            <Banner tone="green" title="2 invitations delivered">
              Sent 19 Oct 2026, 10:15 WAT. Both seats are now reserved; 10 of 10 seats allocated.
            </Banner>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-[#64748B]">
            Invited members can view assigned applications, interview context and scorecards. They
            cannot manage billing or invite others.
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

        <ContextCard heading="Add colleagues to your hiring team" lines={CONTEXT_LINES} />
      </div>
    </div>
  );
}
