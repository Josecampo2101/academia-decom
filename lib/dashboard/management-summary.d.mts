export type InvitationRow = {
  reusable: boolean;
  expires_at: string;
  accepted_at: string | null;
  revoked_at: string | null;
};
export type InvitationStatus = {
  active: number;
  expiring: number;
  nextExpiry: string | null;
  lastExpiry: string | null;
};
export type SummaryData = {
  requests: number | null;
  submissions: number | null;
  assessments: number | null;
  students: number | null;
  activeWeek: number | null;
  links: InvitationStatus | null;
};
export type SummaryCard = {
  id: "requests" | "review" | "students" | "links";
  label: string;
  value: number | null;
  detail: string;
  href: string;
  attention: boolean;
};
export const EXPIRING_DAYS: number;
export function invitationStatus(
  invitations: InvitationRow[] | null | undefined,
  now?: number,
): InvitationStatus;
export function summaryCards(data: SummaryData): SummaryCard[];
