export function isValidUuid(value: string): boolean;
export function isValidEmail(value: string): boolean;
export function isValidDateOfBirth(value: string, now?: Date): boolean;
export const GENDERS: readonly ["male", "female"];
export function isValidGender(value: unknown): value is "male" | "female";
