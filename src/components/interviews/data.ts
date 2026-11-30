/** Placeholder schedule matching the Figma board, pending the interviews API. */

export type InterviewStatus = "Confirmed" | "Awaiting reply" | "Cancelled";

export type Interview = {
  id: string;
  candidate: string;
  initials: string;
  role: string;
  department: string;
  kind: string;
  panelSummary: string;
  day: string;
  date: string;
  time: string;
  duration: string;
  locationType: string;
  meetingLink: string;
  status: InterviewStatus;
};

export const INTERVIEW_STATS = [
  { label: "Scheduled this month", value: "24", chip: "Across 12 roles", period: "October 2026" },
  { label: "This week", value: "8", chip: "19–23 October", period: "October 2026" },
  { label: "Awaiting reply", value: "3", chip: "Invitations sent", period: "October 2026" },
  { label: "Pending feedback", value: "2", chip: "Scorecards due", period: "October 2026" },
];

export const INTERVIEWS: Interview[] = [
  {
    id: "zainab-bello-technical",
    candidate: "Zainab Bello",
    initials: "ZB",
    role: "Frontend Developer",
    department: "Design & Engineering",
    kind: "Technical interview",
    panelSummary: "with Emem · Zainab",
    day: "Monday, 19 October",
    date: "Monday, 19 Oct 2026",
    time: "10:30–11:15",
    duration: "45 minutes",
    locationType: "Video call",
    meetingLink: "meet.google.com/amd-bell-019",
    status: "Confirmed",
  },
  {
    id: "david-osei-culture",
    candidate: "David Osei",
    initials: "DO",
    role: "Data Analysis Associate",
    department: "Data Team",
    kind: "Culture interview",
    panelSummary: "with Deborah",
    day: "Monday, 19 October",
    date: "Monday, 19 Oct 2026",
    time: "14:00–14:30",
    duration: "30 minutes",
    locationType: "Video call",
    meetingLink: "meet.google.com/amd-osei-019",
    status: "Confirmed",
  },
  {
    id: "daniel-mwangi-technical",
    candidate: "Daniel Mwangi",
    initials: "DM",
    role: "Data Analysis Associate",
    department: "Data Team",
    kind: "Technical interview",
    panelSummary: "with Daniel · Zainab",
    day: "Monday, 19 October",
    date: "Monday, 19 Oct 2026",
    time: "15:30–16:15",
    duration: "45 minutes",
    locationType: "Video call",
    meetingLink: "meet.google.com/amd-mwan-019",
    status: "Awaiting reply",
  },
  {
    id: "adaora-okafor-screening",
    candidate: "Adaora Okafor",
    initials: "AO",
    role: "Data Analysis Associate",
    department: "Data Team",
    kind: "Screening conversation",
    panelSummary: "with Zainab",
    day: "Wednesday, 21 October",
    date: "Wednesday, 21 Oct 2026",
    time: "09:00–09:30",
    duration: "30 minutes",
    locationType: "Video call",
    meetingLink: "meet.google.com/amd-adao-021",
    status: "Confirmed",
  },
];

export const INTERVIEW_TABS = ["Upcoming", "Completed", "Cancelled"] as const;

export const DATE_RANGES = ["19–23 Oct 2026", "26–30 Oct 2026", "2–6 Nov 2026"];
export const INTERVIEWER_FILTERS = [
  "All interviewers",
  "Zainab Akinfenwa",
  "Emem",
  "Deborah",
  "Daniel",
];
export const STATUS_FILTERS = ["All statuses", "Confirmed", "Awaiting reply", "Cancelled"];

export const WEEK_DAYS = [
  { letter: "M", day: 19, active: true },
  { letter: "T", day: 20 },
  { letter: "W", day: 21 },
  { letter: "T", day: 22 },
  { letter: "F", day: 23 },
];

export function findInterview(id: string): Interview | undefined {
  return INTERVIEWS.find((interview) => interview.id === id);
}

/** Groups the schedule into the day headings the design shows. */
export function groupByDay(interviews: Interview[]): { day: string; items: Interview[] }[] {
  const groups: { day: string; items: Interview[] }[] = [];
  interviews.forEach((interview) => {
    const existing = groups.find((group) => group.day === interview.day);
    if (existing) existing.items.push(interview);
    else groups.push({ day: interview.day, items: [interview] });
  });
  return groups;
}

/* ------------------------------------------------- Schedule interview */

export const CANDIDATES = [
  "Adaora Okafor · adaora.okafor@gmail.com",
  "Samuel Mensah · samuel.mensah@gmail.com",
  "Fatima Bello · fatima.bello@gmail.com",
];
export const SCHEDULE_ROLES = [
  "Data Analysis Associate · Data Team",
  "Frontend Developer · Design & Engineering",
  "Product Designer · Design & Engineering",
];
export const INTERVIEW_TYPES = [
  "Screening conversation",
  "Technical interview",
  "Culture interview",
];
export const DURATIONS = ["30 minutes", "45 minutes", "60 minutes"];
export const PANELS = [
  "Zainab Akinfenwa · HR Manager (Host)",
  "Emem · Engineering Lead (Host)",
  "Deborah · Team Lead (Host)",
];
export const TIMEZONES = [
  "West Africa Time — Africa/Lagos (UTC+1)",
  "Greenwich Mean Time — Europe/London (UTC+0)",
];
export const LOCATION_TYPES = ["Video call · Google Meet", "Video call · Zoom", "On-site"];

export const PANEL_AVAILABILITY = [
  { slot: "09:00–09:30", state: "Selected", note: "All panel members available" },
  { slot: "09:30–10:00", state: "Available" },
  { slot: "10:00–11:00", state: "Busy" },
  { slot: "11:00–12:00", state: "Available" },
];

/* ------------------------------------------------------- Scorecard */

export const RECOMMENDATIONS = ["Strong hire", "Hire", "No decision", "Do not hire"];
