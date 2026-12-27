import { useState, type FormEvent } from "react";
import { createEditableExperiencePlanDraft, createExperiencePlanDraft, createExperiencePlanExport, totalExperiencePlanBudget, budgetCurrencies, type EditableExperiencePlanDraft, type ExperiencePlanDraft } from "../onboarding/experiencePlan.js";

const storageKey = "sense-experience-design-plan-v1";

const emptyDraft: EditableExperiencePlanDraft = {
  title: "", theme: "", objective: "", targetAudience: "", locationArea: "",
  durationMinutes: 90, groupSize: 10, format: "guided_walk", activities: ["", ""],
  equipment: "", accessibilityPlan: "", safetyRisks: "", marketEvidence: "",
  marketTestStatus: "not_started", marketTestTargetSegment: "", marketTestObjective: "", marketTestSuccessMetrics: "", marketTestDesign: "", marketTestPrototype: "", marketTestArea: "", marketTestExecutionSummary: "", marketTestEvidenceSummary: "", marketTestImprovements: "", marketTestDecision: "pending",
  feedbackMethod: "", sustainabilityActions: "", budgetCurrency: null, developmentBudget: 0,
  marketingBudget: 0, operatingBudget: 0, contingencyBudget: 0, privateNotes: ""
};

function loadDraft(): EditableExperiencePlanDraft {
  try {
    const saved = window.localStorage.getItem(storageKey);
    if (!saved) return emptyDraft;
    const parsed = JSON.parse(saved) as Partial<EditableExperiencePlanDraft>;
    const migrated = {
      ...emptyDraft,
      ...parsed,
      marketTestStatus: parsed.marketTestStatus ?? "not_started",
      marketTestTargetSegment: parsed.marketTestTargetSegment ?? "",
      marketTestObjective: parsed.marketTestObjective ?? "",
      marketTestSuccessMetrics: parsed.marketTestSuccessMetrics ?? "",
      marketTestDesign: parsed.marketTestDesign ?? "",
      marketTestPrototype: parsed.marketTestPrototype ?? "",
      marketTestArea: parsed.marketTestArea ?? "",
      marketTestExecutionSummary: parsed.marketTestExecutionSummary ?? "",
      marketTestEvidenceSummary: parsed.marketTestEvidenceSummary ?? "",
      marketTestImprovements: parsed.marketTestImprovements ?? "",
      marketTestDecision: parsed.marketTestDecision ?? "pending"
    };
    return createEditableExperiencePlanDraft(migrated);
  } catch {
    return emptyDraft;
  }
}

const formatLabels: Record<ExperiencePlanDraft["format"], string> = {
  guided_walk: "جولة إرشادية",
  workshop: "ورشة عملية",
  tasting: "تذوق وطعام",
  farm_visit: "زيارة زراعية",
  cultural_activity: "نشاط ثقافي",
  mixed: "تجربة متعددة الأنشطة"
};

export function ExperienceDesignPlanner({ onNavigate }: { onNavigate: (href: string) => void }) {
  const [draft, setDraft] = useState<EditableExperiencePlanDraft>(loadDraft);
  const [message, setMessage] = useState("");
  const [saved, setSaved] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);

  function update<K extends keyof EditableExperiencePlanDraft>(field: K, value: EditableExperiencePlanDraft[K]) {
    setDraft((current) => {
      const next = { ...current, [field]: value };
      return field === "marketTestStatus" && next.marketTestStatus !== "evaluated" ? { ...next, marketTestDecision: "pending" } : next;
    });
    setSaved(false);
  }

  function updateActivity(index: number, value: string) {
    setDraft((current) => ({ ...current, activities: current.activities.map((item, i) => i === index ? value : item) }));
    setSaved(false);
  }

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    let valid: ExperiencePlanDraft;
    try {
      valid = createExperiencePlanDraft({ ...draft, activities: draft.activities.filter((item) => item.trim()) });
    } catch {
      setSaved(false);
      setMessage("راجع الحقول المطلوبة وحدودها قبل الحفظ.");
      setErrors(["تحقق من الحقول المطلوبة: الاسم والموضوع والهدف والجمهور والمنطقة وخطة الوصول والسلامة ودليل السوق والاستدامة والتغذية الراجعة. راجع أيضاً المدة والعدد وحدود الميزانية وعملتها. إذا اخترت حالة اختبار مخطط أو منفذ أو مقيّم، أكمل أدلتها المطلوبة."]);
      return;
    }
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(valid));
      setDraft(valid);
      setErrors([]);
      setSaved(true);
      setMessage("حُفظ مخطط التجربة محلياً على هذا الجهاز. لم يُرسل إلى خادم أو مزوّد ولم يُنشر.");
    } catch {
      setSaved(false);
      setMessage("تعذر الحفظ في مساحة التخزين المحلية لهذا المتصفح. انسخ ملاحظاتك قبل إغلاق الصفحة.");
    }
  }

  function saveIncomplete() {
    try {
      const editable = createEditableExperiencePlanDraft(draft);
      window.localStorage.setItem(storageKey, JSON.stringify(editable));
      setDraft(editable);
      setErrors([]);
      setSaved(false);
      setMessage("حُفظت مسودة العمل المحلية. قد تكون غير مكتملة؛ لا تمثل تقييماً أو خطة معتمدة.");
    } catch {
      setSaved(false);
      setMessage("تعذر حفظ المسودة. راجع حدود الحقول والتخزين المحلي؛ لم تُحذف بياناتك من الصفحة.");
    }
  }

  function downloadPlan() {
    try {
      const portable = createExperiencePlanExport({ ...draft, activities: draft.activities.filter((item) => item.trim()) });
      const url = URL.createObjectURL(new Blob([JSON.stringify(portable, null, 2)], { type: "application/json;charset=utf-8" }));
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = "sense-experience-plan.json";
      document.body.append(anchor);
      anchor.click();
      anchor.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      setErrors([]);
      setMessage("تم تجهيز ملف الخطة للتنزيل محلياً دون الملاحظات الخاصة. راجع بقية النصوص قبل مشاركتها.");
    } catch {
      setMessage("لم يُنشأ ملف. أكمل الحقول المطلوبة وأدلة حالة اختبار السوق قبل التنزيل.");
    }
  }

  function clearDraft() {
    try {
      window.localStorage.removeItem(storageKey);
      setDraft(emptyDraft);
      setErrors([]);
      setSaved(false);
      setMessage("حُذفت المسودة المحلية من هذا الجهاز.");
    } catch {
      setMessage("تعذر حذف المسودة من مساحة التخزين المحلية لهذا المتصفح.");
    }
  }

  const budgetTotal = totalExperiencePlanBudget(draft);

  return <main id="main-content" tabIndex={-1} className="experience-plan-shell" dir="rtl">
    <header className="experience-plan-header">
      <div><p className="eyebrow">SENSE EXPERIENCE DESIGN</p><h1>من فكرة التجربة إلى خطة قابلة للاختبار</h1><p>حوّل الموضوع والهدف والجمهور إلى أنشطة واحتياجات وصول وسلامة وميزانية ودليل سوق. هذه مساحة تخطيط داخلية وليست أداة حجز أو نشر.</p></div>
      <button type="button" className="secondary" onClick={() => onNavigate("/استديو-التجربة")}>العودة إلى استديو التجربة</button>
    </header>

    <section className="experience-plan-boundary" role="note">
      <strong>مسودة محلية فقط:</strong> لا تُرسل البيانات إلى SENSE أو إلى أي مزوّد. لا تؤكد الترخيص أو السلامة أو الإتاحة أو السعر أو توافر التجربة. يلزم تحقق ومراجعة بشرية قبل أي استخدام تشغيلي أو نشر.
    </section>

    <form className="experience-plan-form" onSubmit={save} noValidate>
      <section className="experience-plan-section">
        <p className="eyebrow">01 · الفكرة والتصميم</p><h2>ما التجربة التي نصممها؟</h2>
        <div className="experience-plan-grid">
          <label><span>اسم مبدئي للتجربة *</span><input required maxLength={120} value={draft.title} onChange={(e) => update("title", e.target.value)} /></label>
          <label><span>الموضوع / الفكرة الأساسية *</span><input required maxLength={160} value={draft.theme} onChange={(e) => update("theme", e.target.value)} placeholder="مثلاً: الزيتون والذاكرة المحلية" /></label>
          <label className="experience-plan-wide"><span>هدف الضيف وما الذي سيتعلمه أو يعيشه؟ *</span><textarea required rows={3} maxLength={400} value={draft.objective} onChange={(e) => update("objective", e.target.value)} /></label>
          <label><span>الجمهور المستهدف *</span><input required maxLength={180} value={draft.targetAudience} onChange={(e) => update("targetAudience", e.target.value)} placeholder="لا تفترض خصائص حساسة" /></label>
          <label><span>المنطقة العامة *</span><input required maxLength={120} value={draft.locationArea} onChange={(e) => update("locationArea", e.target.value)} placeholder="منطقة عامة فقط؛ لا عنوان خاص" /></label>
          <label><span>صيغة التجربة</span><select value={draft.format} onChange={(e) => update("format", e.target.value as ExperiencePlanDraft["format"])}>{Object.entries(formatLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label>
          <label><span>المدة بالدقائق</span><input type="number" min={15} max={1440} value={draft.durationMinutes ?? ""} onChange={(e) => update("durationMinutes", e.target.value === "" ? null : Number(e.target.value))} /></label>
          <label><span>العدد المستهدف للمشاركين</span><input type="number" min={1} max={100} value={draft.groupSize ?? ""} onChange={(e) => update("groupSize", e.target.value === "" ? null : Number(e.target.value))} /></label>
        </div>
        <fieldset><legend>الأنشطة ومراحل التجربة *</legend><p>أضف ما يحدث فعلياً، لا عبارات ترويجية عامة.</p>{draft.activities.map((activity, index) => <label key={index}><span>النشاط {index + 1}</span><input value={activity} maxLength={220} onChange={(e) => updateActivity(index, e.target.value)} /></label>)}<button type="button" className="quiet" disabled={draft.activities.length >= 8} onClick={() => update("activities", [...draft.activities, ""])}>إضافة نشاط</button></fieldset>
      </section>

      <section className="experience-plan-section">
        <p className="eyebrow">02 · المشاركون والتشغيل</p><h2>ما الذي يحتاجه المشاركون؟</h2>
        <div className="experience-plan-grid">
          <label className="experience-plan-wide"><span>المعدات والتقنيات والمهارات المطلوبة</span><textarea rows={3} maxLength={500} value={draft.equipment} onChange={(e) => update("equipment", e.target.value)} /></label>
          <label className="experience-plan-wide"><span>خطة الوصول الشامل والبدائل *</span><textarea required rows={3} maxLength={700} value={draft.accessibilityPlan} onChange={(e) => update("accessibilityPlan", e.target.value)} placeholder="افحص المسار والسطح والدرج والجلوس ودورات المياه واللغة والبدائل. اكتب المجهول بوضوح." /></label>
          <label className="experience-plan-wide"><span>المخاطر وإجراءات السلامة والمسؤول *</span><textarea required rows={3} maxLength={700} value={draft.safetyRisks} onChange={(e) => update("safetyRisks", e.target.value)} placeholder="حدد المخاطر، المسؤول، الإجراء الوقائي، وخطة الإيقاف أو الطوارئ." /></label>
          <label className="experience-plan-wide"><span>التغذية الراجعة: كيف سنسمع صوت المشارك؟ *</span><textarea required rows={2} maxLength={400} value={draft.feedbackMethod} onChange={(e) => update("feedbackMethod", e.target.value)} /></label>
        </div>
      </section>

      <section className="experience-plan-section">
        <p className="eyebrow">03 · السوق والاستدامة والميزانية</p><h2>هل يمكن اختبارها بمسؤولية؟</h2>
        <div className="experience-plan-grid">
          <label className="experience-plan-wide"><span>دليل السوق أو فرضية تحتاج اختباراً *</span><textarea required rows={3} maxLength={700} value={draft.marketEvidence} onChange={(e) => update("marketEvidence", e.target.value)} placeholder="مصدر الدليل، تاريخ جمعه، العينة أو طريقة التحقق، وما لا نعرفه بعد." /></label>
          <label className="experience-plan-wide"><span>إجراءات الاستدامة والأثر المحلي *</span><textarea required rows={3} maxLength={700} value={draft.sustainabilityActions} onChange={(e) => update("sustainabilityActions", e.target.value)} placeholder="المنافع المحلية، التراث، البيئة، الطاقة والمياه والنفايات. لا تدّع أثراً رقمياً بلا بيانات." /></label>
        </div>
        <fieldset className="experience-plan-market-test">
          <legend>اختبار السوق — تسع خطوات قبل قرار الإطلاق</legend>
          <p>الحالة لا تعني أن الاختبار حدث فعلاً؛ وثّق ما خُطط وما نُفذ والأدلة والقيود كلٌّ على حدة.</p>
          <label><span>حالة الاختبار</span><select value={draft.marketTestStatus} onChange={(e) => update("marketTestStatus", e.target.value as ExperiencePlanDraft["marketTestStatus"])}><option value="not_started">لم يبدأ</option><option value="planned">مخطط</option><option value="executed">نُفذ</option><option value="evaluated">تم تقييمه</option></select></label>
          <div className="experience-plan-grid">
            <label><span>الشريحة المستهدفة</span><input value={draft.marketTestTargetSegment} maxLength={180} onChange={(e) => update("marketTestTargetSegment", e.target.value)} /></label>
            <label><span>سوق الاختبار / المنطقة</span><input value={draft.marketTestArea} maxLength={180} onChange={(e) => update("marketTestArea", e.target.value)} /></label>
            <label className="experience-plan-wide"><span>هدف الاختبار</span><textarea rows={2} maxLength={400} value={draft.marketTestObjective} onChange={(e) => update("marketTestObjective", e.target.value)} /></label>
            <label className="experience-plan-wide"><span>مقاييس النجاح ومعايير القرار</span><textarea rows={2} maxLength={400} value={draft.marketTestSuccessMetrics} onChange={(e) => update("marketTestSuccessMetrics", e.target.value)} /></label>
            <label className="experience-plan-wide"><span>تصميم الاختبار ومدته وطريقة التغذية الراجعة</span><textarea rows={2} maxLength={500} value={draft.marketTestDesign} onChange={(e) => update("marketTestDesign", e.target.value)} /></label>
            <label className="experience-plan-wide"><span>النموذج الأولي أو العينة</span><textarea rows={2} maxLength={500} value={draft.marketTestPrototype} onChange={(e) => update("marketTestPrototype", e.target.value)} /></label>
            <label className="experience-plan-wide"><span>ملخص ما نُفذ فعلياً</span><textarea rows={2} maxLength={700} value={draft.marketTestExecutionSummary} onChange={(e) => update("marketTestExecutionSummary", e.target.value)} /></label>
            <label className="experience-plan-wide"><span>ملخص الأدلة والقيود وما لا نعرفه</span><textarea rows={2} maxLength={700} value={draft.marketTestEvidenceSummary} onChange={(e) => update("marketTestEvidenceSummary", e.target.value)} /></label>
            <label className="experience-plan-wide"><span>التحسينات التي نُفذت بعد تحليل النتائج</span><textarea rows={2} maxLength={700} value={draft.marketTestImprovements} onChange={(e) => update("marketTestImprovements", e.target.value)} /></label>
            <label><span>القرار بعد التقييم</span><select disabled={draft.marketTestStatus !== "evaluated"} value={draft.marketTestDecision} onChange={(e) => update("marketTestDecision", e.target.value as ExperiencePlanDraft["marketTestDecision"])}><option value="pending">لم يُحسم</option><option value="launch">الإطلاق</option><option value="iterate">تكرار وتحسين الاختبار</option><option value="pivot">تغيير الاتجاه</option></select></label>
          </div>
        </fieldset>
        <div className="experience-plan-budget">
          <label><span>عملة الميزانية</span><select value={draft.budgetCurrency ?? ""} onChange={(e) => update("budgetCurrency", (e.target.value || null) as EditableExperiencePlanDraft["budgetCurrency"])}><option value="">غير محددة</option>{budgetCurrencies.map((currency) => <option key={currency} value={currency}>{currency}</option>)}</select></label>
          <label><span>تطوير التجربة</span><input type="number" min={0} max={1000000} value={draft.developmentBudget} onChange={(e) => update("developmentBudget", Number(e.target.value))} /></label>
          <label><span>التسويق</span><input type="number" min={0} max={1000000} value={draft.marketingBudget} onChange={(e) => update("marketingBudget", Number(e.target.value))} /></label>
          <label><span>التشغيل</span><input type="number" min={0} max={1000000} value={draft.operatingBudget} onChange={(e) => update("operatingBudget", Number(e.target.value))} /></label>
          <label><span>الاحتياطي</span><input type="number" min={0} max={1000000} value={draft.contingencyBudget} onChange={(e) => update("contingencyBudget", Number(e.target.value))} /></label>
          <div className="experience-plan-total"><span>إجمالي التكاليف المخططة</span><strong>{budgetTotal.toLocaleString("ar")} {draft.budgetCurrency ?? ""}</strong><small>هذا مجموع تقديري للتكاليف، وليس إيرادًا أو ربحًا. اختر العملة إن أضفت تكاليف.</small></div>
        </div>
        <label className="experience-plan-wide"><span>ملاحظات داخلية خاصة</span><textarea rows={3} maxLength={1200} value={draft.privateNotes} onChange={(e) => update("privateNotes", e.target.value)} /></label>
      </section>

      <footer className="experience-plan-actions">
        <button type="submit" className="primary">{saved ? "تم حفظ الخطة المراجعة" : "التحقق وحفظ الخطة محلياً"}</button>
        <button type="button" className="secondary" onClick={saveIncomplete}>حفظ مسودة عمل غير مكتملة</button>
        <button type="button" className="secondary" onClick={downloadPlan}>تنزيل الخطة بعد التحقق (JSON)</button>
        <button type="button" className="quiet" onClick={clearDraft}>حذف المسودة من هذا الجهاز</button>
        <p>تنزيل الخطة ينشئ ملفاً على جهازك بعد التحقق من الحقول؛ لا يرسل الملف إلى أحد، ويستبعد الملاحظات الخاصة. راجع النصوص المتبقية قبل مشاركتها.</p>
        <p role="status" aria-live="polite">{message}</p>
        {errors.length > 0 && <ul aria-label="أخطاء التحقق">{errors.map((error, index) => <li key={index}>{error}</li>)}</ul>}
      </footer>
    </form>
  </main>;
}
