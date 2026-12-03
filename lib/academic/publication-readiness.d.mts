export function courseReadiness(
  course:
    | {
        modules?: Array<{
          status: string;
          lessons?: Array<{ status: string; content?: Record<string, unknown> }>;
        }>;
      }
    | null
    | undefined,
): { ready: boolean; reason: string };
