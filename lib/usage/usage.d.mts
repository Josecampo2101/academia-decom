export const IDLE_LIMIT_MS: number;
export const ENABLED_CACHE_TTL_MS: number;
export const MIN_SECONDS_TO_REPORT: number;
export const MAX_SECONDS_PER_VISIT: number;
export function isTrackablePath(pathname: unknown): boolean;
export function secondsToReport(rawSeconds: unknown): number;
export type ActiveTimer = {
  start(): void;
  pause(): void;
  seconds(): number;
  reset(): void;
  isRunning(): boolean;
};
export function createActiveTimer(now?: () => number): ActiveTimer;
export function readEnabledCache(
  storage: Pick<Storage, "getItem"> | null | undefined,
  key: string,
  now?: number,
  ttlMs?: number,
): boolean | null;
export function writeEnabledCache(
  storage: Pick<Storage, "setItem"> | null | undefined,
  key: string,
  value: boolean,
  now?: number,
): void;
export function ensureSessionId(
  storage: Pick<Storage, "getItem" | "setItem"> | null | undefined,
  key: string,
  makeId: () => string,
): string;
