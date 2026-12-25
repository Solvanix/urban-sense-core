import { describe, expect, it, vi } from "vitest";
import {
  clearAccessPreferenceSelection,
  normalizeAccessPreferenceSelection,
  parseAccessPreferenceSelection,
  readAccessPreferenceSelection,
  saveAccessPreferenceSelection
} from "../src/accessibility/accessPlannerPreferences.js";

describe("access planner preference storage", () => {
  it("keeps only known preference IDs and removes duplicates", () => {
    expect(normalizeAccessPreferenceSelection([
      "sensory", "unknown", "step_free", "sensory", null, 4
    ])).toEqual(["sensory", "step_free"]);
  });

  it("returns an empty selection for malformed or non-array JSON", () => {
    expect(parseAccessPreferenceSelection("{broken")).toEqual([]);
    expect(parseAccessPreferenceSelection('{"step_free":true}')).toEqual([]);
    expect(parseAccessPreferenceSelection(null)).toEqual([]);
  });

  it("reads and normalizes saved values", () => {
    const storage = { getItem: vi.fn(() => '["transport","invalid","transport"]') };
    expect(readAccessPreferenceSelection(storage, "access")).toEqual(["transport"]);
  });

  it("fails safely when browser storage is unavailable", () => {
    const readStorage = { getItem: vi.fn(() => { throw new Error("blocked"); }) };
    const writeStorage = { setItem: vi.fn(() => { throw new Error("quota"); }) };
    const removeStorage = { removeItem: vi.fn(() => { throw new Error("blocked"); }) };

    expect(readAccessPreferenceSelection(readStorage, "access")).toEqual([]);
    expect(saveAccessPreferenceSelection(writeStorage, "access", ["easy_read"])).toBe(false);
    expect(clearAccessPreferenceSelection(removeStorage, "access")).toBe(false);
  });

  it("writes only normalized selections and clears saved state", () => {
    const storage = { setItem: vi.fn(), removeItem: vi.fn() };
    expect(saveAccessPreferenceSelection(storage, "access", ["support", "fake", "support"])).toBe(true);
    expect(storage.setItem).toHaveBeenCalledWith("access", '["support"]');
    expect(clearAccessPreferenceSelection(storage, "access")).toBe(true);
    expect(storage.removeItem).toHaveBeenCalledWith("access");
  });
});
