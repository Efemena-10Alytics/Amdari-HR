"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, ThumbsUp, TriangleAlert, X } from "lucide-react";
import { errorMessage } from "@/lib/api";
import { useAuth } from "@/features/auth/auth-context";
import { STAGE_VALUE } from "@/features/jobs/adapters";
import { moveApplicationStage } from "@/features/jobs/hr-jobs-api";
import type { AtsScore, HrApplication } from "@/features/jobs/types";
import { useToast } from "@/components/ui/toast";
import { ATS_PLACEHOLDER, STAGE_OPTIONS, type Applicant, type Stage } from "./data";

/**
 * Below this, a CV is called out as not worth proceeding with. Only used when
 * the screening provider offers no verdict of its own.
 */
const HIRING_THRESHOLD = 60;

type Tone = {
  /** The arc, the percentage and the warning text. */
  ink: string;
  /** The unfilled part of the ring. */
  track: string;
};

const TONES: Record<"poor" | "fair" | "good", Tone> = {
  poor: { ink: "#C0392B", track: "#FBE3E1" },
  fair: { ink: "#B45309", track: "#FBECD9" },
  good: { ink: "#1F7A4A", track: "#DCF2E5" },
};

function toneFor(score: number): Tone {
  if (score >= 75) return TONES.good;
  if (score >= HIRING_THRESHOLD) return TONES.fair;
  return TONES.poor;
}

/* ------------------------------------------------------------------ dial */

const RADIUS = 62;
const STROKE = 15;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

function ScoreDial({ score, tone }: { score: number; tone: Tone }) {
  const filled = (score / 100) * CIRCUMFERENCE;

  return (
    <svg
      viewBox="0 0 160 160"
      className="size-40"
      role="img"
      aria-label={`ATS score ${score} percent`}
    >
      <circle cx="80" cy="80" r={RADIUS} fill="none" stroke={tone.track} strokeWidth={STROKE} />
      {score > 0 && (
        <circle
          cx="80"
          cy="80"
          r={RADIUS}
          fill="none"
          stroke={tone.ink}
          strokeWidth={STROKE}
          strokeLinecap="round"
          // Drawn from 12 o'clock, clockwise.
          strokeDasharray={`${filled} ${CIRCUMFERENCE - filled}`}
          transform="rotate(-90 80 80)"
        />
      )}
      <text
        x="80"
        y="80"
        textAnchor="middle"
        dominantBaseline="central"
        fontSize="30"
        fontWeight="600"
        fill={tone.ink}
      >
        {score}%
      </text>
    </svg>
  );
}

/* ----------------------------------------------------------------- tiles */

function Tile({
  label,
  value,
  bg,
  icon,
}: {
  label: string;
  value: number;
  bg: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="min-w-0 rounded-xl px-3 py-2.5" style={{ backgroundColor: bg }}>
      <p className="truncate text-xs text-[#475569]">{label}</p>
      <div className="mt-1 flex items-center justify-between gap-2">
        <span className="text-lg font-semibold text-[#092A31]">{value}</span>
        {icon}
      </div>
    </div>
  );
}

function Keywords({
  title,
  words,
  bg,
  ink,
}: {
  title: string;
  words: string[];
  bg: string;
  ink: string;
}) {
  if (words.length === 0) return null;

  return (
    <div className="mt-5">
      <p className="text-sm font-semibold text-[#092A31]">{title}</p>
      <div className="mt-2.5 rounded-xl bg-[#F7FAFB] p-3">
        <div className="flex flex-wrap gap-2">
          {words.map((word) => (
            <span
              key={word}
              className="inline-flex h-7 items-center rounded-full px-3 text-xs font-medium"
              style={{ backgroundColor: bg, color: ink }}
            >
              {word}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- report */

function Report({ ats }: { ats: AtsScore }) {
  const score = Math.max(0, Math.min(100, Math.round(ats.score)));
  const tone = toneFor(score);
  // The provider's own call wins; without one, the threshold decides.
  const recommended = ats.recommended ?? score >= HIRING_THRESHOLD;

  const matched = ats.matched_keywords ?? [];
  const missing = ats.missing_keywords ?? [];
  const counts: [string, number | null | undefined, string, React.ReactNode][] = [
    ["Matched", ats.matched_count ?? matched.length, "#ECFBF1", <Check key="m" className="size-4 text-[#1F7A4A]" aria-hidden />],
    ["Missing", ats.missing_count ?? missing.length, "#FDECEC", <X key="x" className="size-4 text-[#C0392B]" aria-hidden />],
    ["Experience", ats.experience_score, "#EEF4FF", <ThumbsUp key="t" className="size-4 text-[#2563EB]" aria-hidden />],
  ];
  const tiles = counts.filter(([, value]) => typeof value === "number");

  return (
    <>
      <div className="mt-4 flex justify-center">
        <ScoreDial score={score} tone={tone} />
      </div>

      {!recommended && (
        <div className="mt-4 flex items-start gap-2.5 rounded-xl bg-[#FDECEC] px-3.5 py-3">
          <TriangleAlert className="mt-0.5 size-4 shrink-0 text-[#C0392B]" aria-hidden />
          <p className="text-xs leading-relaxed text-[#C0392B]">
            This CV is below the hiring score.{" "}
            {ats.provider
              ? `${ats.provider} does not recommend you proceed with this applicant.`
              : "Screening does not recommend proceeding with this applicant."}
          </p>
        </div>
      )}

      {tiles.length > 0 && (
        <div className="mt-4 grid grid-cols-3 gap-2.5">
          {tiles.map(([label, value, bg, icon]) => (
            <Tile key={label} label={label} value={value as number} bg={bg} icon={icon} />
          ))}
        </div>
      )}

      <Keywords title="Matched keywords" words={matched} bg="#E3F6EA" ink="#1F7A4A" />
      <Keywords title="Missing keywords" words={missing} bg="#FBE3E1" ink="#C0392B" />
    </>
  );
}

/* ------------------------------------------------------------------ card */

export function AtsCard({
  applicant,
  application,
  onChanged,
}: {
  applicant: Applicant;
  application: HrApplication;
  onChanged: () => void;
}) {
  const { token } = useAuth();
  const toast = useToast();
  const [moving, setMoving] = useState(false);

  // Real screening results the moment the API sends them; the Figma's
  // sample figures until then.
  const ats = application.ats ?? ATS_PLACEHOLDER;

  // "Not proceeding" is not in STAGE_OPTIONS, so it lands on -1 and, like
  // "Hired", has nowhere further to go.
  const index = STAGE_OPTIONS.indexOf(applicant.stage);
  const next: Stage | null =
    index >= 0 && index < STAGE_OPTIONS.length - 1 ? STAGE_OPTIONS[index + 1] : null;

  const moveNext = async () => {
    if (!next) return;

    if (!token) {
      toast.error("Not signed in", "Your session has expired. Sign in again to save.");
      return;
    }

    setMoving(true);

    try {
      await moveApplicationStage(token, application.id, STAGE_VALUE[next]);
      toast.success("Stage updated", `${applicant.name} moved to ${next}.`);
      onChanged();
    } catch (error) {
      toast.error(
        "Could not update stage",
        errorMessage(error, "We could not update the stage."),
      );
    } finally {
      setMoving(false);
    }
  };

  return (
    <section className="app-card p-6">
      <h2 className="font-clash-display text-center text-2xl font-semibold text-[#092A31]">
        CV ATS Score
      </h2>

      <Report ats={ats} />

      <Link
        href={`/interviews/schedule?applicant=${application.id}`}
        className="mt-6 flex h-12 items-center justify-center rounded-xl bg-[#156374] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#0f4d5a]"
      >
        Schedule interview
      </Link>

      <button
        type="button"
        onClick={moveNext}
        disabled={!next || moving}
        title={next ? `Move to ${next}` : `${applicant.stage} is the last stage`}
        className="mt-3 h-10 w-full text-sm font-semibold text-[#156374] transition-opacity hover:opacity-80 disabled:cursor-not-allowed disabled:text-[#94A3B8] disabled:opacity-100"
      >
        {moving ? "Moving…" : next ? "Move to next stage" : "No further stage"}
      </button>
    </section>
  );
}
