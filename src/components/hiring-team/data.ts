/** Placeholder workspace roster matching the Figma board. */

/**
 * Roles can be created from the Hiring team page, so this is any string.
 * `PERMISSION_LEVELS` holds the ones the workspace starts with.
 */
export type Permission = string;

export type Member = {
  id: string;
  name: string;
  email: string;
  initials: string;
  permission: Permission;
  roles: string;
  lastActive: string;
  /** The signed-in owner cannot be managed or removed. */
  isOwner?: boolean;
};

export const TEAM_STATS = [
  { label: "Active members", value: "8", chip: "Across your team", period: "October 2026" },
  { label: "Pending invites", value: "2", chip: "Seats reserved", period: "October 2026" },
  { label: "Hiring managers", value: "2", chip: "Own role pipelines", period: "October 2026" },
  { label: "Seats allocated", value: "10 / 10", chip: "Growth plan", period: "October 2026" },
];

export const MEMBERS: Member[] = [
  {
    id: "zainab-akinfenwa",
    name: "Zainab Akinfenwa",
    email: "zainab@amdari.com",
    initials: "ZA",
    permission: "Owner",
    roles: "All 12 roles",
    lastActive: "Today, 09:00",
    isOwner: true,
  },
  {
    id: "deborah",
    name: "Deborah",
    email: "deborah@amdari.com",
    initials: "D",
    permission: "Team Lead",
    roles: "6 roles",
    lastActive: "Today, 08:45",
  },
  {
    id: "emem",
    name: "Emem",
    email: "emem@amdari.com",
    initials: "E",
    permission: "Hiring manager",
    roles: "Frontend, Backend, Designer",
    lastActive: "Today, 08:30",
  },
  {
    id: "daniel",
    name: "Daniel",
    email: "daniel@amdari.com",
    initials: "D",
    permission: "Hiring manager",
    roles: "Data Analysis Associate",
    lastActive: "18 Oct, 16:20",
  },
  {
    id: "grace-okonkwo",
    name: "Grace Okonkwo",
    email: "grace@amdari.com",
    initials: "GO",
    permission: "Team Lead",
    roles: "Customer Success, Product",
    lastActive: "18 Oct, 14:10",
  },
  {
    id: "chika-obi",
    name: "Chika Obi",
    email: "chika@amdari.com",
    initials: "CO",
    permission: "Interviewer",
    roles: "Frontend Developer",
    lastActive: "17 Oct, 10:30",
  },
  {
    id: "nnenna-eze",
    name: "Nnenna Eze",
    email: "nnenna@amdari.com",
    initials: "NE",
    permission: "Team Lead",
    roles: "Product Designer",
    lastActive: "16 Oct, 11:00",
  },
  {
    id: "tobi-balogun",
    name: "Tobi Balogun",
    email: "tobi@amdari.com",
    initials: "TB",
    permission: "Team Lead",
    roles: "Backend Developer",
    lastActive: "15 Oct, 15:45",
  },
];

export const PENDING_INVITATIONS = [
  {
    email: "amara@amdari.com",
    permission: "Interviewer",
    role: "Product Designer",
    status: "Pending",
  },
  {
    email: "kwame@amdari.com",
    permission: "Interviewer",
    role: "Data Analysis Associate",
    status: "Pending",
  },
];

export const PERMISSION_FILTERS = [
  "All permissions",
  "Owner",
  "Team Lead",
  "Hiring manager",
  "Interviewer",
];

export const PERMISSION_LEVELS = ["Owner", "Team Lead", "Hiring manager", "Interviewer"];

export const INVITE_PERMISSIONS = [
  "Interviewer · Assigned openings only",
  "Hiring manager · Assigned role pipelines",
  "Team Lead · Multiple role pipelines",
];

export function findMember(id: string): Member | undefined {
  return MEMBERS.find((member) => member.id === id);
}
