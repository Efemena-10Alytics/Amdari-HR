/** Placeholder applicants matching the Figma board, pending the applicants API. */

import type { AtsScore } from "@/features/jobs/types";

export type Stage =
  | "New"
  | "Screening"
  | "Interview"
  | "Offer sent"
  | "Hired"
  | "Not proceeding";

export type Applicant = {
  id: string;
  name: string;
  initials: string;
  headline: string;
  location: string;
  appliedFor: string;
  department: string;
  employmentType: string;
  workplace: string;
  stage: Stage;
  applied: string;
  source: string;
  email: string;
  phone: string;
  linkedin: string;
  availability: string;
  managedBy: string;
};

export const APPLICANT_STATS = [
  { label: "Total applications", value: "248", chip: "12 open roles", period: "October 2026" },
  { label: "New applications", value: "142", chip: "18 need review", period: "October 2026" },
  { label: "In screening", value: "68", chip: "Ready for review", period: "October 2026" },
  { label: "Interview / offer", value: "24 / 14", chip: "Next steps", period: "October 2026" },
];

export const APPLICANT_TABS = [
  { key: "all", label: "All", count: 248 },
  { key: "new", label: "New", count: 142 },
  { key: "screening", label: "Screening", count: 68 },
  { key: "interview", label: "Interview", count: 24 },
  { key: "offer", label: "Offer sent", count: 14 },
  { key: "hired", label: "Hired", count: 0 },
] as const;

/** The stage each tab filters by; the first tab filters nothing. */
export const TAB_STAGE: Record<string, Stage | null> = {
  all: null,
  new: "New",
  screening: "Screening",
  interview: "Interview",
  offer: "Offer sent",
  hired: "Hired",
};

export const ROLE_FILTERS = [
  "All roles",
  "Data Analysis Associate",
  "Product Designer",
  "Frontend Developer",
  "Product Manager",
];

export const STAGE_FILTERS = [
  "All stages",
  "New",
  "Screening",
  "Interview",
  "Offer sent",
  "Hired",
];

export const SOURCE_FILTERS = ["All sources", "Careers page", "Referral", "LinkedIn"];

export const APPLICANTS: Applicant[] = [
  {
    id: "adaora-okafor",
    name: "Adaora Okafor",
    initials: "AO",
    headline: "Data analyst",
    location: "Lagos, Nigeria",
    appliedFor: "Data Analysis Associate",
    department: "Data Team",
    employmentType: "Contract",
    workplace: "Remote",
    stage: "New",
    applied: "18 Oct 2026",
    source: "Careers page",
    email: "adaora.okafor@gmail.com",
    phone: "+234 803 555 0142",
    linkedin: "linkedin.com/in/adaora-okafor",
    availability: "Available in 2 weeks · WAT (UTC+1)",
    managedBy: "Zainab Akinfenwa",
  },
  {
    id: "samuel-mensah",
    name: "Samuel Mensah",
    initials: "SM",
    headline: "Research analyst",
    location: "Lagos, Nigeria",
    appliedFor: "Data Analysis Associate",
    department: "Data Team",
    employmentType: "Contract",
    workplace: "Remote",
    stage: "New",
    applied: "18 Oct 2026",
    source: "Careers page",
    email: "samuel.mensah@gmail.com",
    phone: "+234 802 441 7730",
    linkedin: "linkedin.com/in/samuel-mensah",
    availability: "Available immediately · WAT (UTC+1)",
    managedBy: "Zainab Akinfenwa",
  },
  {
    id: "daniel-mensah",
    name: "Daniel Mensah",
    initials: "DM",
    headline: "Product designer",
    location: "Lagos, Nigeria",
    appliedFor: "Product Designer",
    department: "Design Team",
    employmentType: "Full-time",
    workplace: "Hybrid",
    stage: "Screening",
    applied: "18 Oct 2026",
    source: "Careers page",
    email: "daniel.mensah@gmail.com",
    phone: "+234 701 228 9014",
    linkedin: "linkedin.com/in/daniel-mensah",
    availability: "Available in 4 weeks · WAT (UTC+1)",
    managedBy: "Zainab Akinfenwa",
  },
  {
    id: "zainab-bello",
    name: "Zainab Bello",
    initials: "ZB",
    headline: "Frontend engineer",
    location: "Lagos, Nigeria",
    appliedFor: "Frontend Developer",
    department: "Engineering",
    employmentType: "Full-time",
    workplace: "Remote",
    stage: "Interview",
    applied: "17 Oct 2026",
    source: "Careers page",
    email: "zainab.bello@gmail.com",
    phone: "+234 806 310 5527",
    linkedin: "linkedin.com/in/zainab-bello",
    availability: "Available in 2 weeks · WAT (UTC+1)",
    managedBy: "Tunde Bakare",
  },
  {
    id: "fatima-bello",
    name: "Fatima Bello",
    initials: "FB",
    headline: "Data analyst",
    location: "Abuja, Nigeria",
    appliedFor: "Data Analysis Associate",
    department: "Data Team",
    employmentType: "Contract",
    workplace: "Remote",
    stage: "Screening",
    applied: "17 Oct 2026",
    source: "Referral",
    email: "fatima.bello@gmail.com",
    phone: "+234 809 772 3368",
    linkedin: "linkedin.com/in/fatima-bello",
    availability: "Available in 3 weeks · WAT (UTC+1)",
    managedBy: "Zainab Akinfenwa",
  },
  {
    id: "michael-adeyemi",
    name: "Michael Adeyemi",
    initials: "MA",
    headline: "Product manager",
    location: "Lagos, Nigeria",
    appliedFor: "Product Manager",
    department: "Product",
    employmentType: "Full-time",
    workplace: "Hybrid",
    stage: "New",
    applied: "17 Oct 2026",
    source: "LinkedIn",
    email: "michael.adeyemi@gmail.com",
    phone: "+234 805 664 1190",
    linkedin: "linkedin.com/in/michael-adeyemi",
    availability: "Available in 6 weeks · WAT (UTC+1)",
    managedBy: "Tunde Bakare",
  },
  {
    id: "daniel-mwangi",
    name: "Daniel Mwangi",
    initials: "DM",
    headline: "BI analyst",
    location: "Nairobi, Kenya",
    appliedFor: "Data Analysis Associate",
    department: "Data Team",
    employmentType: "Contract",
    workplace: "Remote",
    stage: "Interview",
    applied: "16 Oct 2026",
    source: "Careers page",
    email: "daniel.mwangi@gmail.com",
    phone: "+254 712 448 309",
    linkedin: "linkedin.com/in/daniel-mwangi",
    availability: "Available in 2 weeks · EAT (UTC+3)",
    managedBy: "Zainab Akinfenwa",
  },
  {
    id: "kofi-asante",
    name: "Kofi Asante",
    initials: "KA",
    headline: "Analytics associate",
    location: "Kumasi, Ghana",
    appliedFor: "Data Analysis Associate",
    department: "Data Team",
    employmentType: "Contract",
    workplace: "Remote",
    stage: "Offer sent",
    applied: "15 Oct 2026",
    source: "Referral",
    email: "kofi.asante@gmail.com",
    phone: "+233 24 556 7781",
    linkedin: "linkedin.com/in/kofi-asante",
    availability: "Available in 2 weeks · GMT (UTC)",
    managedBy: "Zainab Akinfenwa",
  },
];

export function findApplicant(id: string): Applicant | undefined {
  return APPLICANTS.find((applicant) => applicant.id === id);
}

/* ------------------------------------------------ Applicant profile content */

export const ABOUT = [
  "Data analyst with 3 years of experience translating operational data into practical decisions.",
  "Confident with SQL, Power BI and stakeholder reporting in fast-moving teams.",
];

export const EXPERIENCE = [
  {
    title: "Data Analyst · Meridian Retail",
    meta: "Jun 2024 – Present · Lagos, Nigeria",
    summary:
      "Built sales dashboards for 12 regional teams, reduced weekly reporting time by 40% and improved data validation across 80,000 customer records.",
  },
  {
    title: "Junior Data Analyst · InsightWorks",
    meta: "Jan 2023 – May 2024 · Remote",
    summary:
      "Prepared SQL datasets, automated Excel reporting and supported monthly commercial performance reviews.",
  },
];

export const RESUME = {
  file: "Adaora_Okafor_CV.pdf · 284 KB · 2 pages",
  name: "ADAORA OKAFOR",
  headline: "Data Analyst · Lagos, Nigeria",
  profile:
    "Analytical and detail-oriented professional helping teams turn complex data into clear business insights.",
  projects: [
    "Retail performance dashboard — Power BI, SQL",
    "Customer retention analysis — Python, Excel",
    "Data quality monitoring — SQL, scheduled validation",
  ],
  education: "B.Sc. Statistics · University of Lagos · 2022",
  footer: "Page 1 of 2 · Resume preview",
};

export const SKILLS = ["SQL", "Power BI", "Excel", "Python"];

export const EDUCATION = {
  degree: "B.Sc. Statistics",
  school: "University of Lagos · 2022",
  experience: "3 years of relevant experience",
};

export const EVALUATION = {
  status: "Screening pending",
  lines: ["Resume fit: Strong", "Core skills: 4 / 5", "Communication: To evaluate"],
  nextStep: "Next step: screening conversation with the Data Team.",
};

export const NOTES = {
  author: "Zainab Akinfenwa",
  initials: "ZA",
  meta: "19 Oct 2026 · 09:15 WAT · Internal note",
  body: "Strong reporting portfolio and clear commercial impact. Review SQL fundamentals during screening before moving to the technical interview.",
  activity: [
    "18 Oct, 16:42 · Application received from careers page",
    "18 Oct, 16:42 · Resume attached and consent recorded",
  ],
};

export const PROFILE_TABS = ["Overview", "Resume", "Notes & activity", "Evaluation"] as const;

/* ---------------------------------------------- Stage, email and decision */

export const STAGE_OPTIONS: Stage[] = [
  "New",
  "Screening",
  "Interview",
  "Offer sent",
  "Hired",
];

export const STAGE_NOTE =
  "Portfolio reviewed. Invite Adaora to a screening conversation to discuss SQL experience and availability.";

export const EMAIL_TEMPLATES = [
  "Screening introduction",
  "Interview invitation",
  "Request additional information",
  "Application update",
];

export const EMAIL_DRAFT = {
  subject: "Your Data Analysis Associate application at Amdari",
  body: [
    "Hi Adaora,",
    "",
    "Thank you for applying for the Data Analysis Associate role. We enjoyed reviewing your reporting portfolio and would love to learn more about your SQL and Power BI experience.",
    "",
    "We'll send a separate calendar invitation for a 30-minute screening conversation. Please reply if you have any questions.",
    "",
    "Best,",
    "Zainab Akinfenwa · HR Manager",
  ].join("\n"),
  from: "From: Zainab Akinfenwa · careers@amdari.com",
  delivered: "19 Oct 2026 · 09:38 WAT · No attachments",
};

export const DECISION = {
  reason: "Experience does not match current role requirements",
  note: "The role requires deeper production SQL experience. Consider Adaora for future junior openings.",
  notified: "Notification sent to adaora.okafor@gmail.com using the application update template.",
  confirmed: "Decision confirmed on 19 Oct 2026 at 09:35 WAT. Candidate notified.",
};

export const SIGNED_IN = {
  name: "Zainab Akinfenwa",
  role: "HR Manager",
  timestamp: "19 Oct 2026 · West Africa Time (UTC+1)",
};

/* ------------------------------------------------------------------ Export */

export const EXPORT_SCOPES = [
  "All 248 applicants · All roles · October 2026",
  "New applications only · All roles · October 2026",
  "Data Analysis Associate · October 2026",
];

export const EXPORT_FORMATS = ["CSV (.csv)", "Excel (.xlsx)", "PDF (.pdf)"];

export const EXPORT_COLUMNS = [
  { key: "contact", label: "Name, email and phone", checked: true },
  { key: "application", label: "Applied role, stage and application date", checked: true },
  { key: "source", label: "Source and assigned hiring lead", checked: true },
  { key: "notes", label: "Private notes and evaluation comments", checked: false },
];

export const EXPORT_FILE = "amdari_applicants_oct_2026.csv · 86 KB · Prepared 19 Oct, 09:44 WAT";

/* ------------------------------------------------------------- CV screening */

/**
 * Stand-in for the CV screening result, copied from the Figma frame.
 *
 * Screening happens when the CV arrives, not after an interview: the model
 * reads the resume and the application against the parameters set for the
 * role and scores the match. Nothing does that yet, so the card renders this
 * until the API returns an `ats` object, at which point the real figures take
 * over with no change to the component.
 *
 * The counts deliberately match the design rather than the chip lists.
 */
export const ATS_PLACEHOLDER: AtsScore = {
  score: 48,
  provider: "CVMatchly",
  matched_count: 4,
  missing_count: 15,
  experience_score: 9,
  matched_keywords: [
    "Figma",
    "Mobile",
    "UI/UX design",
    "Wireframing",
    "Prototyping",
    "User flow",
    "Mockup",
  ],
  missing_keywords: [
    "Figma",
    "Mobile",
    "UI/UX design",
    "Wireframing",
    "Prototyping",
    "User flow",
    "Mockup",
  ],
};
