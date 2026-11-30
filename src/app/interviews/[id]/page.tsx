import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { INTERVIEWS, findInterview } from "@/components/interviews/data";
import { InterviewDetail } from "@/components/interviews/interview-detail";

type PageProps = { params: Promise<{ id: string }> };

export const metadata: Metadata = { title: "Interview details | Amdari Recruitment" };

export function generateStaticParams() {
  return INTERVIEWS.map((interview) => ({ id: interview.id }));
}

export default async function Page({ params }: PageProps) {
  const { id } = await params;
  const interview = findInterview(id);

  if (!interview) notFound();

  return <InterviewDetail interview={interview} />;
}
