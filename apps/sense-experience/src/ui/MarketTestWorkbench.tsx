import { WorkspaceMetrics } from "./WorkspaceMetrics.js";
import { useMemo, useState } from "react";
import { readJsonArray, writeJson } from "../storage/safeJsonStorage.js";

type TestStatus = "draft" | "running" | "observed" | "needs_revision";
type MarketTest = {
  id: string;
  product: string;
  segment: string;
  problem: string;
  hypothesis: string;
  offer: string;
  channel: string;
  sampleTarget: number;
  successMetric: string;
  successThreshold: string;
  evidence: string;
  observations: string;
  decision: "continue" | "revise" | "stop" | "";
  status: TestStatus;
  updatedAt: string;
};

const storageKey = "sense-market-test-workbench-v1";
const emptyTest: MarketTest = {
  id: "", product: "", segment: "", problem: "", hypothesis: "", offer: "",
  channel: "مقابلات قصيرة", sampleTarget: 5, successMetric: "عدد الأشخاص الذين يطلبون تجربة أو متابعة",
  successThreshold: "3 من 5", evidence: "", observations: "", decision: "", status: "draft", updatedAt: ""
};
const statusLabels: Record<TestStatus, string> = {
  draft: "مسودة", running: "قيد التجربة", observed: "تم تسجيل ملاحظات", needs_revision: "تحتاج مراجعة"
};

function readTests(): MarketTest[] {
  try { return readJsonArray<MarketTest>(window.localStorage, storageKey); }
  catch { return []; }
}

export function MarketTestWorkbench({ onNavigate }: { onNavigate: (href: string) => void }) {
  const [tests, setTests] = useState<MarketTest[]>(readTests);
  const [draft, setDraft] = useState<MarketTest>(emptyTest);
  const [message, setMessage] = useState("أنشئ فرضية قابلة للاختبار قبل بناء المنتج أو إنفاق ميزانية تسويقية.");
  const [showForm, setShowForm] = useState(true);
  const [search, setSearch] = useState("");

  const visible = useMemo(() => tests.filter((test) =>
    `${test.product} ${test.segment} ${test.hypothesis}`.toLowerCase().includes(search.toLowerCase())
  ), [tests, search]);

  function update<K extends keyof MarketTest>(key: K, value: MarketTest[K]) {
    setDraft((current) => ({ ...current, [key]: value }));
  }

  function persist(next: MarketTest[]): boolean {
    setTests(next);
    try { return writeJson(window.localStorage, storageKey, next); }
    catch { return false; }
  }

  function save() {
    if (!draft.product.trim() || !draft.segment.trim() || !draft.hypothesis.trim() || !draft.successMetric.trim()) {
      setMessage("أدخل اسم المنتج، الشريحة المستهدفة، الفرضية، ومؤشر النجاح على الأقل.");
      return;
    }
    const item: MarketTest = {
      ...draft,
      id: draft.id || `MT-${Date.now()}`,
      updatedAt: new Date().toISOString()
    };
    const stored = persist([item, ...tests.filter((test) => test.id !== item.id)]);
    setDraft(emptyTest);
    setShowForm(false);
    setMessage(stored
      ? "حُفظت خطة الاختبار محلياً على هذا الجهاز. لم تُرسل إلى عملاء أو إلى خادم."
      : "تم تحديث العرض الحالي، لكن تعذر الحفظ في تخزين المتصفح. صدّر الخطط قبل مغادرة الصفحة.");
  }

  function edit(test: MarketTest) {
    setDraft(test);
    setShowForm(true);
    setMessage("تعديل مسودة الاختبار المحددة.");
  }

  function remove(id: string) {
    const stored = persist(tests.filter((test) => test.id !== id));
    setMessage(stored
      ? "حُذفت خطة الاختبار من التخزين المحلي لهذا المتصفح."
      : "حُذفت من العرض الحالي، لكن تعذر تحديث التخزين المحلي.");
  }

  function exportTests() {
    const blob = new Blob([JSON.stringify({ schemaVersion: 1, scope: "SENSE / Al-Eizariya pilot", exportedAt: new Date().toISOString(), tests }, null, 2)], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "sense-market-tests.json";
    anchor.click();
    URL.revokeObjectURL(url);
  }

  return <main className="sense-workspace market-test-shell" dir="rtl" id="main-content">
    
    <header className="mt-nav"><strong>SENSE · MARKET TEST LAB</strong><button onClick={() => onNavigate("/")}>العودة للمنصة ↗</button></header>
    <section className="mt-wrap">
      
      <h1>مختبر اختبار المنتج السياحي</h1>
      <p className="mt-intro">حوّل فكرة التجربة إلى فرضية قابلة للاختبار. حدّد من لديه المشكلة، وما العرض الذي ستختبره، وما الدليل الذي سيجعلك تستمر أو تعدّل أو تتوقف.</p>
      <div className="mt-boundary"><b>حدود النسخة الحالية:</b> هذه أداة تخطيط وتسجيل محلية فقط. لا ترسل استبيانات، ولا تجمع بيانات زوار، ولا تثبت وجود طلب أو استعداد للدفع. لا تُدخل بيانات شخصية حساسة أو معلومات اتصال لأشخاص.</div>
      <WorkspaceMetrics title="خطط الاختبار" scope="القائمة الحالية · كل الحالات قبل تطبيق البحث" primary={{label:"إجمالي الخطط في القائمة",value:tests.length}} secondary={[
        {label:"قيد التجربة",value:tests.filter(t=>t.status==="running").length},
        {label:"نتائج مرصودة",value:tests.filter(t=>t.status==="observed").length},
        {label:"تحتاج مراجعة",value:tests.filter(t=>t.status==="needs_revision").length}
      ]}/>
      <div className="mt-actions">
        <button className="mt-button primary" onClick={() => { setDraft(emptyTest); setShowForm((value) => !value); }}>+ خطة اختبار جديدة</button>
        <button className="mt-button" onClick={exportTests}>تصدير خطط الاختبار JSON</button>
        <button className="mt-button" onClick={() => onNavigate("/استديو-التجربة")}>استديو تصميم التجارب</button>
      </div>
      {showForm && <section className="mt-form">
        <h2>{draft.id ? "تعديل خطة الاختبار" : "بناء فرضية الاختبار"}</h2>
        <div className="mt-grid">
          <label className="mt-field"><span>اسم المنتج أو التجربة</span><input value={draft.product} onChange={(e) => update("product", e.target.value)} placeholder="مثال: جولة الحكايات الحجرية" /></label>
          <label className="mt-field"><span>الشريحة المستهدفة</span><input value={draft.segment} onChange={(e) => update("segment", e.target.value)} placeholder="مثال: زوار مهتمون بالتراث" /></label>
          <label className="mt-field full"><span>المشكلة أو الحاجة المفترضة</span><textarea value={draft.problem} onChange={(e) => update("problem", e.target.value)} placeholder="ما الحاجة التي تريد التحقق منها؟" /></label>
          <label className="mt-field full"><span>الفرضية القابلة للاختبار</span><textarea value={draft.hypothesis} onChange={(e) => update("hypothesis", e.target.value)} placeholder="نعتقد أن [الشريحة] ستقوم بـ[سلوك قابل للملاحظة] لأن [سبب]." /></label>
          <label className="mt-field"><span>العرض أو النموذج الأولي</span><textarea value={draft.offer} onChange={(e) => update("offer", e.target.value)} placeholder="صف ما ستعرضه على المشاركين." /></label>
          <label className="mt-field"><span>قناة الاختبار</span><select value={draft.channel} onChange={(e) => update("channel", e.target.value)}><option>مقابلات قصيرة</option><option>نموذج اهتمام</option><option>صفحة هبوط تجريبية</option><option>عرض نموذج أولي</option><option>اختبار ميداني</option><option>قناة شريك</option></select></label>
          <label className="mt-field"><span>حجم العينة المستهدف</span><input type="number" min="1" max="500" value={draft.sampleTarget} onChange={(e) => update("sampleTarget", Math.max(1, Number(e.target.value) || 1))} /></label>
          <label className="mt-field"><span>مؤشر النجاح</span><input value={draft.successMetric} onChange={(e) => update("successMetric", e.target.value)} /></label>
          <label className="mt-field"><span>عتبة النجاح المسبقة</span><input value={draft.successThreshold} onChange={(e) => update("successThreshold", e.target.value)} placeholder="مثال: 3 من 5 يطلبون متابعة" /></label>
          <label className="mt-field"><span>حالة الاختبار</span><select value={draft.status} onChange={(e) => update("status", e.target.value as TestStatus)}>{Object.entries(statusLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label>
          <label className="mt-field full"><span>الدليل أو مرجع الملاحظات (دون بيانات شخصية)</span><textarea value={draft.evidence} onChange={(e) => update("evidence", e.target.value)} placeholder="رابط تقرير، اسم ملف، أو وصف مصدر الملاحظات." /></label>
          <label className="mt-field full"><span>الملاحظات والنتائج المرصودة</span><textarea value={draft.observations} onChange={(e) => update("observations", e.target.value)} placeholder="سجّل ما حدث فعلاً. اتركه فارغاً قبل الاختبار." /></label>
          <label className="mt-field"><span>القرار بعد الاختبار</span><select value={draft.decision} onChange={(e) => update("decision", e.target.value as MarketTest["decision"])}><option value="">لم يُتخذ بعد</option><option value="continue">الاستمرار</option><option value="revise">التعديل</option><option value="stop">الإيقاف</option></select></label>
        </div>
        <div className="mt-actions"><button className="mt-button primary" onClick={save}>حفظ خطة الاختبار محلياً</button><button className="mt-button" onClick={() => { setDraft(emptyTest); setShowForm(false); }}>إلغاء</button></div>
      </section>}
      <label className="mt-field"><span>البحث في الخطط المحفوظة</span><input className="mt-search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="ابحث باسم المنتج أو الشريحة أو الفرضية" /></label>
      {visible.length ? visible.map((test) => <article className="mt-card" key={test.id}>
        <div className="mt-meta">{test.id} · {statusLabels[test.status]}</div>
        <h3>{test.product}</h3>
        <p><b>الشريحة:</b> {test.segment}</p>
        <p><b>الفرضية:</b> {test.hypothesis}</p>
        <p><b>مؤشر النجاح:</b> {test.successMetric} · <b>العتبة:</b> {test.successThreshold}</p>
        <p><b>الدليل المسجل:</b> {test.evidence || "لم يُسجل بعد"} · <b>القرار:</b> {test.decision || "لم يُتخذ"}</p>
        <div className="mt-card-actions"><button className="mt-button" onClick={() => edit(test)}>تعديل</button><button className="mt-button" onClick={() => remove(test.id)}>حذف</button></div>
      </article>) : <div className="mt-empty">لا توجد خطط اختبار محفوظة بعد. ابدأ بفرضية واحدة صغيرة وقابلة للقياس.</div>}
      <p role="status" aria-live="polite">{message}</p>
    </section>
  </main>;
}
