import type { FigureName } from "./figures.mjs";

export type ReadCard = { id: string; type: "read"; title: string; body: string };
export type VisualCard = {
  id: string;
  type: "visual";
  title: string;
  figure: FigureName;
  caption: string;
  alt: string;
};
export type ChoiceCard = {
  id: string;
  type: "choice";
  label: string;
  prompt: string;
  options: string[];
  correct: number;
  why: string;
  review: string;
};
export type OrderCard = {
  id: string;
  type: "order";
  label: string;
  prompt: string;
  items: string[];
  why: string;
  review: string;
};
export type LessonCard = ReadCard | VisualCard | ChoiceCard | OrderCard;
export const LESSON_CARDS: Record<string, LessonCard[]>;
export function getLessonCards(title: unknown): LessonCard[] | null;
export function shuffledOrder(card: OrderCard): number[];
