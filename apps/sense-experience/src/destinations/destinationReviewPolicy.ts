export type DestinationReviewStatus =
  | "draft"
  | "needs_review"
  | "verified"
  | "published"
  | "archived";

export type DestinationReviewRole = "contributor" | "reviewer" | "administrator";
export type DestinationReviewAction =
  | "submit_for_review"
  | "request_changes"
  | "verify"
  | "publish"
  | "archive";

export type DestinationReviewCommand = {
  status: DestinationReviewStatus;
  visibility: "private" | "public";
  role: DestinationReviewRole;
  actorId: string;
  action: DestinationReviewAction;
  occurredAt: string;
  reason?: string;
  evidenceRef?: string;
};

export type DestinationReviewDecision =
  | {
      allowed: true;
      status: DestinationReviewStatus;
      auditEvent: {
        action: DestinationReviewAction;
        from: DestinationReviewStatus;
        to: DestinationReviewStatus;
        actorId: string;
        occurredAt: string;
        reason?: string;
        evidenceRef?: string;
      };
    }
  | { allowed: false; code: string; message: string };

const denied = (code: string, message: string): DestinationReviewDecision => ({
  allowed: false,
  code,
  message
});

/**
 * Pure workflow policy. This is a domain guard, not authentication:
 * callers must derive role and actorId from the trusted server-side reviewer context.
 * Contributor submissions require a separately authenticated/authorized intake path.
 */
export function decideDestinationReview(
  command: DestinationReviewCommand
): DestinationReviewDecision {
  if (!command.actorId.trim()) {
    return denied("ACTOR_REQUIRED", "A trusted actor identity is required.");
  }
  if (!Number.isFinite(Date.parse(command.occurredAt))) {
    return denied("INVALID_TIMESTAMP", "A valid review timestamp is required.");
  }

  let next: DestinationReviewStatus;
  switch (command.action) {
    case "submit_for_review":
      if (command.role !== "contributor" || command.status !== "draft") {
        return denied("FORBIDDEN_TRANSITION", "Only an authorized contributor can submit a draft for review.");
      }
      next = "needs_review";
      break;
    case "request_changes":
      if ((command.role !== "reviewer" && command.role !== "administrator") || command.status !== "needs_review") {
        return denied("FORBIDDEN_TRANSITION", "Only a reviewer or administrator can return a record for changes.");
      }
      if (!command.reason?.trim()) {
        return denied("REASON_REQUIRED", "A reason is required when requesting changes.");
      }
      next = "draft";
      break;
    case "verify":
      if ((command.role !== "reviewer" && command.role !== "administrator") || command.status !== "needs_review") {
        return denied("FORBIDDEN_TRANSITION", "Only a reviewer or administrator can verify a record under review.");
      }
      if (!command.evidenceRef?.trim()) {
        return denied("EVIDENCE_REQUIRED", "Verification requires a reference to review evidence.");
      }
      next = "verified";
      break;
    case "publish":
      if (command.role !== "administrator" || command.status !== "verified") {
        return denied("FORBIDDEN_TRANSITION", "Only an administrator can publish a verified record.");
      }
      if (command.visibility !== "public") {
        return denied("PUBLIC_VISIBILITY_REQUIRED", "A record must be explicitly public before publication.");
      }
      next = "published";
      break;
    case "archive":
      if (command.role !== "administrator" || command.status !== "published") {
        return denied("FORBIDDEN_TRANSITION", "Only an administrator can archive a published record.");
      }
      if (!command.reason?.trim()) {
        return denied("REASON_REQUIRED", "A reason is required when archiving a record.");
      }
      next = "archived";
      break;
    default: {
      const exhaustive: never = command.action;
      return denied("UNSUPPORTED_ACTION", String(exhaustive));
    }
  }

  return {
    allowed: true,
    status: next,
    auditEvent: {
      action: command.action,
      from: command.status,
      to: next,
      actorId: command.actorId.trim(),
      occurredAt: command.occurredAt,
      ...(command.reason?.trim() ? { reason: command.reason.trim() } : {}),
      ...(command.evidenceRef?.trim() ? { evidenceRef: command.evidenceRef.trim() } : {})
    }
  };
}
