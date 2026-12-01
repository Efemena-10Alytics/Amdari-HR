"use client";

import { use } from "react";
import { ApplicationLoader } from "@/components/loaders";
import { EmailApplicant } from "@/components/applicants/email-applicant";
import { toApplicant } from "@/features/jobs/adapters";

type PageProps = { params: Promise<{ id: string }> };

/** Email an applicant. */
export default function Page({ params }: PageProps) {
  const { id } = use(params);

  return (
    <ApplicationLoader id={id}>
      {(application) => <EmailApplicant applicant={toApplicant(application)} />}
    </ApplicationLoader>
  );
}
