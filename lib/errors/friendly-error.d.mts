export function errorText(error: unknown): string;
export function isNetworkError(error: unknown): boolean;
export function friendlyError(
  error: unknown,
  fallback: string,
  options?: { hasLocalDraft?: boolean },
): string;
