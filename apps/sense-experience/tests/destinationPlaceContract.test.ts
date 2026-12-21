import { describe, expect, it } from "vitest";
import {
  canClaimFeatureAvailable,
  destinationPlaceSchema,
  type AccessFeature,
  type DestinationPlace
} from "../src/destinations/destinationPlaceContract.js";

const evidence = {
  kind: "field_review" as const,
  label: "مراجعة ميدانية موثقة",
  verifiedAt: "2026-12-20T10:00:00Z"
};

function feature(status: AccessFeature["status"] = "not_verified"): AccessFeature {
  if (status === "verified" || status === "not_present") {
    return { status, evidence };
  }
  if (status === "not_applicable") {
    return { status, note: "لا ينطبق على طبيعة هذا المرفق." };
  }
  return { status };
}

function validPlace(): DestinationPlace {
  const accessibility = {
    stepFree: feature(),
    steps: feature(),
    ramp: feature(),
    lift: feature(),
    accessibleToilet: feature(),
    seating: feature(),
    surface: feature(),
    gradient: feature(),
    hearingSupport: feature(),
    visualSupport: feature(),
    sensoryNotes: feature(),
    restPoints: feature()
  };

  return {
    id: "place-lazarus-church",
    destinationId: "destination-al-eizariya",
    category: "religious_site" as const,
    name: { ar: "كنيسة مار لعازر", en: "Church of Saint Lazarus" },
    status: "needs_review" as const,
    visibility: "private" as const,
    accessibility,
    updatedAt: "2026-12-20T10:00:00Z"
  };
}

describe("SENSE destination place contract", () => {
  it("accepts a draft place with explicit unverified access states", () => {
    expect(destinationPlaceSchema.safeParse(validPlace()).success).toBe(true);
  });

  it("rejects a positive access claim without evidence", () => {
    const place = validPlace();
    place.accessibility.stepFree = { status: "verified" };
    expect(destinationPlaceSchema.safeParse(place).success).toBe(false);
  });

  it("rejects a not-present claim without evidence", () => {
    const place = validPlace();
    place.accessibility.ramp = { status: "not_present" };
    expect(destinationPlaceSchema.safeParse(place).success).toBe(false);
  });

  it("requires an explanation when a feature is not applicable", () => {
    const place = validPlace();
    place.accessibility.lift = { status: "not_applicable" };
    expect(destinationPlaceSchema.safeParse(place).success).toBe(false);
  });

  it("does not treat unknown or unverified access as available", () => {
    expect(canClaimFeatureAvailable({ status: "not_verified" })).toBe(false);
    expect(canClaimFeatureAvailable({ status: "not_present", evidence })).toBe(false);
    expect(canClaimFeatureAvailable({ status: "verified", evidence })).toBe(true);
  });

  it("rejects coordinates outside valid geographic ranges", () => {
    const place = { ...validPlace(), coordinates: { latitude: 91, longitude: 35 } };
    expect(destinationPlaceSchema.safeParse(place).success).toBe(false);
  });
});
