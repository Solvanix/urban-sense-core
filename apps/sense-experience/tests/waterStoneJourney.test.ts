import { describe, expect, it } from "vitest";
import { createExperienceDraft, projectVisitorExperienceCard } from "../src/onboarding/experienceCard.js";
import { createWaterStoneDraft, previewWaterStoneJourney, waterStoneModules, waterStonePresets, waterStoneSource, type JourneyMode, type WaterStoneModuleId } from "../src/onboarding/waterStoneJourney.js";

describe("water and stone research-led experience draft", () => {
  it.each(Object.keys(waterStonePresets) as JourneyMode[])("builds schema-valid private %s drafts, not bookings", (mode) => {
    const draft = createExperienceDraft(createWaterStoneDraft(mode, waterStonePresets[mode]));
    expect(draft.publicListingConsent).toBe(false);
    expect(draft.stages).toHaveLength(3);
    expect(draft.accessNeeds).toEqual([]);
    expect(draft.publicArea).toContain("لا توجد زيارة مؤكدة");
    expect(draft.privateOperationalNotes).toContain(waterStoneSource.url);
    expect(() => projectVisitorExperienceCard(draft, [])).toThrow("Public-listing consent");
  });
  it("builds an editable customized combination with only selected activities", () => {
    const draft = createWaterStoneDraft("experience", ["water", "steam"]);
    expect(draft.stages[1]).toContain(waterStoneModules.find((m) => m.id === "water")!.activity);
    expect(draft.stages[1]).toContain(waterStoneModules.find((m) => m.id === "steam")!.activity);
    expect(draft.stages[1]).not.toContain(waterStoneModules.find((m) => m.id === "stone")!.activity);
  });
  it("returns only selected outcomes and a clearly provisional session estimate", () => {
    const preview = previewWaterStoneJourney("experience", ["water", "steam"]);
    expect(preview.status).toBe("research_draft");
    expect(preview.activities.map((item) => item.id)).toEqual(["water", "steam"]);
    expect(preview.suggestedMinutes).toBe(70);
    const draft = createWaterStoneDraft("experience", ["water", "steam"]);
    expect(draft.guestGoal).toBe(preview.goal);
    expect(draft.guestGoal).not.toContain(waterStoneModules.find((m) => m.id === "stone")!.outcome);
  });
  it("does not promise an activity that the visitor did not select", () => {
    const preview = previewWaterStoneJourney("experience", ["story"]);
    expect(preview.activities.map((item) => item.id)).toEqual(["story"]);
    expect(preview.goal).not.toContain(waterStoneModules.find((m) => m.id === "steam")!.outcome);
  });
  it("rejects empty, duplicate, excessive and unknown modules", () => {
    expect(() => createWaterStoneDraft("discover", [])).toThrow();
    expect(() => createWaterStoneDraft("explore", ["story", "story"])).toThrow();
    expect(() => createWaterStoneDraft("explore", ["story", "water", "stone", "steam"])).toThrow();
    expect(() => createWaterStoneDraft("discover", ["invented" as WaterStoneModuleId])).toThrow();
  });
  it("does not imply site access or verified accessibility", () => {
    expect(waterStoneSource.currentAccess).toBe("not_verified");
    const draft = createWaterStoneDraft("discover", ["story"]);
    expect(draft.stages[0]).toContain("لا يشمل البرنامج دخول البئر");
    const preview = projectVisitorExperienceCard({ ...draft, publicListingConsent: true }, []);
    expect(preview.verifiedAccessibilityClaims).toEqual([]);
    expect(JSON.stringify(preview)).not.toContain(waterStoneSource.url);
    expect(JSON.stringify(preview)).toContain("لا توجد زيارة مؤكدة");
  });
});
