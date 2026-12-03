"use client";

import { use } from "react";
import { InterviewLoader } from "@/components/loaders";
import { InterviewScorecard } from "@/components/interviews/interview-actions";

type PageProps = { params: Promise<{ id: string }> };

/** interviewScorecard */
export default function Page({ params }: PageProps) {
  const { id } = use(params);

  return (
    <InterviewLoader id={id}>
      {(interview, reload) => <InterviewScorecard interview={interview} onDone={reload} />}
    </InterviewLoader>
  );
}
