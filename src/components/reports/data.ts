/** Placeholder figures matching the Figma board, pending the reporting API. */

export const REPORT_ID = "october-hiring-funnel";
export const REPORT_NAME = "October hiring funnel & sources";
export const REPORT_SNAPSHOT = "19 Oct 2026";

export const REPORT_STATS = [
  {
    label: "Total applications",
    value: "248",
    chip: "+18.1% vs Sep",
    period: "October 2026",
  },
  { label: "Hires this month", value: "8", chip: "+3 vs Sep", period: "October 2026" },
  { label: "Avg. time to hire", value: "24 days", chip: "4 days faster", period: "October 2026" },
  { label: "Offer acceptance", value: "80%", chip: "8 of 10 decided", period: "October 2026" },
];

export const PIPELINE_STAGES = [
  { stage: "New applications", count: 142, share: "57.3%", tone: "#156374" },
  { stage: "Screening", count: 68, share: "27.4%", tone: "#4C8D99" },
  { stage: "Interview", count: 24, share: "9.7%", tone: "#D6E6E9" },
  { stage: "Offer sent", count: 14, share: "5.6%", tone: "#FFE082" },
];

export const TIME_TO_HIRE = [
  { team: "Data Team", days: 22 },
  { team: "Design & Engineering", days: 26 },
  { team: "Product Team", days: 24 },
];

/** The axis the time-to-hire bars are measured against. */
export const TIME_TO_HIRE_MAX = 30;

export const ROLE_BREAKDOWN = [
  { role: "Data Analysis Associate", department: "Data Team", applications: 64, share: "25.8%" },
  { role: "Product Designer", department: "Design & Engineering", applications: 48, share: "19.4%" },
  { role: "Frontend Developer", department: "Design & Engineering", applications: 36, share: "14.5%" },
  { role: "Product Manager", department: "Product Team", applications: 28, share: "11.3%" },
  { role: "Backend Developer", department: "Design & Engineering", applications: 22, share: "8.9%" },
  {
    role: "Customer Success Associate",
    department: "Customer Experience",
    applications: 18,
    share: "7.3%",
  },
  { role: "Other 6 roles", department: "Across departments", applications: 32, share: "12.9%" },
];

export const ROLE_BREAKDOWN_TOTAL = {
  role: "Total",
  department: "12 open roles",
  applications: 248,
  share: "100%",
};

export const SOURCE_BREAKDOWN = [
  { source: "Careers page", applications: 136, share: "54.8%", interview: 18, offer: 6 },
  { source: "LinkedIn", applications: 62, share: "25.0%", interview: 8, offer: 3 },
  { source: "Employee referral", applications: 38, share: "15.3%", interview: 10, offer: 5 },
  { source: "Direct outreach", applications: 12, share: "4.8%", interview: 2, offer: 0 },
];

/** The compact source table on the create-report preview. */
export const PREVIEW_SOURCES = [
  { source: "Careers page", applications: 136 },
  { source: "Social Media", applications: 62 },
  { source: "Employee referral", applications: 38 },
  { source: "Direct outreach", applications: 12 },
];

export const EXPORT_INCLUSIONS = [
  { id: "summary", label: "Summary metrics and current pipeline chart", checked: true },
  { id: "tables", label: "Source performance and role breakdown tables", checked: true },
  { id: "insights", label: "Insights, scope and metric definitions", checked: true },
  { id: "contacts", label: "Individual candidate contact details", checked: false },
];

export const EXPORT_FORMATS = [
  "PDF document (.pdf)",
  "Spreadsheet (.xlsx)",
  "Comma-separated values (.csv)",
];

export const EXPORT_SCOPES = [
  "Full report · October 2026",
  "Summary only · October 2026",
  "Tables only · October 2026",
];
