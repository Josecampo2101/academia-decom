const expectedRequestStatus = {
  request_approved: "approved",
  request_rejected: "rejected",
};

/**
 * A receipt notification remains valid after the request advances to approved
 * or rejected. Decision notifications, however, must match the final state.
 */
export function isNotificationStateCompatible(notificationType, requestStatus) {
  // Recibo y aviso interno siguen siendo válidos aunque la solicitud ya se haya revisado.
  if (notificationType === "request_received" || notificationType === "request_admin_alert") {
    return true;
  }

  return expectedRequestStatus[notificationType] === requestStatus;
}
