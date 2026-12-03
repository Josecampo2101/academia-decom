export interface RequestLike {
  request_id: string;
  full_name: string;
  email: string;
  phone: string | null;
  request_status: "pending" | "approved" | "rejected";
  requested_at: string;
  congregation_name: string | null;
  district_name: string | null;
}
export function personKey(request: Pick<RequestLike, "request_id" | "email" | "phone">): string;
export function sortRequests<T extends Pick<RequestLike, "request_status" | "requested_at">>(
  requests: T[],
): T[];
export function duplicateInfo(
  requests: RequestLike[],
): Map<string, { total: number; pending: number }>;
export function filterRequests<T extends RequestLike>(requests: T[], query: string): T[];
export function prepareRequests<T extends RequestLike>(
  requests: T[],
  query?: string,
): Array<{ request: T; repeated: number; repeatedPending: number }>;
