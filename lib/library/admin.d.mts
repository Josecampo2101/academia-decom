export const STATUS_LABELS: Record<"draft" | "published" | "archived", string>;
export const MAX_FILE_BYTES: number;
export const ALLOWED_MIME: string[];
export interface ResourceForm {
  title: string;
  description: string;
  categoryId: string;
  courseId: string;
  type: string;
  versionLabel: string;
  externalUrl: string;
  content: string;
  file: { name: string; type: string; size: number } | null;
  versionParentId?: string;
}
export function slugify(name: string): string;
export function sanitizeFileName(name: string): string;
export function buildStoragePath(districtId: string, resourceId: string, fileName: string): string;
export function validateFile(file: { type: string; size: number } | null): string | null;
export function validateResourceForm(
  form: ResourceForm,
  options?: { hasExistingPayload?: boolean },
): string | null;
export function buildInsertRow(input: {
  id: string;
  districtId: string;
  userId: string;
  form: ResourceForm;
  storagePath?: string | null;
}): Record<string, unknown>;
export function rootIdFor(resource: { id: string; version_parent_id: string | null }): string;
export function nextVersionLabel(labels?: string[]): string;
export function actionsFor(resource: {
  status: string;
}): Array<"edit" | "publish" | "delete" | "open" | "new_version" | "archive">;
export function filterAdminResources<
  T extends {
    status: string;
    resource_type: string;
    title: string;
    description: string;
    category_name?: string | null;
    course_title?: string | null;
  },
>(resources: T[], filters?: { query?: string; status?: string; type?: string }): T[];
export function countByStatus(resources: Array<{ status: string }>): {
  total: number;
  draft: number;
  published: number;
  archived: number;
};
