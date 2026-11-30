"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, X } from "lucide-react";
import { DECISION, type Applicant } from "./data";
import { Banner, CheckRow, ContextCard, Field, TextArea, TextInput } from "./ui";

export function ApplicationDecision({ applicant }: { applicant: Applicant }) {
  const [reason, setReason] = useState(DECISION.reason);
  const [note, setNote] = useState(DECISION.note);
  const [notify, setNotify] = useState(true);
  const firstName = applicant.name.split(" ")[0];

  return (
    <div className="min-w-0 px-4 py-8 lg:px-8">
      <Link
        href="/applicants"
        className="inline-flex items-center gap-2 text-sm text-[#475569] transition-opacity hover:opacity-80"
      >
        <ArrowLeft className="size-4" aria-hidden />
        Back to applicants
      </Link>

      <h1 className="mt-5 font-clash-display text-4xl font-semibold text-[#092A31]">
        Application decision
      </h1>
      <p className="mt-2 text-base text-[#64748B]">
        {applicant.name} · {applicant.appliedFor}
      </p>

      <div className="mt-6 grid grid-cols-1 items-start gap-5 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,0.9fr)]">
        <section className="app-card relative min-w-0 p-6">
          <Link
            href={`/applicants/${applicant.id}`}
            aria-label="Close"
            className="absolute top-6 right-6 text-[#64748B] transition-opacity hover:opacity-70"
          >
            <X className="size-5" aria-hidden />
          </Link>

          <h2 className="font-clash-display text-2xl font-semibold text-[#092A31]">
            Application rejected
          </h2>
          <p className="mt-1 text-sm text-[#64748B]">
            Your decision and candidate notification are saved.
          </p>

          <div className="mt-5">
            <Banner tone="amber" title="This decision applies to this application only">
              {firstName}&apos;s profile, resume and hiring notes remain available. Other
              applications are not affected.
            </Banner>
          </div>

          <div className="mt-5 flex flex-col gap-5">
            <Field id="decision-reason" label="Saved rejection reason">
              <TextInput id="decision-reason" value={reason} onChange={setReason} />
            </Field>

            <Field id="decision-note" label="Internal note · optional">
              <TextArea id="decision-note" rows={4} value={note} onChange={setNote} />
            </Field>
          </div>

          <div className="mt-5">
            <CheckRow
              label="Send a respectful candidate notification"
              checked={notify}
              onChange={setNotify}
            />
          </div>

          {notify && <p className="mt-3 text-sm text-[#64748B]">{DECISION.notified}</p>}

          <div className="mt-5">
            <Banner tone="rose" title="Applicant marked Not proceeding">
              {DECISION.confirmed}
            </Banner>
          </div>

          <hr className="mt-6 border-[#EEF2F6]" />

          <div className="flex flex-wrap items-center justify-between gap-3 pt-5">
            <Link
              href="/applicants"
              className="text-sm font-semibold text-[#092A31] transition-opacity hover:opacity-70"
            >
              Close
            </Link>
            <Link
              href="/applicants"
              className="inline-flex h-12 items-center rounded-xl bg-[#156374] px-8 text-sm font-semibold text-white transition-colors hover:bg-[#0f4d5a]"
            >
              Send
            </Link>
          </div>
        </section>

        <ContextCard applicant={applicant} stageLine="Current stage: Not proceeding" />
      </div>
    </div>
  );
}
