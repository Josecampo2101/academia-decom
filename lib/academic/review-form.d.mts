export type ReviewDecision = "graded" | "changes_requested";
export interface ReviewForm {
  scores: Record<string, number>;
  overall: string;
  feedback: string;
  decision: ReviewDecision;
}
export interface RubricCriterionLike {
  id: string;
  max_points: number | string;
}
export function initialReviewForm(
  submission:
    | {
        rubric_scores?: Array<{ criterion_id: string; awarded_points: number }> | null;
        awarded_points?: number | null;
      }
    | null
    | undefined,
): ReviewForm;
export function computeTotals(input: {
  criteria?: RubricCriterionLike[];
  scores?: Record<string, number>;
  overall?: string;
  totalPoints?: number;
}): { total: number; max: number };
export function validateReview(input: {
  decision: ReviewDecision;
  criteria?: RubricCriterionLike[];
  scores?: Record<string, number>;
  overall?: string;
  totalPoints?: number;
  feedback?: string;
}): string | null;
export function buildRubricScores(input: {
  decision: ReviewDecision;
  criteria?: RubricCriterionLike[];
  scores?: Record<string, number>;
}): Array<{ criterion_id: string; awarded_points: number }>;
