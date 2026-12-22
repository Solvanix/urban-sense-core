import { describe, expect, it, vi } from "vitest";
import { readJsonArray, readJsonArrayResult, writeJson } from "../src/storage/safeJsonStorage.js";

describe("safe JSON storage helpers", () => {
  it("reads arrays and rejects non-array or malformed values", () => {
    expect(readJsonArray<string>({ getItem: () => '["a","b"]' }, "key")).toEqual(["a", "b"]);
    expect(readJsonArray<string>({ getItem: () => '{"a":1}' }, "key")).toEqual([]);
    expect(readJsonArray<string>({ getItem: () => "{" }, "key")).toEqual([]);
    expect(readJsonArray<string>({ getItem: () => null }, "key")).toEqual([]);
  });

  it("distinguishes missing, valid, invalid and unavailable storage", () => {
    expect(readJsonArrayResult<string>({ getItem: () => null }, "key").status).toBe("missing");
    expect(readJsonArrayResult<string>({ getItem: () => '["ok"]' }, "key")).toEqual({ value: ["ok"], status: "ok" });
    expect(readJsonArrayResult<string>({ getItem: () => "{" }, "key").status).toBe("invalid");
    const blocked = { getItem: vi.fn(() => { throw new Error("blocked"); }) };
    expect(readJsonArrayResult(blocked, "key")).toEqual({ value: [], status: "unavailable" });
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
    expect(writeJson({ setItem: vi.fn() }, "key", undefined)).toBe(false);
  });
});
