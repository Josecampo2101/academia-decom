export interface BulkPlan {
  toCreate: string[];
  toReactivate: string[];
  alreadyActive: string[];
  completed: string[];
}
export function planBulkEnrollment(input: {
  memberIds?: string[];
  courseId: string;
  enrollments?: Array<{ course_id: string; user_id: string; status: string }>;
}): BulkPlan;
export function chunk<T>(list: T[], size?: number): T[][];
export function describeBulkPlan(plan: BulkPlan, options?: { done?: boolean }): string;
