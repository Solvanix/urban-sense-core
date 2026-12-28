import { createRequire } from "node:module";
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { mkdir, readFile } from "node:fs/promises";
import { join } from "node:path";
const { chromium } = createRequire(import.meta.url)("playwright");
const base = process.env.SENSE_PREVIEW_URL ?? "http://127.0.0.1:4173";
const output = process.env.SENSE_QA_OUTPUT;
const storageKey = "sense-business-management-v1";
let browser;

before(async () => {
  browser = await chromium.launch({ headless: true });
  if (output) await mkdir(output, { recursive: true });
});
after(async () => { await browser?.close(); });
async function begin(page, name) {
  await page.goto(base + "/business-management");
  await page.getByRole("heading", { name: "مساعد تطوير المشروع والوصول إلى الأسواق" }).waitFor();
  await page.getByLabel("اسم الخطة أو المشروع").fill(name);
  await page.getByLabel("الدور المسؤول (مسمى وظيفي لا اسم شخص)").fill("مسؤول المشروع");
  await page.getByLabel("الغرض والنتيجة التي نريد تحقيقها").fill("خطة اختبار تجارية افتراضية");
}
async function fillProvider(page) {
  await page.getByLabel("مجال المشروع", { exact: true }).selectOption("apparel");
  await page.getByLabel("بلد الانطلاق", { exact: true }).selectOption("germany");
  await page.getByLabel("مرحلة المشروع", { exact: true }).selectOption("prototype");
  await page.getByRole("checkbox", { name: "فلسطين", exact: true }).check();
  await page.getByRole("checkbox", { name: "ألمانيا", exact: true }).check();
  await page.locator("summary").filter({ hasText: "أساسيات المشروع" }).click();
  await page.getByLabel("حالة التوثيق: حاجة العميل والشريحة").selectOption("documented");
  await page.getByLabel("مرجع أو ملاحظة: حاجة العميل والشريحة").fill("مرجع اختبار افتراضي فقط");
}
test("multi-market choices on the Arabic workbench, save and reopen, desktop and mobile", async () => {
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, acceptDownloads: true });
  try {
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    await begin(page, "مشروع تجريبي");
    await fillProvider(page);
    assert.match(await page.locator(".provider-next").innerText(), /1 من /);
    assert.match(await page.locator(".provider-fit").innerText(), /SENSE Commerce/);
    await page.getByLabel("اسم العرض للمراجعة").fill("علامة تجريبية");
    await page.getByLabel("وصف مختصر غير سري").fill("نموذج عرض تجاري افتراضي");
    await page.locator("summary").filter({ hasText: "بطاقة الإتاحة للمراجعة" }).click();
    await page.getByLabel("الإتاحة: وصف نصي واضح للمنتج").selectOption("reported-available");
    await page.getByLabel("تاريخ الملاحظة: وصف نصي واضح للمنتج").fill("2026-12-28");
    await page.getByRole("button", { name: "معاينة ملف المراجعة" }).click();
    const packet = JSON.parse(await page.locator(".provider-handoff pre").innerText());
    assert.equal(packet.publicationAuthorized, false);
    assert.equal(packet.state, "awaiting-human-review");
    assert.deepEqual(packet.accessibility.attributes[0], { id: "description", selfStatus: "reported-available", observedOn: "2026-12-28", source: "provider-self-report", reviewStatus: "not-reviewed" });
    assert(!JSON.stringify(packet).includes("مرجع اختبار افتراضي فقط"));
    const [reviewDownload] = await Promise.all([page.waitForEvent("download"), page.getByRole("button", { name: "تأكيد وتنزيل مسودة المراجعة" }).click()]);
    assert.deepEqual(JSON.parse(await readFile(await reviewDownload.path(), "utf8")), packet);
    await page.getByLabel("وصف مختصر غير سري").fill("وصف محدث للعرض التجريبي");
    assert.equal(await page.getByRole("button", { name: "تأكيد وتنزيل مسودة المراجعة" }).isEnabled(), false);
    if (output) await page.locator("section[aria-labelledby=provider-readiness-title]").screenshot({ path: join(output, "provider-desktop.png") });
    await page.getByRole("button", { name: "حفظ الخطة محلياً" }).click();
    assert.match(await page.locator(".biz-notice").innerText(), /حُفظت الخطة محلياً/);
    await page.reload();
    await page.getByRole("button", { name: "فتح وتعديل" }).click();
    assert.equal(await page.getByLabel("مجال المشروع", { exact: true }).inputValue(), "apparel");
    assert.equal(await page.getByLabel("بلد الانطلاق", { exact: true }).inputValue(), "germany");
    assert.equal(await page.getByLabel("اسم العرض للمراجعة").inputValue(), "علامة تجريبية");
    assert.equal(await page.getByLabel("وصف مختصر غير سري").inputValue(), "وصف محدث للعرض التجريبي");
    await page.locator("summary").filter({ hasText: "بطاقة الإتاحة للمراجعة" }).click();
    assert.equal(await page.getByLabel("الإتاحة: وصف نصي واضح للمنتج").inputValue(), "reported-available");
    assert.equal(await page.getByLabel("تاريخ الملاحظة: وصف نصي واضح للمنتج").inputValue(), "2026-12-28");
    assert.equal(await page.getByRole("checkbox", { name: "فلسطين", exact: true }).isChecked(), true);
    assert.equal(await page.getByRole("checkbox", { name: "ألمانيا", exact: true }).isChecked(), true);
    await page.locator("summary").filter({ hasText: "أساسيات المشروع" }).click();
    assert.equal(await page.getByLabel("مرجع أو ملاحظة: حاجة العميل والشريحة").inputValue(), "مرجع اختبار افتراضي فقط");
    await page.setViewportSize({ width: 390, height: 844 });
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), true, "mobile layout exceeds viewport");
    await page.getByLabel("مجال المشروع", { exact: true }).focus();
    await page.keyboard.press("Home");
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("Enter");
    assert.equal(await page.getByLabel("مجال المشروع", { exact: true }).inputValue(), "rural-tourism");
    assert.match(await page.locator(".provider-fit").innerText(), /SENSE Routes/);
    if (output) await page.locator("section[aria-labelledby=provider-readiness-title]").screenshot({ path: join(output, "provider-mobile.png") });
    assert.deepEqual(errors, []);
  } finally { await context.close(); }
});

test("failed writes retain provider notes and allow separate draft export", async () => {
  const context = await browser.newContext({ acceptDownloads: true });
  try {
    await context.addInitScript(({ key }) => {
      const original = Storage.prototype.setItem;
      Storage.prototype.setItem = function (name, value) {
        if (name === key) throw new Error("simulated quota");
        return original.call(this, name, value);
      };
    }, { key: storageKey });
    const page = await context.newPage();
    await begin(page, "مسودة عند فشل الحفظ");
    await fillProvider(page);
    await page.getByRole("button", { name: "حفظ الخطة محلياً" }).click();
    assert.match(await page.locator(".biz-notice").innerText(), /أبقينا بياناتك في النموذج/);
    assert.equal(await page.getByLabel("اسم الخطة أو المشروع").inputValue(), "مسودة عند فشل الحفظ");
    assert.equal(await page.getByLabel("مرجع أو ملاحظة: حاجة العميل والشريحة").inputValue(), "مرجع اختبار افتراضي فقط");
    const [download] = await Promise.all([
      page.waitForEvent("download"),
      page.getByRole("button", { name: "تصدير المسودة الحالية JSON" }).click()
    ]);
    const file = await download.path();
    assert(file);
    const data = JSON.parse(await readFile(file, "utf8"));
    assert.equal(data.scope, "SENSE unsaved local draft only");
    assert.equal(data.draft.providerReadiness.evidence["common:need"].note, "مرجع اختبار افتراضي فقط");
  } finally { await context.close(); }
});

test("invalid stored rows are not overwritten by a new plan", async () => {
  const context = await browser.newContext();
  try {
    await context.addInitScript(({ key }) => localStorage.setItem(key, "[null]"), { key: storageKey });
    const page = await context.newPage();
    await begin(page, "خطة يجب حمايتها");
    await page.getByRole("button", { name: "حفظ الخطة محلياً" }).click();
    assert.match(await page.locator(".biz-notice").innerText(), /لم نحفظ الخطة/);
    assert.equal(await page.getByLabel("اسم الخطة أو المشروع").inputValue(), "خطة يجب حمايتها");
    assert.equal(await page.evaluate(key => localStorage.getItem(key), storageKey), "[null]");
    assert.equal(await page.getByRole("button", { name: "تصدير الخطط JSON" }).isEnabled(), false);
  } finally { await context.close(); }
});

test("self-recorded safety evidence always remains pending human review", async () => {
  const context = await browser.newContext();
  try {
    const page = await context.newPage();
    await begin(page, "مشروع أخضر تجريبي");
    await page.getByLabel("مجال المشروع", { exact: true }).selectOption("biogas");
    await page.locator("summary").filter({ hasText: "الحلول الخضراء والبيوغاز" }).click();
    await page.getByLabel("حالة التوثيق: مراجعة السلامة والأدلة الفنية المؤهلة").selectOption("documented");
    await page.getByLabel("مرجع أو ملاحظة: مراجعة السلامة والأدلة الفنية المؤهلة").fill(".");
    assert.match(await page.locator(".provider-next").innerText(), /0 من /);
    await page.getByLabel("مرجع أو ملاحظة: مراجعة السلامة والأدلة الفنية المؤهلة").fill("مرجع مراجعة تجريبي");
    assert.match(await page.locator(".provider-next").innerText(), /1 من /);
    assert.match(await page.locator(".provider-review-required").innerText(), /مراجعة السلامة.*لم يتحقق منه مراجع/s);
  } finally { await context.close(); }
});
