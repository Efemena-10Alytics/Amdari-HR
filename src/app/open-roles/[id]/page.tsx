"use client";

import { use } from "react";
import { JobLoader } from "@/components/loaders";
import { RoleOverview } from "@/components/open-roles/role-overview";
import { toRole } from "@/features/jobs/adapters";

type PageProps = { params: Promise<{ id: string }> };

/** Role overview, loaded from the API by slug. */
export default function Page({ params }: PageProps) {
  const { id } = use(params);

  return (
    <JobLoader id={id}>
      {(job) => <RoleOverview role={toRole(job)} job={job} />}
    </JobLoader>
  );
}
