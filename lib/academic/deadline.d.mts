export type DeadlineKind = "none" | "open" | "soon" | "overdue";
export type TimeInput = string | number | Date | null | undefined;
export const SOON_WINDOW_MS: number;
export function deadlineState(
  dueAt: TimeInput,
  now: string | number | Date,
): { kind: DeadlineKind; msLeft: number | null };
export function describeDeadline(dueAt: TimeInput, now: string | number | Date): string;
export function isLateSubmission(input: { dueAt: TimeInput; submittedAt: TimeInput }): boolean;
