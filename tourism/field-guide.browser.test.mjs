import test from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const { chromium } = createRequire(import.meta.url)("playwright");
const root = path.dirname(fileURLToPath(import.meta.url));
const types = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".json": "application/json", ".jpg": "image/jpeg" };
const server = http.createServer(async (request, response) => {
  try {
    const url = new URL(request.url, "http://127.0.0.1");
    const filename = path.resolve(root, "." + decodeURIComponent(url.pathname));
    if (!filename.startsWith(root + path.sep)) { response.writeHead(403).end(); return; }
    const data = await fs.readFile(filename);
    response.writeHead(200, { "Content-Type": types[path.extname(filename)] || "application/octet-stream" }).end(data);
  } catch { response.writeHead(404).end(); }
});
const snapshotDir = process.env.SENSE_QA_OUTPUT;
const value = (page, selector) => page.locator(selector).textContent();

test("SENSE Routes field guide — real Chromium desktop/mobile and blocked storage", async () => {
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const base = "http://127.0.0.1:" + server.address().port;
  let browser;
  try {
    browser = await chromium.launch({ headless: true, ...(process.env.SENSE_CHROMIUM_PATH ? { executablePath: process.env.SENSE_CHROMIUM_PATH } : {}), args: ['--no-sandbox'] });
    if (snapshotDir) await fs.mkdir(snapshotDir, { recursive: true });
    for (const viewport of [{width: 1440,height: 900}, {width: 390,height: 844}]) {
      const context = await browser.newContext({ viewport, acceptDownloads: true });
      try {
        const page = await context.newPage();
        const errors = [];
        page.on("pageerror", (error) => errors.push(error.message));
        await page.goto(base + "/index.html");
        await page.locator('.actions a[href^="./field-guide.html"]').click();
        await page.waitForSelector(".route");
        assert.equal(await page.locator(".route").count(), 6);
        assert.equal(await page.locator("html").getAttribute("dir"), "rtl");
        assert.match(await value(page, "#reviewDate"), /2026-09-15.*ليس تحققًا ميدانيًا/);
        assert.equal(await page.locator("svg.hero-image").isVisible(), true);
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), true);
        if (snapshotDir) await page.screenshot({ path: path.join(snapshotDir, "guide-ar-" + viewport.width + ".png"), fullPage: true });
        if (viewport.width <= 540) {
          const cards=page.locator('#cards');
          assert.equal(await page.locator('#railControls').isVisible(), true);
          assert.equal(await page.locator('#railPrevious').isDisabled(), true);
          assert.equal(await page.locator('#railNext').isEnabled(), true);
          assert.ok(await cards.evaluate(el=>el.scrollWidth>el.clientWidth));
          const peek=await cards.evaluate(el=>{const box=el.getBoundingClientRect(),second=el.children[1].getBoundingClientRect();return Math.max(0,Math.min(box.right,second.right)-Math.max(box.left,second.left))});
          assert.ok(peek>=24&&peek<=80,'next card visibly peeks');
          await page.locator('#railNext').click();
          await page.waitForFunction(()=>Math.abs(document.querySelector('#cards').scrollLeft)>100);
          await page.waitForFunction(()=>!document.querySelector('#railPrevious').disabled);
          await page.locator('#railList').click();
          assert.equal(await page.locator('#railList').getAttribute('aria-pressed'),'true');
          assert.equal(await cards.evaluate(el=>el.scrollWidth<=el.clientWidth+1),true);
          assert.equal(await page.locator('#railNext').isDisabled(),true);
          await page.locator('#railList').click();
          assert.equal(await page.locator('#railList').getAttribute('aria-pressed'),'false');
          await page.locator('#lang').click();
          assert.equal(await page.locator('html').getAttribute('dir'),'ltr');
          assert.equal(await page.locator('#railNext').textContent(),'Next');
          await page.locator('#railNext').click();
          await page.waitForFunction(()=>document.querySelector('#cards').scrollLeft>100);
          await page.locator('#lang').click();
        } else {
          assert.equal(await page.locator('#railControls').isVisible(),false);
        }
        await page.selectOption("#duration", "short");
        assert.equal(await page.locator(".route").count(), 2);
        await page.locator(".route button").first().click();
        assert.equal(await value(page, "#totalStops"), "1");
        assert.match(await value(page, "#selectionMessage"), /أُضيفت إلى خطتك/);
        assert.equal(await page.locator("#selectionFeedback").isVisible(), true);
        assert.equal(await page.locator(".route.motion-confirm").count(), 1);
        assert.equal(await page.locator("#planList li.motion-confirm").count(), 1);
        await page.locator("#lang").click();
        assert.equal(await page.locator("#selectionFeedback").isVisible(), false);
        assert.equal(await page.locator("html").getAttribute("dir"), "ltr");
        assert.match(await value(page, "#reviewDate"), /Editorial content review: 2026-09-15.*does not confirm current field access/);
        assert.equal(await page.locator(".route").count(), 2);
        assert.equal(await value(page, "#totalStops"), "1");
        assert.equal(await page.locator("#accessChoices input").count(), 7);
        await page.getByLabel("Alternative communication").check();
        assert.match(await value(page, "#accessList"), /Alternative communication.*Unknown — needs verification/);
        await page.locator("#lang").click();
        assert.equal(await page.getByLabel("وسائل تواصل بديلة").isChecked(), true);
        assert.match(await value(page, "#accessList"), /غير معروف/);
        await page.locator("#lang").click();
        assert.equal(await page.getByLabel("Alternative communication").isChecked(), true);
        await page.selectOption("#journeyTime", "120");
        await page.selectOption("#journeyGoal", "learning");
        assert.match(await value(page, "#journeySummary"), /75 min/);
        assert.match(await value(page, "#journeySuggestion"), /Draw your human map/);
        await page.locator("#journeyAdd").click();
        assert.equal(await value(page, "#totalStops"), "2");
        assert.match(await value(page, "#selectionMessage"), /Draw your human map.*added to your itinerary/);
        assert.match(await value(page, "#journeySummary"), /15 min/);
        assert.equal(await page.locator("#journeyAdd").isVisible(), false);
        await page.locator("#planList button").last().click();
        assert.equal(await value(page, "#totalStops"), "1");
        assert.match(await value(page, "#selectionMessage"), /removed from your itinerary/);
        await page.locator("#dismissFeedback").click();
        assert.equal(await page.locator("#selectionFeedback").isVisible(), false);
        await page.locator("#checklist input").first().check();
        assert.equal(await value(page, "#checkCount"), "1 / 6");
        const downloadPromise = page.waitForEvent("download");
        await page.locator("#export").click();
        const download = await downloadPromise;
        const exported = await fs.readFile(await download.path(), "utf8");
        assert.match(exported, /draft itinerary/i);
        assert.match(exported, /Editorial content review: 2026-09-15.*does not confirm current field access/);
        assert.match(exported, /1\/6/);
        assert.match(exported, /Intended cultural and learning value/);
        assert.doesNotMatch(exported, /Alternative communication|accessibility questions/i);
        await page.emulateMedia({media:"print"});
        assert.equal(await page.locator(".access-questions").isVisible(), false);
        await page.emulateMedia({media:"screen"});
        await page.reload();
        assert.equal(await page.getByLabel("Alternative communication").isChecked(), false);
        assert.equal(await value(page, "#totalStops"), "1");
        assert.equal(await value(page, "#checkCount"), "1 / 6");
        const pdf = await page.pdf({ printBackground: false });
        assert.ok(pdf.length > 5000);
        if (snapshotDir) await fs.writeFile(path.join(snapshotDir, "guide-print-" + viewport.width + ".pdf"), pdf);
        await page.locator("#clear").click();
        assert.equal(await value(page, "#totalStops"), "0");
        assert.equal(await value(page, "#checkCount"), "0 / 6");
        await page.reload();
        assert.equal(await value(page, "#checkCount"), "0 / 6");
        await page.locator(".route details").first().locator("summary").click();
        assert.ok(await page.locator(".route details").first().locator("a").count() > 0);
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), true);
        assert.deepEqual(errors, []);
      } finally { await context.close(); }
    }
    const context = await browser.newContext({viewport:{width:390,height:844},reducedMotion:"reduce"});
    try {
      await context.addInitScript(() => Object.defineProperty(window, "localStorage", {get(){throw new Error("blocked storage");}}));
      const page = await context.newPage();
      await page.goto(base + "/field-guide.html");
      await page.locator(".route button").first().click();
      assert.equal(await value(page, "#totalStops"), "1");
      assert.equal(await page.locator("#storageNotice").isVisible(), true);
      assert.match(await value(page, "#selectionMessage"), /لم تُحفظ على الجهاز/);
      assert.equal(await page.locator(".route.motion-confirm").evaluate(el=>getComputedStyle(el).animationName), "none");
      await page.locator("#lang").click();
      assert.match(await value(page, "#storageNotice"), /Storage is unavailable/);
    } finally { await context.close(); }
    const offlineContext = await browser.newContext({ offline: true });
    try {
      const page = await offlineContext.newPage();
      await page.goto(new URL("./field-guide.html", import.meta.url).href);
      assert.equal(await page.locator(".route").count(), 6);
      assert.equal(await page.locator("svg.hero-image").isVisible(), true);
      await page.locator(".route button").first().click();
      assert.equal(await value(page, "#totalStops"), "1");
    } finally { await offlineContext.close(); }
  } finally {
    if (browser) await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
});

test("SENSE Routes plan builder — parts, order, durations, language and accessibility privacy", async () => {
  const guide = new URL("./field-guide.html", import.meta.url).href;
  const browser = await chromium.launch({ headless: true, ...(process.env.SENSE_CHROMIUM_PATH ? { executablePath: process.env.SENSE_CHROMIUM_PATH } : {}), args: ['--no-sandbox'] });
  try {
    if (snapshotDir) await fs.mkdir(snapshotDir, { recursive: true });
    for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }, { width: 320, height: 640 }]) {
      const context = await browser.newContext({ viewport, acceptDownloads: true });
      try {
        const page = await context.newPage();
        const errors = [], requests = [];
        page.on("pageerror", (error) => errors.push(error.message));
        page.on("request", (request) => { if (!/^(file|blob|data):/.test(request.url())) requests.push(request.url()); });
        const part = (id, kind) => page.locator(`[data-part="EIZ-ROUTE-00${id}:${kind}"]`);
        const open = (id) => page.locator("#builder details", { has: part(id, "story") }).locator("summary").click();
        const order = () => page.locator("#planList li").evaluateAll((rows) => rows.map((row) => row.dataset.planKey.replace("EIZ-ROUTE-00", "")));
        const fits = () => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1);
        await page.goto(guide);
        assert.equal(await page.locator("#empty").isVisible(), true);
        assert.equal(await page.locator("#export").isDisabled(), true);
        assert.equal(await page.locator("#unknownTime").isVisible(), false);
        assert.deepEqual(await page.locator("#builderStages h3").allTextContents(), ["1. Discover · اكتشف", "2. Explore · استكشف", "3. Experience · عش التجربة"]);

        for (const id of [2, 1, 3]) await open(id);
        await part(2, "story").click();
        assert.equal(await page.evaluate(() => document.activeElement.dataset.part), "EIZ-ROUTE-002:story");
        await part(1, "activity").click();
        assert.deepEqual(await order(), ["2:story", "1:activity"]);
        assert.equal(await value(page, "#totalMinutes"), "غير معروفة");
        assert.match(await value(page, "#unknownTime"), /2$/);
        assert.match(await value(page, "#planList li:first-child"), /القصة.*غير مسجّلة.*يحتاج تأكيدًا محليًا/);
        await page.locator('[data-route="EIZ-ROUTE-003"]').click();
        assert.equal(await value(page, "#totalMinutes"), "60");
        assert.equal(await part(3, "story").isDisabled(), true);
        assert.equal(await fits(), true);
        if (snapshotDir) for (const [id, name] of [["#builder", "builder"], ["#itinerary", "plan"]]) await page.locator(id).screenshot({ path: path.join(snapshotDir, name + "-ar-" + viewport.width + ".png") });

        const row = page.locator('[data-plan-key="EIZ-ROUTE-003"]');
        await row.locator('[data-move="-1"]').focus();
        await page.keyboard.press("Enter");
        assert.deepEqual(await order(), ["2:story", "3", "1:activity"]);
        assert.match(await value(page, "#live"), /الموضع 2 من 3/);
        await page.keyboard.press("Enter");
        assert.deepEqual(await order(), ["3", "2:story", "1:activity"]);
        assert.equal(await row.locator('[data-move="-1"]').isDisabled(), true);
        assert.equal(await page.evaluate(() => document.activeElement.dataset.move), "1");
        const box = await row.locator('[data-move="1"]').boundingBox();
        assert.ok(box.width >= 44 && box.height >= 44);

        await page.locator("#lang").click();
        assert.equal(await page.locator("html").getAttribute("dir"), "ltr");
        assert.deepEqual(await order(), ["3", "2:story", "1:activity"]);
        assert.match(await value(page, "#planList"), /The key to the old house — Story.*no recorded duration/);
        assert.match(await value(page, "#journeySummary"), /excludes parts with no recorded duration: 2/);
        assert.equal(await fits(), true);
        if (snapshotDir) for (const [id, name] of [["#builder", "builder"], ["#itinerary", "plan"]]) await page.locator(id).screenshot({ path: path.join(snapshotDir, name + "-en-" + viewport.width + ".png") });

        for (const input of await page.locator("#accessChoices input").all()) await input.check();
        await part(1, "activity").click();
        await part(1, "activity").click();
        const stored = await page.evaluate(() => ({ local: { ...localStorage }, session: { ...sessionStorage }, cookie: document.cookie, hash: location.hash + location.search }));
        assert.deepEqual(Object.keys(stored.local), ["sense.routes.field-guide.v1"]);
        assert.deepEqual(JSON.parse(stored.local["sense.routes.field-guide.v1"]), { lang: "en", selected: ["EIZ-ROUTE-003", "EIZ-ROUTE-002:story", "EIZ-ROUTE-001:activity"], checks: [] });
        assert.deepEqual([stored.session, stored.cookie, stored.hash], [{}, "", ""]);
        const questions = await page.evaluate(() => GuideModel.accessQuestions.flatMap((q) => [q.id, q.ar, q.en]));
        const [download] = await Promise.all([page.waitForEvent("download"), page.locator("#export").click()]);
        const exported = await fs.readFile(await download.path(), "utf8");
        for (const question of questions) assert.ok(!exported.includes(question), question);
        assert.match(exported, /plan items: 3\nestimated minutes \(excluding travel\): 60\nParts with no recorded duration, not in the total: 2/);
        assert.ok(exported.indexOf("Draw your human map") < exported.indexOf("The key to the old house — Story"));
        assert.doesNotMatch(exported, /undefined|null|NaN/);
        await page.emulateMedia({ media: "print" });
        assert.equal(await page.locator("#builder").isVisible(), false);
        assert.equal(await page.locator(".access-questions").isVisible(), false);
        assert.equal(await page.locator("#planList .item").count(), 3);
        await page.emulateMedia({ media: "screen" });

        await page.reload();
        assert.deepEqual(await order(), ["3", "2:story", "1:activity"]);
        assert.equal(await page.locator("#accessChoices input:checked").count(), 0);
        await page.locator('[data-route="EIZ-ROUTE-001"]').click();
        assert.deepEqual(await order(), ["3", "2:story", "1"]);
        assert.equal(await value(page, "#totalMinutes"), "150");
        while (await page.locator("#planList li").count()) await page.locator("#planList li").first().locator("button").last().click();
        assert.equal(await page.locator("#empty").isVisible(), true);
        assert.equal(await page.locator("#export").isDisabled(), true);
        assert.equal(await value(page, "#totalMinutes"), "0");
        assert.deepEqual(errors, []);
        assert.deepEqual(requests, []);
      } finally { await context.close(); }
    }
  } finally { await browser.close(); }
});
