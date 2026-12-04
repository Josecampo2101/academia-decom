export type AnswerKeyQuestion = {
  question_id: string;
  sort_order: number;
  question_type: string;
  prompt: string;
  options: unknown;
  points: number;
  answer_key: unknown;
};

export type AnswerKeyAssessment = {
  assessment_id: string;
  assessment_title: string;
  status: string;
  passing_score: number | null;
  questions: AnswerKeyQuestion[];
};

export const QUESTION_TYPE_LABELS: Record<string, string>;
export function questionTypeLabel(type: string | null | undefined): string;
export function answerKeyAsList(question: Partial<AnswerKeyQuestion> | null | undefined): string[];
export function questionOptions(question: Partial<AnswerKeyQuestion> | null | undefined): string[];
export function isCorrectOption(
  question: Partial<AnswerKeyQuestion> | null | undefined,
  option: string,
): boolean;
export function sortedQuestions(
  assessment: Partial<AnswerKeyAssessment> | null | undefined,
): AnswerKeyQuestion[];
export function summarizeAssessment(assessment: Partial<AnswerKeyAssessment> | null | undefined): {
  questionCount: number;
  totalPoints: number;
  withoutKey: number;
};
