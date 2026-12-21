import { describe, expect, it } from "vitest";
import { appRouter } from "../server/router.js";
import { createMemoryDestinationPlaceStore } from "../server/destinationPlaceService.js";
import { createMemoryProviderInterestStore } from "../server/providerInterestService.js";
import { createMemoryReviewerIdentityStore } from "../server/reviewerIdentityService.js";

const access = {
  stepFree: { status: "not_verified" }, steps: { status: "not_verified" }, ramp: { status: "not_verified" },
  lift: { status: "not_verified" }, accessibleToilet: { status: "not_verified" }, seating: { status: "not_verified" },
  surface: { status: "not_verified" }, gradient: { status: "not_verified" }, hearingSupport: { status: "not_verified" },
  visualSupport: { status: "not_verified" }, sensoryNotes: { status: "not_verified" }, restPoints: { status: "not_verified" }
} as const;

const input = {
  id: "al-eizariya-church",
  destinationId: "al-eizariya",
  category: "religious_site" as const,
  name: { ar: "كنيسة اختبارية", en: "Test Church" },
  summary: "سجل اختبار غير منشور.",
  accessibility: access
};

function caller(role: "reviewer" | "administrator" | null, store = createMemoryDestinationPlaceStore()) {
  return {
    store,
    caller: appRouter.createCaller({
      store: createMemoryProviderInterestStore(),
      reviewerStore: createMemoryReviewerIdentityStore(),
      destinationPlaceStore: store,
      reviewer: role ? { id: `${role}-1`, role } : null
    })
  };
}

describe("destination place review API", () => {
  it("blocks unauthenticated review access", async () => {
    const { caller: api } = caller(null);
    await expect(api.destinationPlaces.listForReview()).rejects.toMatchObject({ code: "FORBIDDEN" });
  });

  it("allows an administrator to create a private review record and audits its creation", async () => {
    const { caller: api, store } = caller("administrator");
    const place = await api.destinationPlaces.createForReview(input);
    expect(place).toMatchObject({ status: "needs_review", visibility: "private" });
    expect(await store.listEvents(place.id)).toMatchObject([{ action: "created_for_review", actorId: "administrator-1" }]);
  });

  it("blocks reviewer creation and requires evidence before verification", async () => {
    const { caller: admin, store } = caller("administrator");
    const place = await admin.destinationPlaces.createForReview(input);
    const { caller: reviewer } = caller("reviewer", store);
    await expect(reviewer.destinationPlaces.createForReview(input)).rejects.toMatchObject({ code: "FORBIDDEN" });
    await expect(reviewer.destinationPlaces.transition({ placeId: place.id, action: "verify" })).rejects.toThrow("Verification requires a reference");
  });

  it("requires an administrator to publish and never publishes without verification", async () => {
    const { caller: admin } = caller("administrator");
    const place = await admin.destinationPlaces.createForReview({ ...input, visibility: "public" });
    await expect(admin.destinationPlaces.transition({ placeId: place.id, action: "publish" })).rejects.toThrow("Only an administrator can publish a verified record");
    await admin.destinationPlaces.transition({ placeId: place.id, action: "verify", evidenceRef: "field-review-2026-12" });
    const published = await admin.destinationPlaces.transition({ placeId: place.id, action: "publish" });
    expect(published).toMatchObject({ status: "published", visibility: "public" });
  });

  it("keeps unverified accessibility dimensions unchanged after publication", async () => {
    const { caller: admin } = caller("administrator");
    const place = await admin.destinationPlaces.createForReview({ ...input, visibility: "public" });
    await admin.destinationPlaces.transition({ placeId: place.id, action: "verify", evidenceRef: "field-review-2026-12" });
    const published = await admin.destinationPlaces.transition({ placeId: place.id, action: "publish" });
    expect(published.accessibility.stepFree.status).toBe("not_verified");
  });
});
