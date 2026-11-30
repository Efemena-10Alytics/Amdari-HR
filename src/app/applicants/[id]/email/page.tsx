import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { APPLICANTS, findApplicant } from "@/components/applicants/data";
import { EmailApplicant } from "@/components/applicants/email-applicant";

type PageProps = { params: Promise<{ id: string }> };

export const metadata: Metadata = { title: "Email applicant | Amdari Recruitment" };

export function generateStaticParams() {
  return APPLICANTS.map((applicant) => ({ id: applicant.id }));
}

export default async function Page({ params }: PageProps) {
  const { id } = await params;
  const applicant = findApplicant(id);

  if (!applicant) notFound();

  return <EmailApplicant applicant={applicant} />;
}
