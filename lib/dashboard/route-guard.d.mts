export const MANAGEMENT_PREFIXES: string[];
export function isManagementPath(pathname: string): boolean;
export function hasManagementRole(roleKeys: string[] | null | undefined): boolean;
export function shouldBlockManagementPath(
  pathname: string,
  roleKeys: string[] | null | undefined,
): boolean;
