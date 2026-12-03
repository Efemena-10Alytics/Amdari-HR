"use client";

import { useCallback } from "react";
import Link from "next/link";
import type { ReactNode } from "react";
import { useAuth } from "@/features/auth/auth-context";
import { getApplication, getJob } from "@/features/jobs/hr-jobs-api";
import { getInterview } from "@/features/interviews/interviews-api";
import type { Interview } from "@/features/interviews/types";
import type { HrApplication, HrJob } from "@/features/jobs/types";
import { useApiResource } from "@/features/use-api-resource";

function Shell({ children }: { children: ReactNode }) {
  return <div className="min-w-0 px-4 py-8 lg:px-8">{children}</div>;
}

function Pending({ what }: { what: string }) {
  return (
    <Shell>
      <p className="text-sm text-[#64748B]">Loading {what}…</p>
    </Shell>
  );
}

function Failed({ message }: { message: string }) {
  return (
    <Shell>
      <p role="alert" className="text-sm font-medium text-[#C0392B]">
        {message}
      </p>
    </Shell>
  );
}

function SignedOut() {
  return (
    <Shell>
      <p className="text-sm text-[#64748B]">
        Sign in as HR personnel to view this.{" "}
        <Link href="/auth/sign-in" className="font-semibold text-[#156374]">
          Sign in
        </Link>
        .
      </p>
    </Shell>
  );
}

/** Fetches one role by slug and hands it to the screen. */
export function JobLoader({
  id,
  children,
}: {
  id: string;
  children: (job: HrJob, reload: () => void) => ReactNode;
}) {
  const { token } = useAuth();

  const load = useCallback(() => {
    if (!token) return Promise.reject(new Error("Not signed in"));
    return getJob(token, id);
  }, [token, id]);

  const { status, data, error, reload } = useApiResource(
    token ? load : null,
    "We could not load this role.",
  );

  if (status === "idle") return <SignedOut />;
  if (status === "error") return <Failed message={error} />;
  if (!data) return <Pending what="role" />;

  return <>{children(data, reload)}</>;
}

/** Fetches one application by id and hands it to the screen. */
export function ApplicationLoader({
  id,
  children,
}: {
  id: string;
  children: (application: HrApplication, reload: () => void) => ReactNode;
}) {
  const { token } = useAuth();

  const load = useCallback(() => {
    if (!token) return Promise.reject(new Error("Not signed in"));
    return getApplication(token, id);
  }, [token, id]);

  const { status, data, error, reload } = useApiResource(
    token ? load : null,
    "We could not load this applicant.",
  );

  if (status === "idle") return <SignedOut />;
  if (status === "error") return <Failed message={error} />;
  if (!data) return <Pending what="applicant" />;

  return <>{children(data, reload)}</>;
}

/** Fetches one interview by id and hands it to the screen. */
export function InterviewLoader({
  id,
  children,
}: {
  id: string;
  children: (interview: Interview, reload: () => void) => ReactNode;
}) {
  const { token } = useAuth();

  const load = useCallback(() => {
    if (!token) return Promise.reject(new Error("Not signed in"));
    return getInterview(token, id);
  }, [token, id]);

  const { status, data, error, reload } = useApiResource(
    token ? load : null,
    "We could not load this interview.",
  );

  if (status === "idle") return <SignedOut />;
  if (status === "error") return <Failed message={error} />;
  if (!data) return <Pending what="interview" />;

  return <>{children(data, reload)}</>;
}
