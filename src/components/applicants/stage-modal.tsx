"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { STAGE_NOTE, STAGE_OPTIONS, type Applicant, type Stage } from "./data";
import { Banner, Dialog, Field, SelectInput, StagePill, TextArea } from "./ui";

export function StageModal({
  applicant,
  open,
  onClose,
}: {
  applicant: Applicant;
  open: boolean;
  onClose: () => void;
}) {
  const nextStage = STAGE_OPTIONS[Math.min(STAGE_OPTIONS.indexOf(applicant.stage) + 1, 3)];
  const [stage, setStage] = useState<Stage>(nextStage);
  const [note, setNote] = useState(STAGE_NOTE);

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

      <div className="mt-5">
        <Banner tone="green" title={`Moved to ${stage}`}>
          Saved by {applicant.managedBy} · 19 Oct 2026, 09:30 WAT. Activity log updated; no
          candidate email sent.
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
          onClick={onClose}
          className="inline-flex h-12 items-center rounded-xl bg-[#156374] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#0f4d5a]"
        >
          Back to profile
        </button>
      </div>
    </Dialog>
  );
}
