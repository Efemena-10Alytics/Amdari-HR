"use client";

import { use } from "react";
import { InterviewLoader } from "@/components/loaders";
import { RescheduleInterview } from "@/components/interviews/interview-actions";

type PageProps = { params: Promise<{ id: string }> };

/** Reschedule interview */
export default function Page({ params }: PageProps) {
  const { id } = use(params);

  return (
    <InterviewLoader id={id}>
      {(interview, reload) => <RescheduleInterview interview={interview} onDone={reload} />}
    </InterviewLoader>
  );
}
