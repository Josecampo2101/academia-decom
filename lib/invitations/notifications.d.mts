export type InvitationNotificationType =
  "request_received" | "request_approved" | "request_rejected" | "request_admin_alert";

export type InvitationRequestStatus = "pending" | "approved" | "rejected";

export function isNotificationStateCompatible(
  notificationType: InvitationNotificationType,
  requestStatus: InvitationRequestStatus,
): boolean;
