"use client";

import { use } from "react";
import { InterviewLoader } from "@/components/loaders";
import { InterviewDetail } from "@/components/interviews/interview-detail";

type PageProps = { params: Promise<{ id: string }> };

/** One interview, loaded from the API by id. */
export default function Page({ params }: PageProps) {
  const { id } = use(params);

  return (
    <InterviewLoader id={id}>{(interview) => <InterviewDetail interview={interview} />}</InterviewLoader>
  );
}
