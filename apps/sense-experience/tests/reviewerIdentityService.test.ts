import { describe, expect, it } from "vitest";
import {
  createMemoryReviewerIdentityStore,
  resolveReviewerActor
} from "../server/reviewerIdentityService.js";

describe("reviewer role lifecycle", () => {
  it("allows an administrator to revoke an active role and immediately removes reviewer access", async () => {
    const store = createMemoryReviewerIdentityStore(
      [{ id: "reviewer-1", provider: "external_oidc", subject: "oidc-subject-1", state: "active" }],
      [{ reviewerIdentityId: "reviewer-1", role: "reviewer", state: "active" }]
    );
    const resolver = { resolve: async () => ({ provider: "external_oidc" as const, subject: "oidc-subject-1" }) };

    expect(await resolveReviewerActor({}, resolver, store)).toEqual({ id: "reviewer-1", role: "reviewer" });
    expect(await store.hasActiveReviewer()).toBe(true);

    await expect(store.revokeActiveRole("reviewer-1", "admin-1", "Access no longer required.", "2026-12-17T15:00:00.000Z"))
      .resolves.toMatchObject({ reviewerIdentityId: "reviewer-1", role: "reviewer", eventType: "reviewer_role_revoked" });

    expect(await resolveReviewerActor({}, resolver, store)).toBeNull();
    expect(await store.hasActiveReviewer()).toBe(false);
    expect(store.listAuditEvents()).toContainEqual({
      reviewerIdentityId: "reviewer-1",
      role: "reviewer",
      eventType: "reviewer_role_revoked",
      reason: "Access no longer required.",
      occurredAt: "2026-12-17T15:00:00.000Z"
    });
  });

  it("prevents revoking the last active administrator", async () => {
    const store = createMemoryReviewerIdentityStore(
      [{ id: "admin-1", provider: "external_oidc", subject: "oidc-admin-1", state: "active" }],
      [{ reviewerIdentityId: "admin-1", role: "administrator", state: "active" }]
    );
    await expect(store.revokeActiveRole("admin-1", "admin-1", "Administrative access is no longer needed.", "2026-12-17T15:00:00.000Z"))
      .rejects.toThrow("last active administrator");
    expect(await store.findActiveRole("admin-1")).toMatchObject({ role: "administrator", state: "active" });
  });

  it("rejects revocation without a clear reason or when no active role exists", async () => {
    const store = createMemoryReviewerIdentityStore(
      [{ id: "reviewer-1", provider: "external_oidc", subject: "oidc-subject-1", state: "active" }],
      [{ reviewerIdentityId: "reviewer-1", role: "reviewer", state: "active" }]
    );

    await expect(store.revokeActiveRole("reviewer-1", "admin-1", "short", "2026-12-17T15:00:00.000Z"))
      .rejects.toThrow("clear role-revocation reason");
    await store.revokeActiveRole("reviewer-1", "admin-1", "Access no longer required.", "2026-12-17T15:00:00.000Z");
    await expect(store.revokeActiveRole("reviewer-1", "admin-1", "Second revocation attempt.", "2026-12-17T15:01:00.000Z"))
      .rejects.toThrow("No active reviewer role");
  });
});
