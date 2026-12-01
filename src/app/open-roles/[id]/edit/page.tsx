"use client";

import { use } from "react";
import { JobLoader } from "@/components/loaders";
import { EditRole } from "@/components/open-roles/edit-role";
import { toRole } from "@/features/jobs/adapters";

type PageProps = { params: Promise<{ id: string }> };

/** Edit a role; the form PATCHes back to /hr/manage/jobs/{slug}. */
export default function Page({ params }: PageProps) {
  const { id } = use(params);

  return (
    <JobLoader id={id}>
      {(job, reload) => <EditRole role={toRole(job)} job={job} onSaved={reload} />}
    </JobLoader>
  );
}
