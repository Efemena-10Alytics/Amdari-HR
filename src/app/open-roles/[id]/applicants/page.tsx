"use client";

import { use } from "react";
import { JobLoader } from "@/components/loaders";
import { RoleApplicants } from "@/components/open-roles/role-applicants";
import { toRole } from "@/features/jobs/adapters";

type PageProps = { params: Promise<{ id: string }> };

/** Applicants for one role. */
export default function Page({ params }: PageProps) {
  const { id } = use(params);

  return (
    <JobLoader id={id}>
      {(job) => <RoleApplicants role={toRole(job)} />}
    </JobLoader>
  );
}
