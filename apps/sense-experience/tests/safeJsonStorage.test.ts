import { describe, expect, it, vi } from "vitest";
import { readJsonArray, writeJson } from "../src/storage/safeJsonStorage.js";

describe("safe JSON storage helpers", () => {
  it("reads arrays and rejects non-array or malformed values", () => {
    expect(readJsonArray<string>({ getItem: () => '["a","b"]' }, "key")).toEqual(["a", "b"]);
    expect(readJsonArray<string>({ getItem: () => '{"a":1}' }, "key")).toEqual([]);
    expect(readJsonArray<string>({ getItem: () => "{" }, "key")).toEqual([]);
    expect(readJsonArray<string>({ getItem: () => null }, "key")).toEqual([]);
  });

  it("returns an empty array when storage access throws", () => {
    const storage = { getItem: vi.fn(() => { throw new Error("blocked"); }) };
    expect(readJsonArray(storage, "key")).toEqual([]);
  });

  it("writes JSON and reports storage failures without throwing", () => {
    const storage = { setItem: vi.fn() };
    expect(writeJson(storage, "key", [{ id: "one" }])).toBe(true);
    expect(storage.setItem).toHaveBeenCalledWith("key", '[{"id":"one"}]');

    const blocked = { setItem: vi.fn(() => { throw new Error("quota"); }) };
    expect(writeJson(blocked, "key", [])).toBe(false);
  });
});
