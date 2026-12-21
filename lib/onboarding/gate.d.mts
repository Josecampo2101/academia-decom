export const WELCOME_PATH: string;
export function shouldRedirectToWelcome(pathname: string | null | undefined): boolean;
export const ONBOARDING_RECHECK_MS: number;
export function shouldCheckOnboarding(
  pending: boolean | null,
  lastCheckedAt: number,
  now: number,
  pathname: string | null | undefined,
): boolean;
