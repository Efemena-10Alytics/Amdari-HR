import Link from "next/link";
import { Briefcase, Building2, CalendarDays, Info, MapPin } from "lucide-react";
import type { HrJob } from "@/features/jobs/types";
import { PIPELINE_STAGES, type Role } from "./data";
import { RoleHeader } from "./role-header";

function DetailRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <span className="mt-0.5 shrink-0 text-[#64748B]" aria-hidden>
        {icon}
      </span>
      <div className="min-w-0">
        <p className="text-sm text-[#64748B]">{label}</p>
        <p className="mt-0.5 text-sm font-semibold text-[#092A31]">{value}</p>
      </div>
    </div>
  );
}

export function RoleOverview({ role, job }: { role: Role; job: HrJob }) {
  return (
    <div className="min-w-0 px-4 py-8 lg:px-8">
      <RoleHeader role={role} tab="overview" />

      <div className="mt-6 grid grid-cols-1 items-start gap-5 xl:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        <div className="flex min-w-0 flex-col gap-5">
          {/* Pipeline */}
          <section className="app-card p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="font-clash-display text-xl font-semibold text-[#092A31]">
                  Applicant pipeline
                </h2>
                <p className="mt-2 text-sm text-[#64748B]">
                  {role.applicants} applicants across all stages
                </p>
              </div>
              <Link
                href={`/open-roles/${role.id}/applicants`}
                className="text-sm font-semibold text-[#156374] hover:underline"
              >
                View applicants →
              </Link>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-5">
              {PIPELINE_STAGES.map((stage, index) => (
                <div key={stage.stage}>
                  <span
                    aria-hidden
                    className={`block h-1 rounded-full ${
                      index === 0 ? "bg-[#156374]" : "bg-[#E2E8F0]"
                    }`}
                  />
                  <p className="mt-3 font-clash-display text-3xl font-semibold text-[#092A31]">
                    {stage.count}
                  </p>
                  <p className="mt-1 text-sm text-[#64748B]">{stage.stage}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Description */}
          <section className="app-card p-6">
            <h2 className="font-clash-display text-xl font-semibold text-[#092A31]">
              About this role
            </h2>
            {job.about_role ? (
              // Authored by HR in the editor, so it is stored and shown as HTML.
              <div
                className="rich-text mt-4 text-sm leading-relaxed text-[#475569]"
                dangerouslySetInnerHTML={{ __html: job.about_role }}
              />
            ) : (
              <p className="mt-4 text-sm leading-relaxed text-[#94A3B8]">
                No description yet.{" "}
                <Link
                  href={`/open-roles/${role.id}/edit`}
                  className="font-semibold text-[#156374] hover:underline"
                >
                  Add one
                </Link>
                {" "}so candidates know what the role involves.
              </p>
            )}
          </section>
        </div>

        <div className="flex min-w-0 flex-col gap-5">
          {/* Role details */}
          <section className="app-card p-6">
            <h2 className="font-clash-display text-xl font-semibold text-[#092A31]">
              Role details
            </h2>

            <div className="mt-5 flex flex-col gap-4">
              <DetailRow
                icon={<Building2 className="size-4" />}
                label="Department"
                value={role.department}
              />
              <DetailRow
                icon={<Briefcase className="size-4" />}
                label="Employment type"
                value={role.employmentType}
              />
              <DetailRow
                icon={<MapPin className="size-4" />}
                label="Workplace"
                value={role.workplace}
              />
              <DetailRow
                icon={<CalendarDays className="size-4" />}
                label="Application deadline"
                value={role.deadline}
              />
            </div>

            <hr className="my-5 border-[#EEF2F6]" />

            <p className="text-sm text-[#64748B]">Hiring lead</p>
            <div className="mt-3 flex items-center gap-3">
              <span
                aria-hidden
                className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#E8EFF1] text-xs font-semibold text-[#156374]"
              >
                {role.hiringLeadInitials}
              </span>
              <div className="min-w-0">
                <p className="truncate font-semibold text-[#092A31]">{role.hiringLead}</p>
                <p className="truncate text-sm text-[#64748B]">{role.department}</p>
              </div>
            </div>
          </section>

          {/* Requirements */}
          <section className="app-card p-6">
            <h2 className="font-clash-display text-xl font-semibold text-[#092A31]">
              Application requirements
            </h2>
            <ul className="mt-4 flex flex-col gap-2">
              {[
                ["Personal details", true],
                ["CV / resume", job.application_settings.require_cv],
                ["Portfolio link", job.application_settings.require_portfolio_link],
                ["Cover letter", job.application_settings.ask_cover_letter],
              ].map(([label, required]) => (
                <li
                  key={String(label)}
                  className="flex items-center justify-between gap-3 text-sm text-[#475569]"
                >
                  {label}
                  <span
                    className={`inline-flex h-6 items-center rounded-full px-2.5 text-xs font-medium ${
                      required
                        ? "bg-[#DCF5E4] text-[#1F7A4A]"
                        : "bg-[#F1F5F6] text-[#64748B]"
                    }`}
                  >
                    {required ? "Required" : "Not asked"}
                  </span>
                </li>
              ))}
            </ul>

            <hr className="my-5 border-[#EEF2F6]" />

            <p className="flex items-start gap-3 text-sm text-[#475569]">
              <CalendarDays className="mt-0.5 size-4 shrink-0 text-[#64748B]" aria-hidden />
              Applications accepted until {role.deadline}.
            </p>
          </section>

          <div className="flex items-start gap-3 rounded-2xl bg-[#EEF3F4] p-5">
            <Info className="mt-0.5 size-4 shrink-0 text-[#156374]" aria-hidden />
            <div className="min-w-0">
              <p className="text-sm font-semibold text-[#092A31]">
                {job.status === "open" ? "Your role is open" : `This role is ${job.status}`}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-[#475569]">
                {job.status === "open"
                  ? "New applications will appear in the role's applicant pipeline."
                  : "It is not visible on the careers page and cannot receive applications."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
