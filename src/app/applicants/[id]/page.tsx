"use client";

import { use } from "react";
import { ApplicationLoader } from "@/components/loaders";
import { ApplicantProfile } from "@/components/applicants/applicant-profile";
import { toApplicant } from "@/features/jobs/adapters";

type PageProps = { params: Promise<{ id: string }> };

/** Applicant profile, loaded from the API by id. */
export default function Page({ params }: PageProps) {
  const { id } = use(params);

  return (
    <ApplicationLoader id={id}>
      {(application, reload) => (
        <ApplicantProfile
          applicant={toApplicant(application)}
          application={application}
          onChanged={reload}
        />
      )}
    </ApplicationLoader>
  );
}
