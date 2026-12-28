import { createRequire } from "node:module";
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { join } from "node:path";
const { chromium } = createRequire(import.meta.url)("playwright");
const base = process.env.SENSE_WORKSPACE_PREVIEW_URL ?? "http://127.0.0.1:4174";
const output = process.env.SENSE_QA_OUTPUT;

test("isolated product preview: metrics, actual local file reading and four workspaces", async () => {
  const browser = await chromium.launch({headless:true});
  const page = await browser.newPage({viewport:{width:1280,height:900}});
  const errors=[], requests=[];
  page.on("pageerror", error=>errors.push(error.message));
  page.on("request", req=>requests.push(req.url()));
  try {
    await page.goto(base + "/");
    await page.getByRole("heading",{name:"مساعد تطوير المشروع والوصول إلى الأسواق"}).waitFor();
    const nav = page.getByRole("navigation",{name:"أدوات المعاينة"});
    const budget = page.getByRole("region",{name:"ملخص الميزانية والسيولة"});
    assert.equal(await budget.locator(".workspace-primary-metric").count(),1);
    assert.equal(await budget.locator(".workspace-secondary-metric").count(),3);
    const major=await budget.locator(".workspace-primary-metric dd").evaluate(el=>parseFloat(getComputedStyle(el).fontSize));
    const minor=await budget.locator(".workspace-secondary-metric dd").first().evaluate(el=>parseFloat(getComputedStyle(el).fontSize));
    assert(major>minor);
    assert.match(await budget.locator(".workspace-primary-metric dd").evaluate(el=>getComputedStyle(el).fontVariantNumeric), /tabular-nums/);
    if(output) { await mkdir(output,{recursive:true}); await budget.screenshot({path:join(output,"budget-metric-desktop.png")}); }
    const input=page.getByLabel("اختيار ملفات المشروع للفحص المحلي");
    await input.setInputFiles([
      {name:"sample.json",mimeType:"application/json",buffer:Buffer.from('{"example":true}')},
      {name:"empty.pdf",mimeType:"application/pdf",buffer:Buffer.alloc(0)},
      {name:"unsupported.exe",mimeType:"application/octet-stream",buffer:Buffer.from("test only")}
    ]);
    const ready=page.locator(".workspace-file").filter({hasText:"sample.json"});
    await ready.getByText("تمت القراءة محلياً؛ لم يُرفع الملف أو يُحفظ.").waitFor();
    assert.match(await ready.innerText(),/100%/);
    assert.match(await page.locator(".workspace-file").filter({hasText:"empty.pdf"}).innerText(),/الملف فارغ/);
    assert.match(await page.locator(".workspace-file").filter({hasText:"unsupported.exe"}).innerText(),/نوع غير مدعوم/);
    assert.equal(await page.locator(".workspace-file").count(),3);
    if(output) await page.locator(".workspace-file-panel").screenshot({path:join(output,"file-feedback-desktop.png")});
    await page.getByRole("button",{name:"إزالة sample.json"}).click();
    assert.equal(await page.locator(".workspace-file").count(),2);
    await page.setViewportSize({width:390,height:844});
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true);
    if(output) await page.locator(".workspace-file-panel").screenshot({path:join(output,"file-feedback-mobile.png")});
    await nav.getByRole("button",{name:"التسويق 360°",exact:true}).click();
    const campaign=page.getByRole("region",{name:"مؤشرات الحملة"});
    await campaign.waitFor();
    assert.match(await campaign.innerText(),/الفترة غير محددة/);
    await page.getByLabel("بداية فترة الحملة (اختياري)").fill("2027-01-01");
    await page.getByLabel("نهاية فترة الحملة (اختياري)").fill("2027-01-31");
    assert.match(await campaign.innerText(),/2027-01-01.*2027-01-31/);
    await page.getByLabel("إجمالي الميزانية المخططة").fill("100");
    await page.getByLabel("الإيراد المنسوب للحملة").fill("150");
    assert.match(await campaign.locator(".workspace-primary-metric dd").innerText(),/50%/);
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true);
    await nav.getByRole("button",{name:"اختبار السوق",exact:true}).click();
    await page.getByRole("region",{name:"خطط الاختبار",exact:true}).waitFor();
    await nav.getByRole("button",{name:"إدارة الوجهة",exact:true}).click();
    const destination=page.getByRole("region",{name:"حالة سجل الوجهة"});
    await destination.waitFor();
    assert.match(await destination.locator(".workspace-primary-metric").innerText(),/بانتظار التحقق/);
    assert.match(await destination.innerText(),/لا تمثل معالم معتمدة/);
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true);
    assert.deepEqual(errors,[]);
    assert(requests.every(url=>url.startsWith(base)||url.startsWith("data:")),JSON.stringify(requests));
  } finally { await browser.close(); }
});
