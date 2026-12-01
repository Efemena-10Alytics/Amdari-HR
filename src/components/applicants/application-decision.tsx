"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, X } from "lucide-react";
import { errorMessage, fieldErrors } from "@/lib/api";
import { useAuth } from "@/features/auth/auth-context";
import { rejectApplication } from "@/features/jobs/hr-jobs-api";
import type { HrApplication } from "@/features/jobs/types";
import { DECISION, type Applicant } from "./data";
import { Banner, CheckRow, ContextCard, Field, TextArea, TextInput } from "./ui";
import { useToast } from "@/components/ui/toast";

export function ApplicationDecision({
  applicant,
  application,
  onDecided,
}: {
  applicant: Applicant;
  application: HrApplication;
  onDecided: () => void;
}) {
  const router = useRouter();
  const { token } = useAuth();
  const toast = useToast();
  const decided = application.stage === "not_proceeding";

  const [reason, setReason] = useState(application.rejection_reason ?? DECISION.reason);
  const [note, setNote] = useState(application.internal_note ?? "");
  const [notify, setNotify] = useState(application.candidate_notified || !decided);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");
  const firstName = applicant.name.split(" ")[0];

  const send = async () => {
    if (!token) {
      const message = "Your session has expired. Sign in again to save.";
      setSaveError(message);
      toast.error("Not signed in", message);
      return;
    }

    setSaving(true);
    setSaveError("");

    try {
      await rejectApplication(token, application.id, {
        rejection_reason: reason.trim(),
        internal_note: note.trim() || undefined,
        notify_candidate: notify,
      });
      onDecided();
      toast.success(
        "Decision saved",
        notify
          ? `${applicant.name} was marked Not proceeding and notified.`
          : `${applicant.name} was marked Not proceeding.`,
      );
      router.push("/applicants");
    } catch (error) {
      const byField = fieldErrors(error);
      const message =
        Object.keys(byField).length > 0
          ? Object.entries(byField).map(([f, m]) => `${f}: ${m}`).join(" · ")
          : errorMessage(error, "We could not save this decision.");
      setSaveError(message);
      toast.error("Could not save decision", message);
      setSaving(false);
    }
  };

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

          {notify && (
            <p className="mt-3 text-sm text-[#64748B]">
              A notification will be sent to {application.email} using the application update
              template.
            </p>
          )}

          {saveError && (
            <p role="alert" className="mt-4 text-sm font-medium text-[#C0392B]">
              {saveError}
            </p>
          )}

          {decided && (
            <div className="mt-5">
              <Banner tone="rose" title="Applicant marked Not proceeding">
                {application.decided_at
                  ? `Decision confirmed on ${new Date(application.decided_at).toLocaleString("en-GB")}.`
                  : "Decision recorded."}
                {application.candidate_notified ? " Candidate notified." : ""}
              </Banner>
            </div>
          )}

          <hr className="mt-6 border-[#EEF2F6]" />

          <div className="flex flex-wrap items-center justify-between gap-3 pt-5">
            <Link
              href="/applicants"
              className="text-sm font-semibold text-[#092A31] transition-opacity hover:opacity-70"
            >
              Close
            </Link>
            <button
              type="button"
              disabled={saving || !reason.trim()}
              onClick={() => void send()}
              className="inline-flex h-12 items-center rounded-xl bg-[#156374] px-8 text-sm font-semibold text-white transition-colors hover:bg-[#0f4d5a] disabled:opacity-60"
            >
              {saving ? "Saving…" : decided ? "Update decision" : "Send"}
            </button>
          </div>
        </section>

        <ContextCard
          applicant={applicant}
          stageLine={`Current stage: ${application.stage_label}`}
        />
      </div>
    </div>
  );
}
