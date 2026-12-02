export type CongregationRow = {
  id: string;
  name: string;
  members: number;
  enrolledPeople: number;
  activeEnrollments: number;
  completedEnrollments: number;
  submitted: number;
  changesRequested: number;
  graded: number;
  completionRate: number | null;
};
export type CongregationReport = {
  rows: CongregationRow[];
  totals: Omit<CongregationRow, "id" | "name">;
  unassigned: { enrollments: number; submissions: number };
};
export function buildCongregationReport(
  congregations: Array<{ id: string; name: string }>,
  memberships: Array<{ user_id: string; congregation_id: string; member_status: string }>,
  enrollments: Array<{ user_id: string; status: string }>,
  submissions: Array<{ user_id: string; status: string }>,
): CongregationReport;
export function weekStart(isoDate: string): string | null;
export function weeklyActivity(
  events: Array<{ user_id: string; at: string }>,
  nowIso: string,
  weeks?: number,
): Array<{ week: string; people: number }>;
export function congregationReportCsv(report: CongregationReport): string;
