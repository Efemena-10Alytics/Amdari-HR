"use client";

import { useEffect, useState, type ReactNode } from "react";
import {
  Archive,
  Ban,
  Copy,
  Folder,
  History,
  Info,
  Link2,
  Share2,
  TriangleAlert,
  Users,
  X,
} from "lucide-react";
import type { Role } from "./data";
import { cn } from "@/lib/utils";

export type RoleAction = "close" | "archive" | "share" | "duplicate";

/** Scrim + panel shared by all four role dialogs. */
function Dialog({
  open,
  onClose,
  label,
  children,
}: {
  open: boolean;
  onClose: () => void;
  label: string;
  children: ReactNode;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={label}
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[#092A31]/45 p-4 py-10"
    >
      <button
        type="button"
        aria-label={`Close ${label}`}
        onClick={onClose}
        className="absolute inset-0 cursor-default"
      />
      <div className="relative w-full max-w-140 rounded-2xl bg-white p-8 shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-7 right-7 text-[#64748B] transition-opacity hover:opacity-70"
        >
          <X className="size-5" aria-hidden />
        </button>
        {children}
      </div>
    </div>
  );
}

function IconTile({ tone, children }: { tone: "rose" | "tint"; children: ReactNode }) {
  return (
    <span
      aria-hidden
      className={cn(
        "flex size-12 items-center justify-center rounded-xl",
        tone === "rose" ? "bg-[#FDECEC] text-[#C0392B]" : "bg-[#E8EFF1] text-[#156374]",
      )}
    >
      {children}
    </span>
  );
}

/** The role summary block every dialog repeats. */
function RoleSummary({ role }: { role: Role }) {
  return (
    <div className="mt-5 rounded-xl border border-[#EEF2F6] bg-[#FBFCFD] p-4">
      <p className="font-semibold text-[#092A31]">{role.title}</p>
      <p className="mt-1 text-sm text-[#64748B]">
        {role.department} · {role.employmentType} &nbsp;•&nbsp; {role.workplace}
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <span className="inline-flex h-7 items-center rounded-full bg-[#DCF5E4] px-3 text-xs font-medium text-[#1F7A4A]">
          {role.status}
        </span>
        <span className="text-sm text-[#475569]">
          {role.applicants} applicants ·{" "}
          {role.newApplicants > 0 ? `+${role.newApplicants} new` : "No new"}
        </span>
      </div>
    </div>
  );
}

function Bullet({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <li className="flex items-start gap-3">
      <span className="mt-0.5 shrink-0 text-[#156374]" aria-hidden>
        {icon}
      </span>
      <span className="text-sm leading-relaxed text-[#092A31]">{children}</span>
    </li>
  );
}

function Notice({
  tone,
  title,
  children,
}: {
  tone: "amber" | "tint";
  title: string;
  children: ReactNode;
}) {
  const Icon = tone === "amber" ? TriangleAlert : Info;
  return (
    <div
      className={cn(
        "mt-6 flex items-start gap-3 rounded-xl p-4",
        tone === "amber" ? "bg-[#FFF8E6]" : "bg-[#EEF3F4]",
      )}
    >
      <Icon
        className={cn("mt-0.5 size-4 shrink-0", tone === "amber" ? "text-[#B07D18]" : "text-[#156374]")}
        aria-hidden
      />
      <div className="min-w-0">
        <p className="text-sm font-semibold text-[#092A31]">{title}</p>
        <p className="mt-0.5 text-sm leading-relaxed text-[#475569]">{children}</p>
      </div>
    </div>
  );
}

function Footer({
  onClose,
  confirmLabel,
  tone = "teal",
}: {
  onClose: () => void;
  confirmLabel: string;
  tone?: "teal" | "danger";
}) {
  return (
    <>
      <hr className="my-6 border-[#EEF2F6]" />
      <div className="flex items-center justify-end gap-3">
        <button
          type="button"
          onClick={onClose}
          className="h-11 rounded-lg border border-[#E2E8F0] bg-white px-5 text-sm font-medium text-[#092A31] transition-colors hover:bg-[#F1F5F6]"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={onClose}
          className={cn(
            "h-11 rounded-lg px-5 text-sm font-semibold text-white transition-colors",
            tone === "danger"
              ? "bg-[#C0392B] hover:bg-[#a53224]"
              : "bg-[#156374] hover:bg-[#0f4d5a]",
          )}
        >
          {confirmLabel}
        </button>
      </div>
    </>
  );
}

export function RoleActionDialog({
  action,
  role,
  onClose,
}: {
  action: RoleAction | null;
  role: Role | null;
  onClose: () => void;
}) {
  const [copyTitle, setCopyTitle] = useState("");

  // Reset the duplicate field each time a different role is opened.
  const seededTitle = role ? `${role.title} (Copy)` : "";
  const titleValue = copyTitle || seededTitle;

  if (!action || !role) return null;

  if (action === "archive") {
    return (
      <Dialog open onClose={onClose} label="Archive this role">
        <IconTile tone="rose">
          <Archive className="size-5" />
        </IconTile>
        <h2 className="mt-5 font-clash-display text-2xl font-semibold text-[#092A31]">
          Archive this role?
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#475569]">
          Remove {role.title} from active hiring management without deleting its history.
        </p>

        <RoleSummary role={role} />

        <ul className="mt-6 flex flex-col gap-4">
          <Bullet icon={<Archive className="size-4" />}>
            The role will move to Archived and leave the active hiring workspace.
          </Bullet>
          <Bullet icon={<History className="size-4" />}>
            All {role.applicants} applicants, pipeline stages and hiring history will be retained
            for reference.
          </Bullet>
        </ul>

        <Notice tone="amber" title="This is an open role">
          Archiving will also stop new applications. If you&apos;re still reviewing candidates,
          close the role instead to keep it in active management.
        </Notice>

        <p className="mt-6 text-sm leading-relaxed text-[#64748B]">
          The role remains open until you confirm. No applicant records will be deleted.
        </p>

        <Footer onClose={onClose} confirmLabel="Archive role" tone="danger" />
      </Dialog>
    );
  }

  if (action === "close") {
    return (
      <Dialog open onClose={onClose} label="Close this role">
        <IconTile tone="rose">
          <Ban className="size-5" />
        </IconTile>
        <h2 className="mt-5 font-clash-display text-2xl font-semibold text-[#092A31]">
          Close this role?
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#475569]">
          Stop accepting new applications for {role.title}.
        </p>

        <RoleSummary role={role} />

        <ul className="mt-6 flex flex-col gap-4">
          <Bullet icon={<Ban className="size-4" />}>
            New applications will no longer be accepted.
          </Bullet>
          <Bullet icon={<Users className="size-4" />}>
            All {role.applicants} existing applicants and their pipeline stages will be preserved
            for continued review.
          </Bullet>
          <Bullet icon={<Folder className="size-4" />}>
            The role will move from Open roles to Closed.
          </Bullet>
        </ul>

        <Notice tone="amber" title="This role is still open">
          Nothing changes until you confirm. Cancel to continue accepting applications until{" "}
          {role.deadline}.
        </Notice>

        <Footer onClose={onClose} confirmLabel="Close role" tone="danger" />
      </Dialog>
    );
  }

  if (action === "share") {
    return (
      <Dialog open onClose={onClose} label="Share role">
        <IconTile tone="tint">
          <Share2 className="size-5" />
        </IconTile>
        <h2 className="mt-5 font-clash-display text-2xl font-semibold text-[#092A31]">
          Share role
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#475569]">
          Help the right people discover this opportunity with a careers-link preview.
        </p>

        <RoleSummary role={role} />

        <p className="mt-6 text-sm font-semibold text-[#092A31]">Careers link</p>
        <div className="mt-2 flex items-center gap-3 rounded-xl border border-[#EEF2F6] bg-[#FBFCFD] px-4 py-3.5">
          <Link2 className="size-4 shrink-0 text-[#156374]" aria-hidden />
          <span className="truncate text-sm text-[#092A31]">
            careers.example/roles/{role.id}
          </span>
        </div>

        <Notice tone="tint" title="Preview only">
          This is an illustrative link, not a live job posting. Use your published careers link
          when sharing this role with candidates.
        </Notice>

        <p className="mt-6 text-sm leading-relaxed text-[#64748B]">
          Application deadline: {role.deadline}. Candidates would apply through the careers page.
        </p>

        <Footer onClose={onClose} confirmLabel="Copy preview link" />
      </Dialog>
    );
  }

  return (
    <Dialog open onClose={onClose} label="Duplicate role">
      <IconTile tone="tint">
        <Copy className="size-5" />
      </IconTile>
      <h2 className="mt-5 font-clash-display text-2xl font-semibold text-[#092A31]">
        Duplicate role
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-[#475569]">
        Start a new opening using this role&apos;s details. Your original role will stay
        unchanged.
      </p>

      <RoleSummary role={role} />

      <label htmlFor="copy-title" className="mt-6 mb-2 block text-sm font-semibold text-[#092A31]">
        New role title *
      </label>
      <input
        id="copy-title"
        value={titleValue}
        onChange={(event) => setCopyTitle(event.target.value)}
        className="h-12 w-full rounded-xl border border-[#E6EDEF] bg-white px-4 text-sm text-[#092A31] outline-none focus:border-[#156374]"
      />

      <Notice tone="tint" title="The copy will be saved as a draft">
        Role details, description, application requirements and hiring lead will be copied.
        Applicants and hiring history won&apos;t be copied.
      </Notice>

      <p className="mt-6 text-sm leading-relaxed text-[#64748B]">
        Review the details and application deadline before publishing the new role.
      </p>

      <Footer onClose={onClose} confirmLabel="Create draft copy" />
    </Dialog>
  );
}
