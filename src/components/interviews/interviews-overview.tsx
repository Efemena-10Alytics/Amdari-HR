"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ChevronDown, ChevronLeft, ChevronRight, Info, Plus, Video } from "lucide-react";
import { MetricCard } from "@/components/metric-card";
import { cn } from "@/lib/utils";
import {
  DATE_RANGES,
  INTERVIEWER_FILTERS,
  INTERVIEWS,
  INTERVIEW_STATS,
  INTERVIEW_TABS,
  STATUS_FILTERS,
  WEEK_DAYS,
  groupByDay,
  type InterviewStatus,
} from "./data";

const STATUS_STYLE: Record<InterviewStatus, string> = {
  Confirmed: "bg-[#DCF5E4] text-[#1F7A4A]",
  "Awaiting reply": "bg-[#FFF2CC] text-[#8A6D1B]",
  Cancelled: "bg-[#FDECEC] text-[#AA3030]",
};

function Select({
  id,
  options,
  value,
  onChange,
}: {
  id: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="relative">
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-12 w-full appearance-none rounded-xl border border-[#E6EDEF] bg-white pr-10 pl-4 text-sm text-[#092A31] outline-none focus:border-[#156374]"
      >
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
      <ChevronDown
        className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-[#092A31]"
        aria-hidden
      />
    </div>
  );
}

export function InterviewsOverview() {
  const [tab, setTab] = useState<string>(INTERVIEW_TABS[0]);
  const [range, setRange] = useState(DATE_RANGES[0]);
  const [interviewer, setInterviewer] = useState(INTERVIEWER_FILTERS[0]);
  const [status, setStatus] = useState(STATUS_FILTERS[0]);

  const groups = useMemo(() => {
    const filtered = INTERVIEWS.filter((interview) => {
      const matchesStatus = status === STATUS_FILTERS[0] || interview.status === status;
      const matchesInterviewer =
        interviewer === INTERVIEWER_FILTERS[0] ||
        interview.panelSummary.toLowerCase().includes(interviewer.split(" ")[0].toLowerCase());
      return matchesStatus && matchesInterviewer;
    });
    return groupByDay(filtered);
  }, [interviewer, status]);

  return (
    <div className="min-w-0 px-4 py-8 lg:px-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <h1 className="font-clash-display text-4xl font-semibold text-[#092A31]">Interviews</h1>
          <p className="mt-2 text-base text-[#64748B]">
            Make every conversation count. Your schedule, panel and feedback in one place.
          </p>
        </div>
        <Link
          href="/interviews/schedule"
          className="inline-flex h-12 items-center gap-2 rounded-xl bg-[#156374] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#0f4d5a]"
        >
          <Plus className="size-4" aria-hidden />
          Schedule interview
        </Link>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {INTERVIEW_STATS.map((stat) => (
          <MetricCard key={stat.label} {...stat} chipTone="tint" />
        ))}
      </div>

      <div className="mt-5 grid grid-cols-1 items-start gap-5 xl:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
        {/* Schedule */}
        <section className="app-card min-w-0 p-6">
          <h2 className="font-clash-display text-2xl font-semibold text-[#092A31]">
            Upcoming interviews
          </h2>
          <p className="mt-1 text-sm text-[#64748B]">West Africa Time · WAT (UTC+1)</p>

          <div className="mt-5 flex gap-6 border-b border-[#EEF2F6]">
            {INTERVIEW_TABS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setTab(item)}
                aria-current={tab === item ? "true" : undefined}
                className={cn(
                  "-mb-px border-b-2 pb-3 text-sm transition-colors",
                  tab === item
                    ? "border-[#156374] font-semibold text-[#092A31]"
                    : "border-transparent text-[#64748B] hover:text-[#092A31]",
                )}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <Select id="range" options={DATE_RANGES} value={range} onChange={setRange} />
            <Select
              id="interviewer"
              options={INTERVIEWER_FILTERS}
              value={interviewer}
              onChange={setInterviewer}
            />
            <Select id="status" options={STATUS_FILTERS} value={status} onChange={setStatus} />
          </div>

          {groups.length === 0 ? (
            <p className="mt-8 text-sm text-[#64748B]">
              No interviews match these filters right now.
            </p>
          ) : (
            groups.map((group, groupIndex) => (
              <div key={group.day} className={groupIndex === 0 ? "mt-7" : "mt-8"}>
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-clash-display text-xl font-semibold text-[#092A31]">
                    {group.day}
                  </h3>
                  {groupIndex === 0 && (
                    <span className="flex items-center gap-2 text-sm text-[#64748B]">
                      <ChevronLeft className="size-4" aria-hidden />
                      Today
                      <ChevronRight className="size-4" aria-hidden />
                    </span>
                  )}
                </div>

                <div className="mt-4 flex flex-col gap-4">
                  {group.items.map((interview) => (
                    <article
                      key={interview.id}
                      className="rounded-xl border border-[#EEF2F6] bg-[#FBFCFD] p-4"
                    >
                      <div className="flex flex-wrap items-start gap-4">
                        <div className="w-28 shrink-0">
                          <p className="text-sm font-semibold text-[#092A31]">{interview.time}</p>
                          <p className="mt-1 flex items-center gap-1.5 text-sm text-[#64748B]">
                            <Video className="size-3.5" aria-hidden />
                            {interview.locationType}
                          </p>
                        </div>

                        <div className="flex min-w-0 flex-1 gap-3">
                          <span
                            aria-hidden
                            className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#E8EFF1] text-xs font-semibold text-[#156374]"
                          >
                            {interview.initials}
                          </span>
                          <div className="min-w-0">
                            <p className="truncate font-semibold text-[#092A31]">
                              {interview.candidate}
                            </p>
                            <p className="truncate text-sm text-[#64748B]">{interview.role}</p>
                            <p className="mt-2 truncate text-sm text-[#475569]">
                              {interview.kind} · {interview.panelSummary}
                            </p>
                            <span
                              className={cn(
                                "mt-2 inline-flex h-7 items-center rounded-full px-3 text-xs font-medium",
                                STATUS_STYLE[interview.status],
                              )}
                            >
                              {interview.status}
                            </span>
                          </div>
                        </div>

                        <Link
                          href={`/interviews/${interview.id}`}
                          className="shrink-0 text-sm font-semibold text-[#156374] hover:underline"
                        >
                          View interview →
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            ))
          )}
        </section>

        {/* Right rail */}
        <div className="flex min-w-0 flex-col gap-5">
          <section className="app-card p-6">
            <h2 className="font-clash-display text-2xl font-semibold text-[#092A31]">
              October 2026
            </h2>

            <div className="mt-4 flex items-center justify-between gap-3">
              <p className="text-sm text-[#64748B]">19–23 October · This week</p>
              <span className="flex items-center gap-3 text-[#64748B]">
                <ChevronLeft className="size-4" aria-hidden />
                <ChevronRight className="size-4" aria-hidden />
              </span>
            </div>

            <div className="mt-4 grid grid-cols-5 gap-2">
              {WEEK_DAYS.map((day) => (
                <div
                  key={day.day}
                  className={cn(
                    "flex flex-col items-center gap-1 rounded-xl border py-2.5 text-sm",
                    day.active
                      ? "border-[#156374] bg-[#156374] font-semibold text-white"
                      : "border-[#EEF2F6] text-[#475569]",
                  )}
                >
                  <span className="text-xs opacity-80">{day.letter}</span>
                  {day.day}
                </div>
              ))}
            </div>

            <p className="mt-4 text-sm text-[#64748B]">8 interviews this week · 3 today</p>
          </section>

          <section className="app-card p-6">
            <h2 className="font-clash-display text-2xl font-semibold text-[#092A31]">
              Feedback to complete
            </h2>

            <div className="mt-5 flex items-center gap-3">
              <span
                aria-hidden
                className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#E8EFF1] text-xs font-semibold text-[#156374]"
              >
                ZB
              </span>
              <div className="min-w-0">
                <p className="truncate font-semibold text-[#092A31]">Zainab Bello</p>
                <p className="truncate text-sm text-[#64748B]">Frontend Developer · Technical</p>
              </div>
            </div>

            <span className="mt-4 inline-flex h-7 items-center rounded-full bg-[#FFF2CC] px-3 text-xs font-medium text-[#8A6D1B]">
              Feedback pending
            </span>

            <Link
              href="/interviews/zainab-bello-technical/scorecard"
              className="mt-4 block text-sm font-semibold text-[#156374] hover:underline"
            >
              Submit scorecard →
            </Link>

            <hr className="my-5 border-[#EEF2F6]" />

            <p className="text-sm leading-relaxed text-[#475569]">
              Fatima Bello · Data Analysis Associate Screening · Deborah · Due today
            </p>
            <p className="mt-4 text-sm text-[#64748B]">2 scorecards awaiting the hiring team</p>
          </section>

          <div className="flex items-start gap-3 rounded-2xl bg-[#EEF3F4] p-5">
            <Info className="mt-0.5 size-4 shrink-0 text-[#156374]" aria-hidden />
            <div className="min-w-0">
              <p className="text-sm font-semibold text-[#092A31]">
                A little preparation goes a long way
              </p>
              <p className="mt-1 text-sm leading-relaxed text-[#475569]">
                Interview details include the candidate context, agenda and evaluation rubric.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
