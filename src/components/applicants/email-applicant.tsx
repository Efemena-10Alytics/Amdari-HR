"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { EMAIL_DRAFT, EMAIL_TEMPLATES, type Applicant } from "./data";
import { Banner, ContextCard, Field, SelectInput, TextArea, TextInput } from "./ui";

export function EmailApplicant({ applicant }: { applicant: Applicant }) {
  const [template, setTemplate] = useState(EMAIL_TEMPLATES[0]);
  const [subject, setSubject] = useState(EMAIL_DRAFT.subject);
  const [message, setMessage] = useState(EMAIL_DRAFT.body);
  const to = `${applicant.name} <${applicant.email}>`;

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
        Email applicant
      </h1>
      <p className="mt-2 text-base text-[#64748B]">
        {applicant.name} · {applicant.appliedFor}
      </p>

      <div className="mt-6 grid grid-cols-1 items-start gap-5 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,0.9fr)]">
        <section className="app-card min-w-0 p-6">
          <div className="flex flex-col gap-5">
            <Field id="email-to" label="To">
              <input
                id="email-to"
                value={to}
                readOnly
                className="h-13 w-full rounded-xl bg-[#F7F9FA] px-4 text-sm text-[#092A31] outline-none"
              />
            </Field>

            <Field id="email-template" label="Template">
              <SelectInput
                id="email-template"
                options={EMAIL_TEMPLATES}
                value={template}
                onChange={setTemplate}
              />
            </Field>

            <Field id="email-subject" label="Subject">
              <TextInput id="email-subject" value={subject} onChange={setSubject} />
            </Field>

            <Field id="email-message" label="Sent message">
              <TextArea id="email-message" rows={10} value={message} onChange={setMessage} />
            </Field>
          </div>

          <p className="mt-4 text-sm text-[#64748B]">{EMAIL_DRAFT.from}</p>

          <div className="mt-5">
            <Banner tone="green" title={`Delivered to ${applicant.email}`}>
              {EMAIL_DRAFT.delivered}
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
              href={`/applicants/${applicant.id}`}
              className="inline-flex h-12 items-center rounded-xl bg-[#156374] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#0f4d5a]"
            >
              Back to profile
            </Link>
          </div>
        </section>

        <ContextCard applicant={applicant} stageLine={`Stage: ${applicant.stage}`} />
      </div>
    </div>
  );
}
