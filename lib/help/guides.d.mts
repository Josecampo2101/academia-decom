export type Guide = {
  id: string;
  title: string;
  intro: string;
  topics: Array<{ q: string; a: string }>;
};
export function guidesFor(roleKeys: string[] | null | undefined): Guide[];
export const ALL_GUIDES: Guide[];
