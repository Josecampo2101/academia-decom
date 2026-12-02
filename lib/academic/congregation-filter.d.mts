export interface CongregationLike {
  district_id: string;
  name: string;
  city: string | null;
  status: string;
}
export interface CongregationFilters {
  district?: string;
  status?: string;
  query?: string;
}
export function filterCongregations<T extends CongregationLike>(
  list: T[],
  filters?: CongregationFilters,
): T[];
export function hasActiveFilters(
  filters?: CongregationFilters,
  canSeeAllDistricts?: boolean,
): boolean;
