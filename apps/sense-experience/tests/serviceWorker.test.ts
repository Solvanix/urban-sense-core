import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import vm from "node:vm";

describe("SENSE Experience service worker cache retirement", () => {
  it("never intercepts fetches and removes only the legacy SENSE shell caches", async () => {
    const script = readFileSync(new URL("../public/service-worker.js", import.meta.url), "utf8");
    const handlers = new Map<string, (event: { waitUntil: (task: Promise<unknown>) => void }) => void>();
    const removed: string[] = [];
    let claimed = false;
    let skipped = false;
    vm.runInNewContext(script, {
      self: {
        addEventListener: (type: string, fn: (event: { waitUntil: (task: Promise<unknown>) => void }) => void) => handlers.set(type, fn),
        skipWaiting: async () => { skipped = true; },
        clients: { claim: async () => { claimed = true; } }
      },
      caches: {
        keys: async () => ["sense-experience-shell-v1", "sense-experience-shell-v2", "other-app"],
        delete: async (key: string) => { removed.push(key); return true; }
      }
    });
    expect(handlers.has("fetch")).toBe(false);
    let pending: Promise<unknown> = Promise.resolve();
    const event = { waitUntil: (task: Promise<unknown>) => { pending = task; } };
    handlers.get("install")!(event);
    await pending;
    handlers.get("activate")!(event);
    await pending;
    expect(skipped).toBe(true);
    expect(claimed).toBe(true);
    expect(removed).toEqual(["sense-experience-shell-v1", "sense-experience-shell-v2"]);
  });
});
