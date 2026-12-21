export type CollectibleLevel = 1 | 2 | 3 | 4;
export type CollectibleCard = {
  num: number;
  code: string;
  clase: number;
  level: CollectibleLevel;
  phrase: string;
  ref: string | null;
};
export type CollectibleCourse = {
  code: string;
  title: string;
  level: CollectibleLevel;
  lessons: number;
};

export const CARDS: ReadonlyArray<CollectibleCard>;
export const COURSES: ReadonlyArray<CollectibleCourse>;
export const TOTAL_CARDS: number;
export const LEVEL_NAMES: Record<CollectibleLevel, string>;

export function lessonNumberFromTitle(title: string | null | undefined): number | null;
export function normalizeCourseCode(code: string | null | undefined): string | null;
export function cardFor(
  courseCode: string | null | undefined,
  lessonTitle: string | null | undefined,
): CollectibleCard | null;
export function cardByNumber(num: number): CollectibleCard | null;
export function courseInfo(courseCode: string | null | undefined): CollectibleCourse | null;
export function cardImage(num: number): string;
export function cardThumb(num: number): string;
export function cardFileName(num: number): string;
export function infographicImage(courseCode: string | null | undefined): string | null;
export function infographicFileName(courseCode: string | null | undefined): string;
export function collectedNumbers(
  completed: Iterable<{
    courseCode: string | null | undefined;
    lessonTitle: string | null | undefined;
  }>,
): Set<number>;
export function collectionByLevel(
  collected: Set<number>,
): Array<{ level: CollectibleLevel; total: number; collected: number }>;
