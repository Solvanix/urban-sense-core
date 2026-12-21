import { describe, expect, it } from "vitest";
import { getPublicDestinationPlaces } from "../src/destinations/destinationPlaceCatalog.js";
import {
  type AccessFeature,
  type DestinationPlace
} from "../src/destinations/destinationPlaceContract.js";

const evidence = {
  kind: "field_review" as const,
  label: "مراجعة ميدانية موثقة",
  verifiedAt: "2026-12-20T10:00:00Z"
};

function feature(status: AccessFeature["status"] = "not_verified"): AccessFeature {
  if (status === "verified" || status === "not_present") return { status, evidence };
  if (status === "not_applicable") return { status, note: "لا ينطبق على طبيعة هذا المرفق." };
  return { status };
}

function place(overrides: Partial<DestinationPlace> = {}): DestinationPlace {
  const accessibility = {
    stepFree: feature(), steps: feature(), ramp: feature(), lift: feature(),
    accessibleToilet: feature(), seating: feature(), surface: feature(),
    gradient: feature(), hearingSupport: feature(), visualSupport: feature(),
    sensoryNotes: feature(), restPoints: feature()
  };
  return {
    id: "place-lazarus-church",
    destinationId: "destination-al-eizariya",
    category: "religious_site",
    name: { ar: "كنيسة مار لعازر", en: "Church of Saint Lazarus" },
    status: "published",
    visibility: "public",
    accessibility,
    updatedAt: "2026-12-20T10:00:00Z",
    ...overrides
  };
}

describe("SENSE public destination catalogue boundary", () => {
  it("includes only schema-valid records explicitly published for public visibility", () => {
    const published = place();
    const draft = place({ id: "place-draft", status: "draft" });
    const privatePlace = place({ id: "place-private", visibility: "private" });
    const archived = place({ id: "place-archived", status: "archived" });
    const invalid = { ...place({ id: "place-invalid" }), accessibility: {} };

    expect(getPublicDestinationPlaces([published, draft, privatePlace, archived, invalid]))
      .toEqual([published]);
  });

  it("fails closed for non-array input", () => {
    expect(getPublicDestinationPlaces(null)).toEqual([]);
    expect(getPublicDestinationPlaces({ records: [place()] })).toEqual([]);
  });

  it("does not infer access claims from publication status", () => {
    const published = place();
    const result = getPublicDestinationPlaces([published]);
    expect(result[0]?.accessibility.stepFree.status).toBe("not_verified");
  });
});
