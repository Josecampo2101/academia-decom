export const STALE_AFTER_DAYS: number;
type TimeInput = string | number | Date | null | undefined;
export function daysWaiting(submittedAt: TimeInput, now: string | number | Date): number;
export function isStale(
  submittedAt: TimeInput,
  now: string | number | Date,
  limitDays?: number,
): boolean;
export function waitingLabel(submittedAt: TimeInput, now: string | number | Date): string;
export function summarizeSubmissions<T extends { submitted_at: string | null }>(
  items: T[] | null | undefined,
  now: string | number | Date,
  limitDays?: number,
): { sorted: T[]; total: number; staleCount: number; oldestDays: number };
