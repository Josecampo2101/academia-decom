export const DRAFT_VERSION: number;
export const DEFAULT_MAX_AGE_MS: number;
export type DraftFields = Record<string, string>;
export interface StoredDraft {
  fields: DraftFields;
  savedAt: number;
}
export function buildDraftKey(input?: {
  userId?: string | null;
  scope?: string | null;
  id?: string | number | null;
  variant?: string | number | null;
}): string | null;
export function hasContent(fields: DraftFields | null | undefined): boolean;
export function serializeDraft(fields: DraftFields, now?: number): string;
export function parseDraft(raw: unknown, now?: number, maxAgeMs?: number): StoredDraft | null;
export function planRestore(
  local: StoredDraft | null | undefined,
  server: DraftFields | null | undefined,
): "offer" | "none";
export function formatSavedAgo(savedAt: number, now?: number): string;
export interface DraftStore {
  load(key: string | null, now?: number): StoredDraft | null;
  save(key: string | null, fields: DraftFields, now?: number): boolean;
  clear(key: string | null): void;
}
export function createDraftStore(
  getStorage: () => Pick<Storage, "getItem" | "setItem" | "removeItem"> | null | undefined,
  options?: { maxAgeMs?: number },
): DraftStore;
