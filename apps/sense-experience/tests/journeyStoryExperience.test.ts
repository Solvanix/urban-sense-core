import { describe, expect, it } from "vitest";
import { getJourneyProgress } from "../src/ui/JourneyStoryExperience.js";

describe("SENSE tourism story journey", () => {
  it("starts with no explored chapters", () => {
    expect(getJourneyProgress([])).toEqual({ completedCount: 0, total: 4, percent: 0 });
  });
  it("counts only known chapter ids once", () => {
    expect(getJourneyProgress(["arrival", "arrival", "unknown"])).toEqual({ completedCount: 1, total: 4, percent: 25 });
  });
  it("reports full progress when every chapter is explored", () => {
    expect(getJourneyProgress(["arrival", "lazarus", "layers", "people"]).percent).toBe(100);
  });
});
