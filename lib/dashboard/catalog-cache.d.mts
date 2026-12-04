export const CATALOG_TTL_MS: number;
export function catalogKey(userId: string, courseIds: readonly string[]): string;
export function readCatalogCache(
  storage: Pick<Storage, "getItem"> | null | undefined,
  key: string,
  now?: number,
  ttlMs?: number,
): unknown | null;
export function writeCatalogCache(
  storage: Pick<Storage, "setItem"> | null | undefined,
  key: string,
  value: unknown,
  now?: number,
): boolean;
