import { describe, expect, it } from "vitest";
import {
  defaultAccessibilityPreferences,
  normalizeAccessibilityPreferences,
  readAccessibilityPreferences,
  writeAccessibilityPreferences
} from "../src/accessibility/preferences.js";

describe("accessibility preferences", () => {
  it("uses safe defaults for missing or invalid preference values", () => {
    expect(normalizeAccessibilityPreferences(null)).toEqual(defaultAccessibilityPreferences);
    expect(normalizeAccessibilityPreferences({ fontScale: "unsupported" as "normal", highContrast: 1 as unknown as boolean })).toEqual({ fontScale: "normal", highContrast: true, reduceMotion: false, readingMode: false });
  });

  it("retains supported visual preferences", () => {
    expect(normalizeAccessibilityPreferences({ fontScale: "xlarge", highContrast: true, reduceMotion: true, readingMode: true })).toEqual({ fontScale: "xlarge", highContrast: true, reduceMotion: true, readingMode: true });
  });

  it("loads saved preferences and falls back for malformed or blocked storage", () => {
    const saved = { fontScale: "large", highContrast: true, reduceMotion: false, readingMode: true };
    const storage = { getItem: () => JSON.stringify(saved) };
    expect(readAccessibilityPreferences(storage, "prefs")).toEqual(saved);
    expect(readAccessibilityPreferences({ getItem: () => "{" }, "prefs")).toEqual(defaultAccessibilityPreferences);
    expect(readAccessibilityPreferences({ getItem: () => { throw new Error("storage blocked"); } }, "prefs")).toEqual(defaultAccessibilityPreferences);
  });

  it("reports blocked writes without throwing", () => {
    const savedValues = new Map<string, string>();
    const storage = { setItem: (key: string, value: string) => { savedValues.set(key, value); } };
    const preferences = { fontScale: "large" as const, highContrast: true, reduceMotion: true, readingMode: false };
    expect(writeAccessibilityPreferences(storage, "prefs", preferences)).toBe(true);
    expect(JSON.parse(savedValues.get("prefs") ?? "null")).toEqual(preferences);
    expect(writeAccessibilityPreferences({ setItem: () => { throw new Error("quota exceeded"); } }, "prefs", preferences)).toBe(false);
  });
});
