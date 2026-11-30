/** Placeholder openings matching the Figma board, pending the roles API. */

export type RoleStatus = "Open" | "Closing soon";

export type Role = {
  id: string;
  title: string;
  department: string;
  employmentType: string;
  location: string;
  workplace: string;
  applicants: number;
  newApplicants: number;
  hiringLead: string;
  hiringLeadInitials: string;
  deadline: string;
  status: RoleStatus;
};

export const ROLE_STATS = [
  {
    label: "Open roles",
    value: "12",
    chip: "+2 roles",
    note: "vs last month",
    icon: "briefcase" as const,
  },
  {
    label: "Total applications",
    value: "248",
    chip: "+18.1%",
    note: "vs last month",
    icon: "user" as const,
  },
  {
    label: "Closing soon",
    value: "2",
    chip: "Next 7 days",
    note: "review your pipeline",
    icon: "calendar" as const,
  },
  {
    label: "Draft roles",
    value: "3",
    chip: "Not published",
    note: "ready when you are",
    icon: "pencil" as const,
  },
];

export const ROLE_TABS = [
  { key: "open", label: "Open roles", count: 12 },
  { key: "drafts", label: "Drafts", count: 3 },
  { key: "closed", label: "Closed", count: 8 },
  { key: "archived", label: "Archived", count: 4 },
] as const;

export const DEPARTMENT_FILTERS = [
  "All departments",
  "Data Team",
  "Design & Engineering",
  "Product Team",
  "Customer Experience",
];

export const EMPLOYMENT_FILTERS = ["Employment type", "Full-time", "Contract", "Part-time"];

export const ROLES: Role[] = [
  {
    id: "data-analysis-associate",
    title: "Data Analysis Associate",
    department: "Data Team",
    employmentType: "Contract",
    location: "Remote",
    workplace: "Remote, Anywhere",
    applicants: 64,
    newApplicants: 8,
    hiringLead: "Zainab",
    hiringLeadInitials: "ZA",
    deadline: "30 Oct 2026",
    status: "Open",
  },
  {
    id: "product-designer",
    title: "Product Designer",
    department: "Design & Engineering",
    employmentType: "Full-time",
    location: "Remote",
    workplace: "Remote, Anywhere",
    applicants: 48,
    newApplicants: 4,
    hiringLead: "Zainab",
    hiringLeadInitials: "ZA",
    deadline: "31 Oct 2026",
    status: "Open",
  },
  {
    id: "frontend-developer",
    title: "Frontend Developer",
    department: "Design & Engineering",
    employmentType: "Full-time",
    location: "Remote",
    workplace: "Remote, Anywhere",
    applicants: 36,
    newApplicants: 3,
    hiringLead: "Zainab",
    hiringLeadInitials: "ZA",
    deadline: "22 Oct 2026",
    status: "Closing soon",
  },
  {
    id: "product-manager",
    title: "Product Manager",
    department: "Product Team",
    employmentType: "Full-time",
    location: "Remote",
    workplace: "Remote, Anywhere",
    applicants: 28,
    newApplicants: 2,
    hiringLead: "Zainab",
    hiringLeadInitials: "ZA",
    deadline: "5 Dec 2026",
    status: "Open",
  },
  {
    id: "backend-developer",
    title: "Backend Developer",
    department: "Design & Engineering",
    employmentType: "Full-time",
    location: "Remote",
    workplace: "Remote, Anywhere",
    applicants: 22,
    newApplicants: 1,
    hiringLead: "Zainab",
    hiringLeadInitials: "ZA",
    deadline: "24 Oct 2026",
    status: "Closing soon",
  },
  {
    id: "customer-success-associate",
    title: "Customer Success Associate",
    department: "Customer Experience",
    employmentType: "Full-time",
    location: "Remote",
    workplace: "Remote, Anywhere",
    applicants: 18,
    newApplicants: 0,
    hiringLead: "Zainab",
    hiringLeadInitials: "ZA",
    deadline: "6 Nov 2026",
    status: "Open",
  },
];

export function findRole(id: string): Role | undefined {
  return ROLES.find((role) => role.id === id);
}

/* ------------------------------------------------- Role detail content */

export const PIPELINE_STAGES = [
  { stage: "New", count: 8 },
  { stage: "Screening", count: 24 },
  { stage: "Interview", count: 18 },
  { stage: "Offer", count: 4 },
  { stage: "Rejected", count: 10 },
];

export const ROLE_ABOUT =
  "Join the Data Team to turn complex information into clear, practical insights. As a Data Analysis Associate, you'll help teams understand performance, identify opportunities and make better decisions.";

export const ROLE_RESPONSIBILITIES = [
  "Collect, clean and validate data from multiple sources.",
  "Build dashboards and recurring reports that make performance easy to understand.",
  "Explore trends and communicate findings to cross-functional teams.",
  "Document analysis methods and help improve data quality.",
];

export const ROLE_REQUIREMENTS = [
  "Working knowledge of SQL, spreadsheets and a dashboard tool.",
  "Strong analytical thinking and attention to detail.",
  "Clear communication and confidence working with a remote team.",
];

/* -------------------------------------------------------- Applicants */

export type ApplicantStage = "New" | "Screening" | "Interview" | "Offer" | "Not proceeding";

export const APPLICANT_TABS = [
  { key: "all", label: "All", count: 64 },
  { key: "new", label: "New", count: 8 },
  { key: "screening", label: "Screening", count: 24 },
  { key: "interview", label: "Interview", count: 18 },
  { key: "offer", label: "Offer", count: 4 },
  { key: "rejected", label: "Rejected", count: 10 },
] as const;

export const APPLICANTS: {
  name: string;
  initials: string;
  headline: string;
  skills: string;
  stage: ApplicantStage;
  applied: string;
  source: string;
}[] = [
  {
    name: "Adaora Okafor",
    initials: "AO",
    headline: "Data analyst · Lagos, Nigeria",
    skills: "SQL · Power BI",
    stage: "New",
    applied: "18 Oct 2026",
    source: "Careers page",
  },
  {
    name: "Samuel Mensah",
    initials: "SM",
    headline: "Research analyst · Accra, Ghana",
    skills: "Excel · SQL",
    stage: "New",
    applied: "18 Oct 2026",
    source: "Careers page",
  },
  {
    name: "Fatima Bello",
    initials: "FB",
    headline: "Data analyst · Abuja, Nigeria",
    skills: "SQL · Tableau",
    stage: "Screening",
    applied: "17 Oct 2026",
    source: "Referral",
  },
  {
    name: "Daniel Mwangi",
    initials: "DM",
    headline: "BI analyst · Nairobi, Kenya",
    skills: "Power BI · Python",
    stage: "Interview",
    applied: "16 Oct 2026",
    source: "Careers page",
  },
  {
    name: "Chidinma Eze",
    initials: "CE",
    headline: "Data analyst · Enugu, Nigeria",
    skills: "Excel · Power BI",
    stage: "Screening",
    applied: "16 Oct 2026",
    source: "Careers page",
  },
  {
    name: "Kofi Asante",
    initials: "KA",
    headline: "Analytics associate · Kumasi, Ghana",
    skills: "SQL · Python",
    stage: "Offer",
    applied: "15 Oct 2026",
    source: "Referral",
  },
  {
    name: "Amina Yusuf",
    initials: "AY",
    headline: "Reporting analyst · Kano, Nigeria",
    skills: "Excel · Tableau",
    stage: "Interview",
    applied: "14 Oct 2026",
    source: "Careers page",
  },
  {
    name: "Tunde Adeyemi",
    initials: "TA",
    headline: "Data associate · Ibadan, Nigeria",
    skills: "SQL · Excel",
    stage: "Not proceeding",
    applied: "14 Oct 2026",
    source: "Careers page",
  },
];

/* ------------------------------------------------------- Edit role */

export const HIRING_LEADS = ["Zainab Akinfenwa", "Deborah Okafor", "Emem Udo", "Daniel Olusei"];
export const RECRUITERS = ["Daniel Olusei", "Zainab Akinfenwa", "Grace Okonkwo"];
export const DEADLINES = ["30 November, 2026", "31 December, 2026", "31 January, 2027"];
export const DEPARTMENTS = DEPARTMENT_FILTERS.slice(1);
export const EMPLOYMENT_TYPES = ["Contract", "Full-time", "Part-time", "Internship"];
export const WORK_ARRANGEMENTS = ["Remote", "Hybrid", "On-site"];
export const LOCATIONS = ["Anywhere", "Lagos, Nigeria", "Accra, Ghana", "Nairobi, Kenya"];
export const REQUIREMENT_LEVELS = ["Required", "Optional", "Not requested"];
