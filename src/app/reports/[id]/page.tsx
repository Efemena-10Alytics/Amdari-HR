import type { Metadata } from "next";
import { ReportDetail } from "@/components/reports/report-detail";
import { REPORT_ID, REPORT_NAME } from "@/components/reports/data";

export const metadata: Metadata = {
  title: `${REPORT_NAME} | Amdari Recruitment`,
};

/** Only the saved report exists so far; others arrive with the reporting API. */
export function generateStaticParams() {
  return [{ id: REPORT_ID }];
}

export default function ReportDetailPage() {
  return <ReportDetail />;
}
