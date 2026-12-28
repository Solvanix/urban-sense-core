import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import vm from "node:vm";

// Synthetic data only: the origin, session labels and responses below are invented.
const origin = "https://sense.invalid";
const currentWorker = readFileSync(new URL("../public/service-worker.js", import.meta.url), "utf8");

// The caching behavior of the retired v2 worker. It is kept as a positive control, so these
// tests are shown to detect the leak and the stale shell rather than passing vacuously.
const retiredWorker = `
const cacheName = "sense-experience-shell-v2";
self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(cacheName).then((cache) => cache.addAll(["/", "/manifest.webmanifest"])).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));
self.addEventListener("fetch", (event) => {
  event.respondWith(caches.match(event.request).then((cached) => cached ?? fetch(event.request).then((response) => {
    if (response.ok) {
      const copy = response.clone();
      void caches.open(cacheName).then((cache) => cache.put(event.request, copy));
    }
    return response;
  })));
});`;

type WorkerEvent = { request?: Request; waitUntil: (task: Promise<unknown>) => void; respondWith: (response: Promise<Response>) => void };

function createBrowser() {
  const stores = new Map<string, Map<string, Response>>();
  const state = { session: null as string | null, build: "build-1", online: true };
  let handlers = new Map<string, (event: WorkerEvent) => void>();
  const toUrl = (input: Request | string) => new URL(typeof input === "string" ? input : input.url, origin).href;

  async function network(input: Request | string): Promise<Response> {
    if (!state.online) throw new TypeError("Failed to fetch");
    const { pathname } = new URL(toUrl(input));
    if (pathname.startsWith("/api/")) {
      return state.session ? new Response(`private:${state.session}`) : new Response("unauthorized", { status: 401 });
    }
    return new Response(`${state.build}:${pathname}`);
  }

  const caches = {
    keys: async () => [...stores.keys()],
    delete: async (name: string) => stores.delete(name),
    match: async (request: Request | string) => {
      for (const store of stores.values()) {
        const hit = store.get(toUrl(request));
        if (hit) return hit.clone();
      }
      return undefined;
    },
    open: async (name: string) => {
      const store = stores.get(name) ?? new Map<string, Response>();
      stores.set(name, store);
      return {
        put: async (request: Request | string, response: Response) => { store.set(toUrl(request), response); },
        addAll: async (paths: string[]) => { for (const path of paths) store.set(toUrl(path), await network(path)); }
      };
    }
  };

  async function dispatch(type: string, request?: Request) {
    const tasks: Promise<unknown>[] = [];
    let answer: Promise<Response> | undefined;
    handlers.get(type)?.({ request, waitUntil: (task) => { tasks.push(task); }, respondWith: (response) => { answer = response; } });
    await Promise.all(tasks);
    return answer;
  }

  return {
    state,
    caches,
    async installWorker(script: string) {
      handlers = new Map();
      vm.runInNewContext(script, {
        self: {
          location: { origin },
          addEventListener: (type: string, handler: (event: WorkerEvent) => void) => handlers.set(type, handler),
          skipWaiting: async () => undefined,
          clients: { claim: async () => undefined }
        },
        caches, fetch: network, URL, Request, Response
      });
      await dispatch("install");
      await dispatch("activate");
    },
    // As in a browser: the worker answers only if it calls respondWith, otherwise the network does.
    async load(path: string) {
      const request = new Request(new URL(path, origin));
      const response = await ((await dispatch("fetch", request)) ?? network(request));
      const body = await response.text();
      await new Promise((resolve) => setTimeout(resolve, 0)); // let background cache writes settle
      return body;
    }
  };
}

const privatePath = "/api/trpc/reviewer.synthetic";
const publicPaths = ["/", "/manifest.webmanifest", "/media/hero.jpg"];

describe("SENSE Experience service worker isolation", () => {
  it("detects the session leak and stale shell of the retired worker (positive control)", async () => {
    const browser = createBrowser();
    await browser.installWorker(retiredWorker);
    browser.state.session = "synthetic-a";
    await browser.load(privatePath);
    browser.state.session = "synthetic-b";
    expect(await browser.load(privatePath)).toBe("private:synthetic-a");
    browser.state.build = "build-2";
    expect(await browser.load("/")).toBe("build-1:/");
  });

  it("never replays a response after a session switch or sign-out, and stores nothing", async () => {
    const browser = createBrowser();
    await browser.installWorker(currentWorker);
    browser.state.session = "synthetic-a";
    expect(await browser.load(privatePath)).toBe("private:synthetic-a");
    browser.state.session = "synthetic-b";
    expect(await browser.load(privatePath)).toBe("private:synthetic-b");
    browser.state.session = null;
    expect(await browser.load(privatePath)).toBe("unauthorized");
    expect(await browser.caches.keys()).toEqual([]);
  });

  it("upgrades from the retired worker: purges its private entries, serves the new build, keeps other apps' caches", async () => {
    const browser = createBrowser();
    await browser.installWorker(retiredWorker);
    browser.state.session = "synthetic-a";
    await browser.load(privatePath);
    await (await browser.caches.open("other-app-v1")).put("/other", new Response("other app data"));

    browser.state.session = null;
    browser.state.build = "build-2";
    await browser.installWorker(currentWorker);

    expect(await browser.caches.keys()).toEqual(["other-app-v1"]);
    expect(await (await browser.caches.match("/other"))?.text()).toBe("other app data");
    expect(await browser.caches.match(privatePath)).toBeUndefined();
    expect(await browser.load(privatePath)).toBe("unauthorized");
    expect(await browser.load("/")).toBe("build-2:/");
  });

  // Offline support is intentionally absent (see README): public resources fail cleanly
  // rather than coming from an old build, and load again once the network returns.
  it("offline, serves neither stale public resources nor private data, then recovers", async () => {
    const browser = createBrowser();
    await browser.installWorker(currentWorker);
    browser.state.session = "synthetic-a";
    for (const path of [...publicPaths, privatePath]) await browser.load(path);

    browser.state.online = false;
    for (const path of [...publicPaths, privatePath]) await expect(browser.load(path)).rejects.toThrow("Failed to fetch");

    browser.state.online = true;
    browser.state.build = "build-2";
    for (const path of publicPaths) expect(await browser.load(path)).toBe(`build-2:${path}`);
  });
});
