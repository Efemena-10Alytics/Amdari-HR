"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { errorMessage } from "@/lib/api";
import { useAuth } from "@/features/auth/auth-context";
import { moveApplicationStage } from "@/features/jobs/hr-jobs-api";
import type { ApplicationStage } from "@/features/jobs/types";
import { STAGE_NOTE, STAGE_OPTIONS, type Applicant, type Stage } from "./data";
import { Banner, Dialog, Field, SelectInput, StagePill, TextArea } from "./ui";
import { useToast } from "@/components/ui/toast";

/** The API stores snake_case stages; the UI shows their labels. */
const STAGE_VALUE: Record<Stage, ApplicationStage> = {
  New: "new",
  Screening: "screening",
  Interview: "interview",
  "Offer sent": "offer_sent",
  Hired: "hired",
  "Not proceeding": "not_proceeding",
};

export function StageModal({
  applicant,
  applicationId,
  open,
  onClose,
  onSaved,
}: {
  applicant: Applicant;
  applicationId: number;
  open: boolean;
  onClose: () => void;
  onSaved: () => void;
}) {
  const { token } = useAuth();
  const toast = useToast();
  const nextStage = STAGE_OPTIONS[Math.min(STAGE_OPTIONS.indexOf(applicant.stage) + 1, 3)];
  const [stage, setStage] = useState<Stage>(nextStage);
  const [note, setNote] = useState(STAGE_NOTE);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");

  const save = async () => {
    if (!token) {
      const message = "Your session has expired. Sign in again to save.";
      setSaveError(message);
      toast.error("Not signed in", message);
      return;
    }

    setSaving(true);
    setSaveError("");

    try {
      await moveApplicationStage(token, applicationId, STAGE_VALUE[stage], note.trim() || undefined);
      onSaved();
      toast.success("Stage updated", `${applicant.name} moved to ${stage}.`);
      onClose();
    } catch (error) {
      const message = errorMessage(error, "We could not update the stage.");
      setSaveError(message);
      toast.error("Could not update stage", message);
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} label="Stage updated">
      <h2 className="font-clash-display text-3xl font-semibold text-[#092A31]">Stage updated</h2>
      <p className="mt-1 text-sm text-[#64748B]">
        {applicant.name} · {applicant.appliedFor}
      </p>

      <div className="mt-5 flex items-center gap-3">
        <StagePill stage={applicant.stage} />
        <ArrowRight className="size-4 text-[#092A31]" aria-hidden />
        <StagePill stage={stage} />
      </div>

      <div className="mt-5">
        <Field id="saved-stage" label="Saved stage">
          <SelectInput
            id="saved-stage"
            options={STAGE_OPTIONS}
            value={stage}
            onChange={(value) => setStage(value as Stage)}
          />
        </Field>
        <p className="mt-2 text-sm text-[#64748B]">
          Available stages: {STAGE_OPTIONS.join(" · ")}
        </p>
      </div>

      <div className="mt-5">
        <Field id="stage-note" label="Internal note · optional">
          <TextArea id="stage-note" rows={4} value={note} onChange={setNote} />
        </Field>
      </div>

      {saveError && (
        <p role="alert" className="mt-4 text-sm font-medium text-[#C0392B]">
          {saveError}
        </p>
      )}

      <div className="mt-5">
        <Banner tone="green" title={`Moving to ${stage}`}>
          The activity log records the change. No candidate email is sent.
        </Banner>
      </div>

      <hr className="mt-6 border-[#EEF2F6]" />

      <div className="flex flex-wrap items-center justify-between gap-3 pt-5">
        <button
          type="button"
          onClick={onClose}
          className="text-sm font-semibold text-[#092A31] transition-opacity hover:opacity-70"
        >
          Close
        </button>
        <button
          type="button"
          disabled={saving}
          onClick={() => void save()}
          className="inline-flex h-12 items-center rounded-xl bg-[#156374] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#0f4d5a] disabled:opacity-60"
        >
          {saving ? "Saving…" : "Save stage"}
        </button>
      </div>
    </Dialog>
  );
}
