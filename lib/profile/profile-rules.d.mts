export const NAME_MIN: number;
export const NAME_MAX: number;
export const PHONE_MIN_DIGITS: number;
export const PHONE_MAX_DIGITS: number;
export function cleanName(value: unknown): string;
export function cleanPhone(value: unknown): string;
export function validateName(value: unknown): string | null;
export function validatePhone(value: unknown): string | null;
export function isProfileComplete(
  profile: { full_name?: string | null; phone?: string | null } | null | undefined,
): boolean;
export function needsProfileRedirect(
  pathname: string,
  profile: { full_name?: string | null; phone?: string | null } | null | undefined,
): boolean;
