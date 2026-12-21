import { describe, expect, it, vi } from "vitest";
import { clearProviderDraft, readProviderDraft, writeProviderDraft } from "../src/onboarding/providerDraftStorage.js";

const fallback = { brandName: "", languages: ["العربية"], publicListing: false };

describe("provider draft storage", () => {
  it("merges a stored draft with defaults", () => {
    expect(readProviderDraft({ getItem: () => '{"brandName":"SENSE"}' }, "draft", fallback))
      .toEqual({ ...fallback, brandName: "SENSE" });
  });

  it("returns defaults for malformed, non-object, or unavailable storage values", () => {
    expect(readProviderDraft({ getItem: () => "{" }, "draft", fallback)).toEqual(fallback);
    expect(readProviderDraft({ getItem: () => "[]" }, "draft", fallback)).toEqual(fallback);
    expect(readProviderDraft({ getItem: () => { throw new Error("blocked"); } }, "draft", fallback)).toEqual(fallback);
  });

  it("reports write and clear failures without throwing", () => {
    const storage = { setItem: vi.fn(), removeItem: vi.fn() };
    expect(writeProviderDraft(storage, "draft", { brandName: "SENSE" })).toBe(true);
    expect(storage.setItem).toHaveBeenCalledWith("draft", '{"brandName":"SENSE"}');
    expect(clearProviderDraft(storage, "draft")).toBe(true);

    expect(writeProviderDraft({ setItem: () => { throw new Error("quota"); } }, "draft", {})).toBe(false);
    expect(clearProviderDraft({ removeItem: () => { throw new Error("blocked"); } }, "draft")).toBe(false);
  });
});
