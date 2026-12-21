import { describe, expect, it } from "vitest";
import { decideDestinationReview, type DestinationReviewCommand } from "../src/destinations/destinationReviewPolicy.js";

const base: DestinationReviewCommand = {
  status: "draft",
  visibility: "private",
  role: "contributor",
  actorId: "actor-test-1",
  action: "submit_for_review",
  occurredAt: "2026-12-21T10:00:00Z"
};

describe("destination review policy", () => {
  it("allows a contributor to submit a draft and records an audit event", () => {
    const result = decideDestinationReview(base);
    expect(result.allowed).toBe(true);
    if (result.allowed) {
      expect(result.status).toBe("needs_review");
      expect(result.auditEvent).toMatchObject({
        action: "submit_for_review", from: "draft", to: "needs_review", actorId: "actor-test-1"
      });
    }
  });

  it("does not let a contributor verify or publish a record", () => {
    expect(decideDestinationReview({
      ...base, status: "needs_review", action: "verify", evidenceRef: "field-note-1"
    })).toMatchObject({ allowed: false, code: "FORBIDDEN_TRANSITION" });
    expect(decideDestinationReview({
      ...base, status: "verified", action: "publish"
    })).toMatchObject({ allowed: false, code: "FORBIDDEN_TRANSITION" });
  });

  it("requires a reviewer and evidence before verification", () => {
    const command = { ...base, status: "needs_review" as const, role: "reviewer" as const, action: "verify" as const };
    expect(decideDestinationReview(command)).toMatchObject({ allowed: false, code: "EVIDENCE_REQUIRED" });
    expect(decideDestinationReview({ ...command, evidenceRef: "field-review-2026-12" }))
      .toMatchObject({ allowed: true, status: "verified" });
  });

  it("allows administrators to verify and publish, but never skips verification", () => {
    const verify = decideDestinationReview({
      ...base, status: "needs_review", role: "administrator", action: "verify", evidenceRef: "review-1"
    });
    expect(verify).toMatchObject({ allowed: true, status: "verified" });
    expect(decideDestinationReview({
      ...base, status: "needs_review", role: "administrator", action: "publish", visibility: "public"
    })).toMatchObject({ allowed: false, code: "FORBIDDEN_TRANSITION" });
    expect(decideDestinationReview({
      ...base, status: "verified", role: "administrator", action: "publish", visibility: "public"
    })).toMatchObject({ allowed: true, status: "published" });
  });

  it("requires public visibility before administrator publication", () => {
    expect(decideDestinationReview({
      ...base, status: "verified", role: "administrator", action: "publish", visibility: "private"
    })).toMatchObject({ allowed: false, code: "PUBLIC_VISIBILITY_REQUIRED" });
  });

  it("requires reasons for returning changes and archiving", () => {
    expect(decideDestinationReview({
      ...base, status: "needs_review", role: "reviewer", action: "request_changes"
    })).toMatchObject({ allowed: false, code: "REASON_REQUIRED" });
    expect(decideDestinationReview({
      ...base, status: "published", role: "administrator", action: "archive"
    })).toMatchObject({ allowed: false, code: "REASON_REQUIRED" });
  });

  it("requires a non-empty actor and valid timestamp", () => {
    expect(decideDestinationReview({ ...base, actorId: " " }))
      .toMatchObject({ allowed: false, code: "ACTOR_REQUIRED" });
    expect(decideDestinationReview({ ...base, occurredAt: "not-a-date" }))
      .toMatchObject({ allowed: false, code: "INVALID_TIMESTAMP" });
  });

  it("does not change accessibility claims when a place is verified or published", () => {
    const verified = decideDestinationReview({
      ...base, status: "needs_review", role: "reviewer", action: "verify", evidenceRef: "review-1"
    });
    expect(verified).toMatchObject({ allowed: true, status: "verified" });
    if (verified.allowed) expect(verified.auditEvent).not.toHaveProperty("accessibility");
  });
});
