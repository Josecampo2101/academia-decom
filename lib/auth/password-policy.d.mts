export const PASSWORD_MIN_LENGTH: number;
export const PASSWORD_MAX_LENGTH: number;
export const PASSWORD_HINT: string;
export function getPasswordProblems(password: string): string[];
export function describePasswordProblems(password: string): string;
