"use client";

import { useCallback } from "react";
import Link from "next/link";
import { ChevronDown, Plus } from "lucide-react";
import { useAuth } from "@/features/auth/auth-context";
import { getOverview } from "@/features/overview/overview-api";
import { useApiResource } from "@/features/use-api-resource";
import {
  ApplicationOverview,
  HiringPipeline,
  OpenRolesTable,
  RecentApplicants,
  StatCards,
  UpcomingInterviews,
} from "./panels";

function greeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

function Skeleton() {
  return (
    <div className="mt-6 flex flex-col gap-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {[0, 1, 2, 3].map((key) => (
          <div key={key} className="h-36 animate-pulse rounded-2xl bg-[#EEF2F6]" />
        ))}
      </div>
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <div className="h-80 animate-pulse rounded-2xl bg-[#EEF2F6]" />
        <div className="h-80 animate-pulse rounded-2xl bg-[#EEF2F6]" />
      </div>
    </div>
  );
}

export function DashboardOverview() {
  const { token, user } = useAuth();

  const load = useCallback(() => {
    if (!token) return Promise.reject(new Error("Not signed in"));
    return getOverview(token);
  }, [token]);

  const { status, data, error } = useApiResource(
    token ? load : null,
    "We could not load your hiring overview.",
  );

  const firstName = user?.fullName?.trim().split(/\s+/)[0];
  const now = new Date();
  const month = now.toLocaleDateString("en-GB", { month: "long" });
  // Shown on the range button; the figures below are not filtered by it.
  const lastDay = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
  const monthRange = `1–${lastDay} ${now.toLocaleDateString("en-GB", { month: "short" })}, ${now.getFullYear()}`;

  return (
    <div className="min-w-0 px-4 py-8 lg:px-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <h1 className="font-clash-display text-4xl font-semibold text-[#092A31]">
            A great team starts here.
          </h1>
          <p className="mt-2 text-base text-[#64748B]">
            {greeting()}
            {firstName ? `, ${firstName}` : ""}. Here&apos;s your hiring overview for {month}.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            title="Date range filtering is not wired up yet"
            className="inline-flex h-12 items-center gap-2 rounded-xl border border-[#E6EDEF] bg-white px-4 text-sm text-[#092A31]"
          >
            {monthRange}
            <ChevronDown className="size-4 text-[#64748B]" aria-hidden />
          </button>
          <Link
            href="/jobs/create"
            className="inline-flex h-12 items-center gap-2 rounded-xl bg-[#156374] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#0f4d5a]"
          >
            <Plus className="size-4" aria-hidden />
            Create a job
          </Link>
        </div>
      </div>

      {status === "idle" && (
        <p className="mt-6 text-sm text-[#64748B]">
          Sign in as HR personnel to see your overview.{" "}
          <Link href="/auth/sign-in" className="font-semibold text-[#156374]">
            Sign in
          </Link>
          .
        </p>
      )}

      {status === "error" && (
        <p role="alert" className="mt-6 text-sm font-medium text-[#C0392B]">
          {error}
        </p>
      )}

      {status === "loading" && !data && <Skeleton />}

      {data && (
        <>
          <div className="mt-6">
            <StatCards overview={data} />
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
            <ApplicationOverview overview={data} />
            <HiringPipeline overview={data} />
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
            <div className="flex min-w-0 flex-col gap-5">
              <OpenRolesTable overview={data} />
              <RecentApplicants overview={data} />
            </div>
            <UpcomingInterviews overview={data} />
          </div>
        </>
      )}
    </div>
  );
}
