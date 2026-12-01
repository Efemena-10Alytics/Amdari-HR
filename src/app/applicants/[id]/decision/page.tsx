"use client";

import { use } from "react";
import { ApplicationLoader } from "@/components/loaders";
import { ApplicationDecision } from "@/components/applicants/application-decision";
import { toApplicant } from "@/features/jobs/adapters";

type PageProps = { params: Promise<{ id: string }> };

/** Reject an application; posts to /hr/manage/applications/{id}/decision. */
export default function Page({ params }: PageProps) {
  const { id } = use(params);

  return (
    <ApplicationLoader id={id}>
      {(application, reload) => (
        <ApplicationDecision
          applicant={toApplicant(application)}
          application={application}
          onDecided={reload}
        />
      )}
    </ApplicationLoader>
  );
}
