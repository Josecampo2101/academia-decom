export type PersonVideo = {
  id: string;
  course: string;
  lesson: string;
  startedAt: string;
  finishedAt: string | null;
};
export function lessonVideoEmbedUrl(value: unknown, origin: string): string;
export function personVideos(raw: unknown): PersonVideo[];
export function videoCount(done: unknown, available: unknown): string;
