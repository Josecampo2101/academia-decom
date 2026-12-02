export interface TransferMember {
  full_name: string | null;
  congregation_id: string;
  congregation_name: string;
  district_id: string;
  district_name: string;
  active_area_assignments: number;
}
export interface TransferDestination {
  id: string;
  name: string;
  district_id: string;
  district_name: string;
}
export function allowedDestinations<D extends TransferDestination>(
  destinations: D[],
  selected: TransferMember | null,
  isNationalAdmin: boolean,
): D[];
export function isCrossDistrict(
  selected: TransferMember | null,
  destination: TransferDestination | null | undefined,
): boolean;
export function confirmTransferText(
  selected: TransferMember,
  destination: TransferDestination,
): string;
export function transferSuccessMessage(
  selected: TransferMember,
  destination: TransferDestination,
): string;
