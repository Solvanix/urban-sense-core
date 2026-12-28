// Opens the pages straight from disk with the network off, as a person trying the folder would.
// SENSE_PREVIEW_DIR points it at the packaged folder; by default it uses this source folder.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { createRequire } from "node:module";

const { chromium } = createRequire(import.meta.url)("playwright");
const root = process.env.SENSE_PREVIEW_DIR || path.dirname(fileURLToPath(import.meta.url));
const pageUrl = (name) => pathToFileURL(path.join(root, name)).href;
const shots = process.env.SENSE_QA_OUTPUT;
const launch = () => chromium.launch({ headless: true, ...(process.env.SENSE_CHROMIUM_PATH ? { executablePath: process.env.SENSE_CHROMIUM_PATH } : {}), args: ["--no-sandbox"] });
const dir = (page) => page.locator("html").getAttribute("dir");
const fits = (page) => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1);

async function open(browser, options = {}) {
  const context = await browser.newContext({ offline: true, viewport: { width: 1440, height: 900 }, ...options });
  const page = await context.newPage(), problems = [];
  page.on("pageerror", (error) => problems.push(error.message));
  page.on("requestfailed", (request) => problems.push("failed " + request.url()));
  page.on("request", (request) => { if (!/^(file|blob|data):/.test(request.url())) problems.push("remote " + request.url()); });
  return { context, page, problems };
}

test("entry page layout: desktop and phone, Arabic RTL and English LTR", async () => {
  const browser = await launch();
  try {
    if (shots) await fs.mkdir(shots, { recursive: true });
    for (const viewport of [{ width: 1440, height: 900 }, { width: 768, height: 1024 }, { width: 390, height: 844 }, { width: 320, height: 640 }]) {
      const { context, page, problems } = await open(browser, { viewport });
      await page.goto(pageUrl("index.html"));
      for (const lang of ["ar", "en"]) {
        if (lang === "en") await page.locator("#lang").click();
        assert.equal(await page.locator("html").getAttribute("lang"), lang);
        assert.equal(await dir(page), lang === "ar" ? "rtl" : "ltr");
        assert.equal(await fits(page), true, `${lang} ${viewport.width}: no sideways scroll`);
        const cards = await page.locator(".stage").evaluateAll((items) => items.map((item) => {
          const box = item.getBoundingClientRect();
          return { left: box.left, right: box.right, top: box.top, clipped: item.scrollWidth > item.clientWidth + 1 };
        }));
        assert.equal(cards.length, 3);
        assert.ok(cards.every((c) => !c.clipped && c.left >= 0 && c.right <= viewport.width));
        if (viewport.width > 820) assert.equal(cards[0].left > cards[2].left, lang === "ar", "first stage sits at the reading start");
        else assert.ok(cards[0].top < cards[1].top && cards[1].top < cards[2].top, "cards stack on small screens");
        for (const target of await page.locator("a:not(.skip), button").all()) {
          const box = await target.boundingBox();
          assert.ok(box.height >= 44, "touch target: " + await target.textContent());
        }
        if (shots) await page.screenshot({ path: path.join(shots, `entry-${lang}-${viewport.width}.png`), fullPage: true, animations: "disabled" });
      }
      assert.deepEqual(problems, []);
      await context.close();
    }
  } finally { await browser.close(); }
});

test("offline navigation: every local link resolves and keeps the chosen language", async () => {
  const browser = await launch();
  try {
    for (const lang of ["ar", "en"]) {
      const { context, page, problems } = await open(browser);
      const seen = new Set(), queue = [pageUrl("index.html") + "?lang=" + lang];
      while (queue.length) {
        const url = queue.shift();
        if (seen.has(url)) continue;
        seen.add(url);
        await fs.access(fileURLToPath(url.split(/[?#]/)[0]));
        await page.goto("about:blank");
        await page.goto(url);
        assert.equal(await page.locator("html").getAttribute("lang"), lang, url);
        const hash = new URL(url).hash;
        if (hash.startsWith("#stop=")) assert.equal(await page.locator("#detail").isVisible(), true, url);
        else if (hash) assert.equal(await page.locator(hash).count(), 1, url);
        queue.push(...await page.locator("a[href]").evaluateAll((links) => links.map((a) => a.href).filter((href) => href.startsWith("file:"))));
      }
      const pages = new Set([...seen].map((url) => path.basename(new URL(url).pathname)));
      assert.deepEqual([...pages].sort(), ["experience-passport.html", "field-guide.html", "index.html"]);
      assert.deepEqual(problems, []);
      await context.close();
    }

    const { context, page, problems } = await open(browser, { viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
    await page.goto(pageUrl("index.html"));
    await page.locator("#lang").click();
    await page.reload();
    assert.equal(await dir(page), "ltr", "language survives reload without storage");
    await page.locator('[data-stage="Explore"]').click();
    await page.locator("#stage-Explore").waitFor();
    assert.equal(await dir(page), "ltr");
    assert.ok(await page.locator("#stage-Explore").evaluate((e) => Math.abs(e.getBoundingClientRect().top) < 5), "stage is in view");
    await page.locator("#lang").click();
    await page.reload();
    assert.equal(await dir(page), "rtl", "a later choice in the guide wins over the link");
    await page.locator("a.wordmark").click();
    await page.locator(".stages").waitFor();
    assert.equal(await dir(page), "rtl");
    await page.locator('.actions a[href^="./experience-passport.html"]').click();
    await page.locator("#cards .card").first().waitFor();
    await page.locator("#lang").click();
    await page.locator("#cards a").first().click();
    await page.reload();
    assert.equal(await dir(page), "ltr");
    assert.equal(await page.locator("#detail").isVisible(), true);
    await page.locator('footer a[href^="./index.html"]').click();
    await page.locator(".stages").waitFor();
    assert.equal(await dir(page), "ltr");
    assert.deepEqual(problems, []);
    await context.close();
  } finally { await browser.close(); }
});

test("keyboard, reduced motion and no-JavaScript use", async () => {
  const browser = await launch();
  try {
    const { context, page } = await open(browser, { reducedMotion: "reduce" });
    await page.goto(pageUrl("index.html"));
    const focused = () => page.evaluate(() => document.activeElement.dataset.t || document.activeElement.id);
    const order = [];
    for (let i = 0; i < 17; i++) { await page.keyboard.press("Tab"); order.push(await focused()); }
    assert.deepEqual(order, ["skip", "navExplore", "navBuilder", "navPlan", "navPassport", "lang", "open", "passport", "findCategory", "findDuration", "findGo", "discoverGo", "exploreGo", "experienceGo", "planGo", "passGo", "sources"]);
    await page.locator('[data-t="discoverGo"]').focus();
    await page.keyboard.press("Shift+Tab");
    await page.keyboard.press("Tab");
    assert.equal(await page.evaluate(() => getComputedStyle(document.activeElement, "::after").outlineStyle), "solid");
    await page.locator("#lang").focus();
    await page.keyboard.press("Enter");
    assert.equal(await dir(page), "ltr");
    assert.equal(await focused(), "lang");
    await page.locator(".skip").focus();
    await page.keyboard.press("Enter");
    assert.equal(await focused(), "main");
    const motion = () => page.evaluate(() => [getComputedStyle(document.querySelector(".sun")).animationName, getComputedStyle(document.querySelector(".stage")).transitionDuration]);
    assert.deepEqual(await motion(), ["none", "0s"]);
    await page.emulateMedia({ reducedMotion: "no-preference" });
    assert.deepEqual(await motion(), ["rise", "0.18s, 0.18s, 0.18s"]);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.locator('[data-t="planGo"]').focus();
    await page.keyboard.press("Enter");
    await page.locator("#planList").waitFor({ state: "attached" });
    assert.match(page.url(), /field-guide\.html\?lang=en#itinerary$/);
    await context.close();

    const plain = await open(browser, { javaScriptEnabled: false });
    await plain.page.goto(pageUrl("index.html"));
    assert.equal(await plain.page.locator("h1").isVisible(), true);
    assert.equal(await plain.page.locator("#lang").isVisible(), false);
    assert.equal(await plain.page.locator("#finder").isVisible(), false);
    await plain.context.close();
  } finally { await browser.close(); }
});

test("accessibility answers are never stored or carried between pages", async () => {
  const browser = await launch();
  try {
    const { context, page, problems } = await open(browser);
    await page.goto(pageUrl("index.html"));
    assert.deepEqual(await page.evaluate(() => [localStorage.length, sessionStorage.length, document.cookie]), [0, 0, ""]);
    const legacy = '["حين تتكلم الحجارة"]';
    await page.evaluate((value) => localStorage.setItem("sense-routes-plan-v1", value), legacy);
    await page.locator('[data-t="planGo"]').click();
    assert.equal(await page.locator("#planList li").count(), 0, "an old home-page plan is not migrated");
    for (const input of await page.locator("#accessChoices input").all()) await input.check();
    await page.locator('[data-route="EIZ-ROUTE-001"]').click();
    const terms = await page.evaluate(() => GuideModel.accessQuestions.flatMap((q) => [q.id, q.ar, q.en]));
    assert.equal(terms.length, 21);
    const clean = async () => {
      const kept = await page.evaluate(() => JSON.stringify([{ ...localStorage }, { ...sessionStorage }, document.cookie, history.state, window.name, decodeURIComponent(location.href), [...document.links].map((a) => decodeURIComponent(a.href))]));
      for (const term of terms) assert.ok(!kept.includes(term), term);
    };
    await clean();
    await page.locator("a.wordmark").click();
    await page.locator(".stages").waitFor();
    await clean();
    await page.locator('[data-t="passGo"]').click();
    await page.locator("#cards .card").first().waitFor();
    await page.locator("#cards a").first().click();
    await page.locator("#save").click();
    await clean();
    const stored = await page.evaluate(() => ({ ...localStorage }));
    assert.equal(stored["sense-routes-plan-v1"], legacy, "the old plan is left untouched");
    delete stored["sense-routes-plan-v1"];
    assert.deepEqual(Object.fromEntries(Object.entries(stored).map(([key, value]) => [key, JSON.parse(value)])), {
      "sense.routes.field-guide.v1": { lang: "ar", selected: ["EIZ-ROUTE-001"], checks: [] },
      "sense-experience-passport-v1": { lang: "ar", saved: ["EIZ-PASSPORT-001"] },
    }, "only the plan, checklist, saved cards and language are stored");
    await page.locator('footer a[href^="./field-guide.html"]').click();
    await page.locator("#planList li").waitFor();
    assert.equal(await page.locator("#planList li").count(), 1, "the plan itself is kept");
    assert.equal(await page.locator("#accessChoices input:checked").count(), 0);
    assert.deepEqual(problems, []);
    await context.close();
  } finally { await browser.close(); }
});

test("entry finder really filters the catalogue, survives language switch and resets", async () => {
  const browser = await launch();
  try {
    const { context, page, problems } = await open(browser,{viewport:{width:390,height:844}});
    await page.goto(pageUrl("index.html"));
    await page.locator("#findCategory").selectOption("Story");
    await page.locator("#findDuration").selectOption("short");
    await page.locator("#findExperiences").click();
    assert.match(page.url(), /field-guide\.html\?lang=ar&category=Story&duration=short#experiences$/);
    assert.equal(await page.locator("#category").inputValue(), "Story");
    assert.equal(await page.locator("#duration").inputValue(), "short");
    assert.equal(await page.locator("#cards .route").count(), 1);
    assert.equal(await page.locator("#cards h3").textContent(), "مفتاح البيت القديم");
    await page.locator("#lang").click();
    assert.equal(await page.locator("#cards h3").textContent(), "The key to the old house");
    await page.reload();
    assert.equal(await page.locator("#cards .route").count(), 1);
    await page.locator("#resetFilters").click();
    assert.equal(await page.locator("#cards .route").count(), 6);
    await page.reload();
    assert.equal(await page.locator("#cards .route").count(), 6);
    await page.goto(pageUrl("field-guide.html")+"?lang=en&category=invalid&duration=invalid#experiences");
    assert.equal(await page.locator("#category").inputValue(), "all");
    assert.equal(await page.locator("#duration").inputValue(), "all");
    assert.equal(await page.locator("#cards .route").count(), 6);
    assert.deepEqual(problems, []);
    await context.close();
  } finally { await browser.close(); }
});
