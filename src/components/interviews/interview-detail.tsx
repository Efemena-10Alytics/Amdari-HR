import Link from "next/link";
import { ArrowLeft, Check, Pencil, X } from "lucide-react";
import type { Interview } from "./data";

export function InterviewDetail({ interview }: { interview: Interview }) {
  return (
    <div className="min-w-0 px-4 py-8 lg:px-8">
      <Link
        href="/interviews"
        className="inline-flex items-center gap-2 text-sm text-[#475569] transition-opacity hover:opacity-80"
      >
        <ArrowLeft className="size-4" aria-hidden />
        Back to interviews
      </Link>

      <div className="mt-5 flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <h1 className="font-clash-display text-4xl font-semibold text-[#092A31]">
            {interview.kind}
          </h1>
          <p className="mt-2 text-base text-[#64748B]">
            {interview.candidate} · {interview.role} · {interview.department}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            href={`/interviews/${interview.id}/reschedule`}
            className="inline-flex h-12 items-center gap-2 rounded-xl bg-[#E4EDEF] px-5 text-sm font-semibold text-[#092A31] transition-colors hover:bg-[#d8e5e8]"
          >
            <Pencil className="size-4" aria-hidden />
            Reschedule
          </Link>
          <Link
            href={`/interviews/${interview.id}/cancel`}
            className="inline-flex h-12 items-center gap-2 rounded-xl bg-[#FDECEC] px-5 text-sm font-semibold text-[#C0392B] transition-colors hover:bg-[#fbdede]"
          >
            <X className="size-4" aria-hidden />
            Cancel interview
          </Link>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-4">
        <span className="inline-flex h-7 items-center rounded-full bg-[#DCF5E4] px-3 text-xs font-medium text-[#1F7A4A]">
          {interview.status}
        </span>
        <p className="text-sm text-[#475569]">
          {interview.date} · {interview.time} · WAT (UTC+1)
        </p>
      </div>

      <div className="mt-6 grid grid-cols-1 items-start gap-5 xl:grid-cols-[minmax(0,1.1fr)_minmax(0,0.8fr)]">
        {/* Meeting details */}
        <section className="app-card min-w-0 p-6">
          <h2 className="font-clash-display text-xl font-semibold text-[#092A31]">
            Meeting details
          </h2>

          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <p className="text-sm text-[#64748B]">Date &amp; time</p>
              <p className="mt-1 font-semibold text-[#092A31]">
                {interview.date.replace(/^\w+, /, "")} · {interview.time}
              </p>
              <p className="mt-1 text-sm text-[#64748B]">West Africa Time (UTC+1)</p>
            </div>
            <div>
              <p className="text-sm text-[#64748B]">Duration</p>
              <p className="mt-1 font-semibold text-[#092A31]">
                {interview.duration} · {interview.locationType}
              </p>
            </div>
          </div>

          <hr className="my-5 border-[#EEF2F6]" />

          <p className="font-semibold text-[#092A31]">Google Meet</p>
          <p className="mt-3 text-sm text-[#475569]">{interview.meetingLink}</p>

          <div className="mt-5 flex items-start gap-3 rounded-xl bg-[#ECFBF1] p-4">
            <Check className="mt-0.5 size-4 shrink-0 text-[#1F7A4A]" aria-hidden />
            <div className="min-w-0">
              <p className="text-sm font-semibold text-[#092A31]">Meeting link copied</p>
              <p className="mt-0.5 text-sm text-[#475569]">
                The interview URL is ready to paste into your calendar or message.
              </p>
            </div>
          </div>

          <p className="mt-5 text-sm text-[#64748B]">
            Invitation accepted by {interview.candidate} and both interviewers.
          </p>
        </section>

        <div className="flex min-w-0 flex-col gap-5">
          {/* Candidate */}
          <section className="app-card p-6">
            <h2 className="font-clash-display text-xl font-semibold text-[#092A31]">Candidate</h2>

            <div className="mt-5 flex items-center gap-3">
              <span
                aria-hidden
                className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#E8EFF1] text-xs font-semibold text-[#156374]"
              >
                {interview.initials}
              </span>
              <div className="min-w-0">
                <p className="truncate font-semibold text-[#092A31]">{interview.candidate}</p>
                <p className="truncate text-sm text-[#64748B]">{interview.role}</p>
              </div>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#475569]">
              zainab.bello@gmail.com +234 812 555 0196 · Lagos, Nigeria
            </p>

            <span className="mt-4 inline-flex h-7 items-center rounded-full bg-[#FFF2CC] px-3 text-xs font-medium text-[#8A6D1B]">
              Interview
            </span>

            <p className="mt-4 text-sm leading-relaxed text-[#64748B]">
              Applied 17 Oct 2026 · Careers page · 4 years of frontend experience
            </p>
          </section>

          {/* Panel */}
          <section className="app-card p-6">
            <h2 className="font-clash-display text-xl font-semibold text-[#092A31]">
              Interview panel
            </h2>

            <div className="mt-5 flex flex-col gap-4">
              {[
                { initials: "E", name: "Emem", role: "Engineering Lead · Host" },
                { initials: "ZA", name: "Zainab Akinfenwa", role: "HR Manager · Interviewer" },
              ].map((member) => (
                <div key={member.name} className="flex items-center gap-3">
                  <span
                    aria-hidden
                    className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#E8EFF1] text-xs font-semibold text-[#156374]"
                  >
                    {member.initials}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-[#092A31]">{member.name}</p>
                    <p className="truncate text-sm text-[#64748B]">{member.role}</p>
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#64748B]">
              Calendar invitations delivered to both panel members.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
