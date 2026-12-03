export const MIN_COURSE_GRADE: number;
export interface CourseGradeItem {
  kind: "activity" | "exam";
  title: string;
  weight: number;
  grade: number | null;
}
export interface CourseGrade {
  finalGrade: number | null;
  minGrade: number;
  items: CourseGradeItem[];
}
export type GradeState = "pending" | "passing" | "failing";
export function parseCourseGrade(value: unknown): CourseGrade | null;
export function formatGrade(value: number | null | undefined): string;
export function gradeState(grade: CourseGrade | null | undefined): GradeState;
export function gradedCount(grade: CourseGrade | null | undefined): {
  graded: number;
  total: number;
};
export function gradeMessage(
  grade: CourseGrade | null | undefined,
  audience?: "student" | "tutor",
): string;
