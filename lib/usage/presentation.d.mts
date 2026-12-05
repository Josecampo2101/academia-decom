export const RANGE_OPTIONS: { days: number; label: string }[];
export function formatSeconds(rawSeconds: unknown): string;
export function formatMinutes(rawMinutes: unknown): string;
export function barPercent(value: unknown, max: unknown): number;
export function maxOf(values: readonly unknown[] | null | undefined): number;
export function shortDay(isoDay: unknown): string;
export function hourLabel(hour: unknown): string;
export function filterPeople<T extends { full_name?: string | null; role_names?: string | null }>(
  people: readonly T[] | null | undefined,
  query: string,
): T[];
export function relativeTime(isoDate: string | null | undefined, now?: number): string;
