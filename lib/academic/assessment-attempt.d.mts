export type StartResult =
  | { kind: "started"; attemptId: string; attemptNumber: number | null; expiresAt: string | null }
  | { kind: "max_attempts"; attemptNumber: number | null }
  | { kind: "error" };
export type SubmitResult =
  | { kind: "expired"; attemptNumber: number | null }
  | { kind: "review_pending"; attemptId: string; attemptNumber: number; pending: number }
  | {
      kind: "graded";
      attemptId: string;
      attemptNumber: number;
      score: number | null;
      passed: boolean;
    }
  | { kind: "error" };
export function parseStartResult(data: unknown): StartResult;
export function parseSubmitResult(data: unknown): SubmitResult;
export function remainingSeconds(
  expiresAt: string | null | undefined,
  nowMs: number,
): number | null;
export function formatClock(totalSeconds: number | null | undefined): string;
export function findOpenAttempt<T extends { status: string; expires_at?: string | null }>(
  attempts: T[] | null | undefined,
  nowMs: number,
): T | null;
export function attemptsLeft(
  maxAttempts: number | null | undefined,
  attempts: unknown[] | null | undefined,
): number | null;
