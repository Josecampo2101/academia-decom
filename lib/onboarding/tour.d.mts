export const TOUR_SEEN_KEY: string;
export const TOUR_START_EVENT: string;
export type TourStep = { key: string; title: string; text: string };
export const TOUR_STEPS: TourStep[];
export function selectTourSteps(availableKeys: string[] | null | undefined): TourStep[];
export function shouldAutoStartTour(input: {
  seen: boolean;
  pathname: string | null | undefined;
  stepCount: number;
}): boolean;
