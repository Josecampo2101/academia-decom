export const CONSENT_PATH: string;
export function shouldRedirectToConsent(pathname: string | null | undefined): boolean;
export function mustAcceptConsent(
  status: { required?: unknown; accepted?: unknown } | null | undefined,
): boolean;
