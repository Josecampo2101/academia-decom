export function activeTutorCounts(
  assignments?: Array<{ course_id: string; status: string }>,
): Map<string, number>;
export function coursesWithoutTutor<C extends { id: string; status: string }>(
  courses?: C[],
  assignments?: Array<{ course_id: string; status: string }>,
): C[];
export function courseOptionLabel(
  course: { id: string; title: string; status: string },
  counts: Map<string, number>,
): string;
