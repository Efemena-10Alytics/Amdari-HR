"use client";

import { use } from "react";
import { InterviewLoader } from "@/components/loaders";
import { CancelInterview } from "@/components/interviews/interview-actions";

type PageProps = { params: Promise<{ id: string }> };

/** Cancel interview */
export default function Page({ params }: PageProps) {
  const { id } = use(params);

  return (
    <InterviewLoader id={id}>
      {(interview, reload) => <CancelInterview interview={interview} onDone={reload} />}
    </InterviewLoader>
  );
}
