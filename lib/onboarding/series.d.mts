export interface OnboardingVideoForm {
  title: string;
  description?: string;
  audience: string;
  position: number | string;
  youtubeUrl: string;
  status: string;
}
export interface OnboardingVideoProgress {
  id: string;
  completed: boolean;
}
export const AUDIENCES: Record<string, string>;
export const VIDEO_STATUS_LABELS: Record<string, string>;
export function validateVideoForm(form: Partial<OnboardingVideoForm> | null | undefined): string;
export function buildVideoRow(
  form: OnboardingVideoForm,
  context: { districtId: string; userId: string },
): {
  district_id: string;
  audience: string;
  position: number;
  title: string;
  description: string | null;
  youtube_url: string;
  status: string;
  created_by: string;
};
export function nextPosition(
  videos: { audience: string; position: number }[],
  audience: string,
): number;
export function pendingVideos<T extends { completed: boolean }>(
  videos: T[] | null | undefined,
): T[];
export function currentVideo<T extends { completed: boolean }>(
  videos: T[] | null | undefined,
): T | null;
export function onboardingProgress(videos: { completed: boolean }[] | null | undefined): {
  done: number;
  total: number;
  percent: number;
  finished: boolean;
};
export function mustWatchOnboarding(videos: { completed: boolean }[] | null | undefined): boolean;
