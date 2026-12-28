import { ProviderFileWorkspace } from "./ProviderFileWorkspace.js";
import { WorkspaceMetrics } from "./WorkspaceMetrics.js";
import { useMemo, useState } from "react";
import { calculateBusinessMetrics, type BudgetLine, type FundingLine } from "../businessManagement.js";
import { readJsonArrayResult, writeJson } from "../storage/safeJsonStorage.js";
import { ProviderReadinessPanel } from "./ProviderReadinessPanel.js";
import { normalizeProviderPlan, type ProviderPlan } from "../providerReadiness.js";

type OutsourceItem = { task: string; reason: string; deliverable: string; safeguards: string; status: "considering" | "scoped" | "contracted" | "completed" };
type DigitalItem = { process: string; problem: string; proposedTool: string; accessibility: string; status: "not_started" | "mapping" | "pilot" | "integrated" };
type BusinessPlan = {
  id: string; name: string; purpose: string; ownerRole: string; vision: string;
  targetSegment: string; valueProposition: string; strategicGoals: string;
  governanceRoles: string; decisionCadence: string; riskControls: string;
  outsourcing: OutsourceItem[]; funding: FundingLine[]; budget: BudgetLine[];
  cashOnHand: number; monthlyIncome: number; monthlyOperatingCosts: number;
  digital: DigitalItem[]; integrationNotes: string; updatedAt: string;
  providerReadiness?: ProviderPlan;
};
const storageKey = "sense-business-management-v1";
const empty: BusinessPlan = {
  id: "", name: "", purpose: "", ownerRole: "", vision: "", targetSegment: "",
  valueProposition: "", strategicGoals: "", governanceRoles: "", decisionCadence: "",
  riskControls: "", outsourcing: [], funding: [], budget: [
    { category: "التشغيل والموارد البشرية", planned: 0, actual: 0 },
    { category: "التقنية والاستضافة", planned: 0, actual: 0 },
    { category: "الإنتاج والمحتوى", planned: 0, actual: 0 },
    { category: "التسويق والتوزيع", planned: 0, actual: 0 },
    { category: "الوصول والإتاحة", planned: 0, actual: 0 }
  ], cashOnHand: 0, monthlyIncome: 0, monthlyOperatingCosts: 0,
  digital: [], integrationNotes: "", updatedAt: ""
};
function isSavedBusinessPlan(value: unknown): value is BusinessPlan {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const plan = value as Partial<BusinessPlan>;
  const strings = ["id","name","purpose","ownerRole","vision","targetSegment","valueProposition","strategicGoals","governanceRoles","decisionCadence","riskControls","integrationNotes","updatedAt"] as const;
  const numbers = ["cashOnHand","monthlyIncome","monthlyOperatingCosts"] as const;
  const rows = (list: unknown, fields: string[], numeric: string[] = []) => Array.isArray(list) && list.every(row =>
    row && typeof row === "object" && !Array.isArray(row) &&
    fields.every(field => typeof row[field] === "string") && numeric.every(field => typeof row[field] === "number" && Number.isFinite(row[field])));
  return strings.every(key => typeof plan[key] === "string") && numbers.every(key => typeof plan[key] === "number" && Number.isFinite(plan[key])) &&
    rows(plan.budget, ["category"], ["planned","actual"]) && rows(plan.funding, ["source","status"], ["amount"]) &&
    rows(plan.outsourcing, ["task","reason","deliverable","safeguards","status"]) && rows(plan.digital, ["process","problem","proposedTool","accessibility","status"]);
}
function readPlans(): { plans: BusinessPlan[]; notice: string; storageStatus: "ok" | "missing" | "invalid" | "unavailable" } {
  try {
    const result = readJsonArrayResult<BusinessPlan>(window.localStorage, storageKey);
    if (result.status === "invalid" || (result.status === "ok" && !result.value.every(isSavedBusinessPlan))) {
      return { plans: [], storageStatus: "invalid", notice: "تعذر قراءة الخطط السابقة بسبب بيانات تالفة أو بصيغة غير متوقعة. لم تُحذف البيانات؛ تم إيقاف الحفظ والحذف لحماية البيانات الأصلية." };
    }
    if (result.status === "unavailable") {
      return { plans: [], storageStatus: result.status, notice: "تخزين المتصفح غير متاح حالياً. يمكنك العمل مؤقتاً، لكن لا تعتمد على الحفظ المحلي." };
    }
    return { plans: result.value, storageStatus: result.status, notice: "حوّل مبادئ الإدارة إلى قرارات وخطط قابلة للمراجعة، دون خلط التوقعات بالنتائج الفعلية." };
  } catch {
    return { plans: [], storageStatus: "unavailable", notice: "تخزين المتصفح غير متاح حالياً. يمكنك العمل مؤقتاً، لكن لا تعتمد على الحفظ المحلي." };
  }
}
const money = (value: number | null) => value === null ? "غير محسوب" : value.toLocaleString("en-US", { maximumFractionDigits: 2 });

export function BusinessManagementWorkbench({ onNavigate }: { onNavigate: (href: string) => void }) {
  const [initial] = useState(readPlans);
  const [plans, setPlans] = useState<BusinessPlan[]>(initial.plans);
  const [storageCorrupt] = useState(initial.storageStatus === "invalid" || initial.storageStatus === "unavailable");
  const [draft, setDraft] = useState<BusinessPlan>(empty);
  const [editing, setEditing] = useState(false);
  const [draftRevision, setDraftRevision] = useState(0);
  const [notice, setNotice] = useState(initial.notice);
  const metrics = useMemo(() => calculateBusinessMetrics(draft), [draft]);
  function set<K extends keyof BusinessPlan>(field: K, value: BusinessPlan[K]) {
    setDraft(current => ({ ...current, [field]: value }));
  }
  function persist(next: BusinessPlan[]): boolean {
    if (storageCorrupt) {
      setNotice("أوقفنا الحفظ والحذف لأن البيانات السابقة غير قابلة للقراءة حالياً. استعد الوصول إليها ثم أعد تحميل الصفحة قبل أي كتابة جديدة.");
      return false;
    }
    try {
      const stored = writeJson(window.localStorage, storageKey, next);
      if (stored) setPlans(next);
      return stored;
    } catch {
      return false;
    }
  }
  function save() {
    if (storageCorrupt) {
      setNotice("لم نحفظ الخطة حتى لا نستبدل بيانات سابقة قد تكون قابلة للاسترداد. أبقينا المسودة في النموذج. استخدم تصدير المسودة الحالية لحفظ نسخة منفصلة قبل المتابعة.");
      return;
    }
    if (!draft.name.trim() || !draft.purpose.trim() || !draft.ownerRole.trim()) {
      setNotice("أدخل اسم الخطة والغرض منها والدور المسؤول قبل الحفظ.");
      return;
    }
    const item = { ...draft, ...(draft.providerReadiness ? { providerReadiness: normalizeProviderPlan(draft.providerReadiness) } : {}), id: draft.id || `BIZ-${Date.now()}`, updatedAt: new Date().toISOString() };
    const stored = persist([item, ...plans.filter(plan => plan.id !== item.id)]);
    if (stored) {
      setDraft(empty); setEditing(false); setDraftRevision(value => value + 1);
      setNotice("حُفظت الخطة محلياً على هذا الجهاز فقط. لم تُرسل إلى خادم أو جهة تمويل.");
    } else {
      setNotice("تعذر الحفظ في تخزين المتصفح؛ أبقينا بياناتك في النموذج ولم نفرغه. استخدم تصدير المسودة الحالية قبل مغادرة الصفحة.");
    }
  }
  function hasUnsavedChanges() {
    const original = plans.find(plan => plan.id === draft.id) ?? empty;
    return JSON.stringify(draft) !== JSON.stringify(original);
  }
  function confirmDiscard() {
    return !hasUnsavedChanges() || window.confirm("لديك بيانات في النموذج لم تُحفظ. هل تريد التخلص منها؟ يمكنك إلغاء العملية والعودة إلى المسودة.");
  }
  function edit(plan: BusinessPlan) { if (!confirmDiscard()) return; setDraft(plan); setEditing(true); setDraftRevision(value => value + 1); setNotice("تعديل الخطة المختارة."); }
  function discardDraft(action: "new" | "cancel") {
    if (!confirmDiscard()) return;
    setDraft(empty);
    setEditing(false); setDraftRevision(value => value + 1);
    setNotice(action === "new" ? "بدأت خطة جديدة." : "أُلغي التعديل وعاد النموذج إلى حالته الفارغة.");
  }
  function remove(id: string) {
    const stored = persist(plans.filter(plan => plan.id !== id));
    setNotice(stored
      ? "حُذفت الخطة من التخزين المحلي لهذا المتصفح."
      : "تعذر تحديث التخزين؛ أبقينا الخطة في القائمة ولم نعتبرها محذوفة.");
  }
  function exportData() {
    if (storageCorrupt) {
      setNotice("التصدير متوقف لأن القائمة المعروضة فارغة نتيجة تعذر قراءة البيانات الأصلية؛ لن ننشئ نسخة احتياطية مضللة.");
      return;
    }
    const blob = new Blob([JSON.stringify({ schemaVersion: 1, scope: "SENSE internal planning", exportedAt: new Date().toISOString(), plans }, null, 2)], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob); const anchor = document.createElement("a");
    anchor.href = url; anchor.download = "sense-business-management-plans.json"; anchor.click(); URL.revokeObjectURL(url);
  }
  function exportDraft() {
    const current = { ...draft, ...(draft.providerReadiness ? { providerReadiness: normalizeProviderPlan(draft.providerReadiness) } : {}) };
    const blob = new Blob([JSON.stringify({ schemaVersion: 1, scope: "SENSE unsaved local draft only", exportedAt: new Date().toISOString(), draft: current }, null, 2)], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a"); anchor.href = url; anchor.download = "sense-business-current-draft.json"; anchor.click(); URL.revokeObjectURL(url);
  }
  function updateBudget(index: number, field: "planned" | "actual", value: number) {
    set("budget", draft.budget.map((line, i) => i === index ? { ...line, [field]: Math.max(0, value || 0) } : line));
  }
  function addBudget() { set("budget", [...draft.budget, { category: "", planned: 0, actual: 0 }]); }
  function updateFunding(index: number, field: keyof FundingLine, value: string | number) {
    set("funding", draft.funding.map((line, i) => i === index ? { ...line, [field]: value } as FundingLine : line));
  }
  function addFunding() { set("funding", [...draft.funding, { source: "", amount: 0, status: "idea" }]); }
  function updateOutsource(index: number, field: keyof OutsourceItem, value: string) {
    set("outsourcing", draft.outsourcing.map((item, i) => i === index ? { ...item, [field]: value } as OutsourceItem : item));
  }
  function addOutsource() { set("outsourcing", [...draft.outsourcing, { task: "", reason: "", deliverable: "", safeguards: "", status: "considering" }]); }
  function updateDigital(index: number, field: keyof DigitalItem, value: string) {
    set("digital", draft.digital.map((item, i) => i === index ? { ...item, [field]: value } as DigitalItem : item));
  }
  function addDigital() { set("digital", [...draft.digital, { process: "", problem: "", proposedTool: "", accessibility: "", status: "not_started" }]); }

  return <main className="sense-workspace biz-shell" dir="rtl" id="main-content">
    
    <header className="biz-nav">
      <strong>SENSE · BUSINESS MANAGEMENT</strong>
      <div className="biz-nav-actions">
        <button onClick={() => onNavigate("/إدارة-الوجهة")}>إدارة الوجهة</button>
        <button onClick={() => onNavigate("/خطة-التسويق-360")}>التسويق 360°</button>
        <button onClick={() => onNavigate("/مختبر-اختبار-السوق")}>اختبار السوق</button>
      </div>
    </header>
    <section className="biz-wrap">
      
      <h1>مختبر إدارة الأعمال والاستدامة المالية</h1>
      <p className="biz-muted">خطط للمشروع، وحدد جاهزيته، وراجع الميزانية والتمويل قبل اتخاذ القرار.</p>
      <div className="biz-note"><b>حدود النسخة:</b> أداة تخطيط محلية فقط. لا تمثل نظاماً محاسبياً، ولا طلب تمويل، ولا عقداً، ولا تكاملاً حياً. افصل المنحة عن الإيراد، والتمويل المطلوب أو الموافق عليه عن المبلغ المستلم فعلياً. لا تدخل بيانات شخصية أو أسراراً أو بيانات مصرفية.</div>
      <div className="biz-actions">
        <button className="primary" onClick={() => discardDraft("new")}>+ خطة جديدة</button>
        <button onClick={exportData} disabled={storageCorrupt} title={storageCorrupt ? "التصدير متوقف لحماية البيانات غير المقروءة" : undefined}>تصدير الخطط JSON</button>
        <button onClick={exportDraft}>تصدير المسودة الحالية JSON</button>
      </div>
      <section className="biz-panel">
        <h2>{editing ? "تعديل خطة العمل" : "تعريف الخطة"}</h2>
        <div className="biz-grid">
          <label className="biz-field"><span>اسم الخطة أو المشروع</span><input value={draft.name} onChange={e => set("name", e.target.value)} /></label>
          <label className="biz-field"><span>الدور المسؤول (مسمى وظيفي لا اسم شخص)</span><input value={draft.ownerRole} onChange={e => set("ownerRole", e.target.value)} /></label>
          <label className="biz-field full"><span>الغرض والنتيجة التي نريد تحقيقها</span><textarea value={draft.purpose} onChange={e => set("purpose", e.target.value)} /></label>
          <label className="biz-field full"><span>الرؤية طويلة الأجل</span><textarea value={draft.vision} onChange={e => set("vision", e.target.value)} /></label>
          <label className="biz-field"><span>الشريحة المستهدفة</span><textarea value={draft.targetSegment} onChange={e => set("targetSegment", e.target.value)} /></label>
          <label className="biz-field"><span>القيمة المقدمة</span><textarea value={draft.valueProposition} onChange={e => set("valueProposition", e.target.value)} /></label>
          <label className="biz-field full"><span>الأهداف الاستراتيجية ومؤشرات قياسها</span><textarea value={draft.strategicGoals} onChange={e => set("strategicGoals", e.target.value)} /></label>
        </div>
      </section>
      <ProviderReadinessPanel key={`${draft.id || "new"}:${draftRevision}`} value={draft.providerReadiness} onChange={value => set("providerReadiness", value)} />
      <ProviderFileWorkspace key={`files:${draft.id || "new"}:${draftRevision}`}/>
      <section className="biz-panel">
        <h2>الحوكمة والقرارات</h2>
        <div className="biz-grid">
          <label className="biz-field"><span>الأدوار والصلاحيات والمسؤوليات</span><textarea value={draft.governanceRoles} onChange={e => set("governanceRoles", e.target.value)} placeholder="من يقترح؟ من يراجع؟ من يوافق؟ من ينفذ؟" /></label>
          <label className="biz-field"><span>دورية الاجتماعات وسجل القرار</span><textarea value={draft.decisionCadence} onChange={e => set("decisionCadence", e.target.value)} placeholder="اجتماع أسبوعي، مالك القرار، موعد المراجعة..." /></label>
          <label className="biz-field full"><span>المخاطر والضوابط والسياسات</span><textarea value={draft.riskControls} onChange={e => set("riskControls", e.target.value)} placeholder="الخصوصية، الوصول، السلامة، تضارب المصالح، الملكية الفكرية..." /></label>
        </div>
      </section>
      <section className="biz-panel">
        <h2>الاستعانة بمصادر خارجية (Outsourcing)</h2>
        <p className="biz-muted">وثّق المهمة والمبرر والمخرج والضوابط قبل اختيار مورد أو توقيع اتفاق.</p>
        {draft.outsourcing.map((item, i) => <div className="biz-item" key={i}>
          <div className="biz-item-grid">
            <label className="biz-field"><span>المهمة</span><input value={item.task} onChange={e => updateOutsource(i,"task",e.target.value)} /></label>
            <label className="biz-field"><span>سبب الاستعانة بمورد خارجي</span><input value={item.reason} onChange={e => updateOutsource(i,"reason",e.target.value)} /></label>
            <label className="biz-field"><span>المخرج ومعيار القبول</span><input value={item.deliverable} onChange={e => updateOutsource(i,"deliverable",e.target.value)} /></label>
            <label className="biz-field"><span>حماية البيانات والملكية الفكرية</span><input value={item.safeguards} onChange={e => updateOutsource(i,"safeguards",e.target.value)} /></label>
            <label className="biz-field"><span>الحالة</span><select value={item.status} onChange={e => updateOutsource(i,"status",e.target.value)}><option value="considering">قيد الدراسة</option><option value="scoped">النطاق محدد</option><option value="contracted">متعاقد عليه</option><option value="completed">منجز</option></select></label>
          </div>
        </div>)}
        <div className="biz-section-actions"><button onClick={addOutsource}>+ إضافة مهمة خارجية</button></div>
      </section>
      <section className="biz-panel">
        <h2>التمويل والميزانية</h2>
        <p className="biz-muted">لا تعتبر التمويل المطلوب أو الموافق عليه نقداً متاحاً. المبلغ المستلم يُسجل منفصلاً، وتبقى قيود المنح وشروط استخدامها بحاجة إلى مراجعة.</p>
        {draft.funding.map((line, i) => <div className="biz-row" key={i}>
          <input aria-label={`مصدر التمويل ${i+1}`} placeholder="مصدر التمويل" value={line.source} onChange={e => updateFunding(i,"source",e.target.value)} />
          <input aria-label={`قيمة التمويل ${i+1}`} type="number" min="0" value={line.amount} onChange={e => updateFunding(i,"amount",Math.max(0,Number(e.target.value)||0))} />
          <select aria-label={`حالة التمويل ${i+1}`} value={line.status} onChange={e => updateFunding(i,"status",e.target.value)}><option value="idea">فكرة</option><option value="requested">مطلوب</option><option value="approved">موافق عليه</option><option value="received">مستلم فعلياً</option></select>
        </div>)}
        <button onClick={addFunding}>+ إضافة مصدر تمويل</button>
        <h3>بنود الميزانية</h3>
        {draft.budget.map((line, i) => <div className="biz-row" key={i}>
          <input aria-label={`بند الميزانية ${i+1}`} value={line.category} onChange={e => set("budget",draft.budget.map((row,j)=>j===i?{...row,category:e.target.value}:row))} placeholder="بند الميزانية" />
          <input aria-label={`المخطط ${i+1}`} type="number" min="0" value={line.planned} onChange={e => updateBudget(i,"planned",Number(e.target.value))} />
          <input aria-label={`الفعلي ${i+1}`} type="number" min="0" value={line.actual} onChange={e => updateBudget(i,"actual",Number(e.target.value))} />
        </div>)}
        <button onClick={addBudget}>+ إضافة بند ميزانية</button>
        <div className="biz-grid" style={{marginTop:14}}>
          <label className="biz-field"><span>النقد المتاح غير المقيد حالياً</span><input type="number" min="0" value={draft.cashOnHand} onChange={e => set("cashOnHand",Math.max(0,Number(e.target.value)||0))} /></label>
          <label className="biz-field"><span>الدخل الشهري الفعلي المثبت</span><input type="number" min="0" value={draft.monthlyIncome} onChange={e => set("monthlyIncome",Math.max(0,Number(e.target.value)||0))} /></label>
          <label className="biz-field"><span>المصروفات التشغيلية الشهرية</span><input type="number" min="0" value={draft.monthlyOperatingCosts} onChange={e => set("monthlyOperatingCosts",Math.max(0,Number(e.target.value)||0))} /></label>
        </div>
        <WorkspaceMetrics title="ملخص الميزانية والسيولة" scope="المسودة الحالية · من القيم المدخلة فقط · التدفقات التشغيلية شهرية" primary={{label:"إجمالي التكلفة المخططة",value:money(metrics.plannedCosts)}} secondary={[
          {label:"الانحراف عن المخطط",value:money(metrics.budgetVariance)},
          {label:"التمويل المستلم",value:money(metrics.fundingReceived)},
          {label:"مدة السيولة (أشهر)",value:money(metrics.cashRunwayMonths)}
        ]}/>
        <p className="biz-muted">التمويل المطلوب: {money(metrics.fundingRequested)} · التمويل الموافق عليه وغير المستلم: {money(metrics.fundingApproved)} · الحرق النقدي الشهري التقديري: {money(metrics.monthlyBurn)} · صافي التشغيل الشهري: {money(metrics.monthlyOperatingResult)}. هذه الحسابات تعتمد فقط على القيم التي أدخلتها ولا تُعد قوائم مالية معتمدة.</p>
      </section>
      <section className="biz-panel">
        <h2>التحول الرقمي والتكامل</h2>
        <p className="biz-muted">ابدأ بالعملية والمشكلة والبيانات والمالك، ثم اختر الأداة. افحص الوصول من الهاتف ولوحة المفاتيح وقارئات الشاشة قبل اعتبار الحل جاهزاً.</p>
        {draft.digital.map((item, i) => <div className="biz-item" key={i}>
          <div className="biz-item-grid">
            <label className="biz-field"><span>العملية الحالية</span><input value={item.process} onChange={e => updateDigital(i,"process",e.target.value)} /></label>
            <label className="biz-field"><span>المشكلة أو الهدر</span><input value={item.problem} onChange={e => updateDigital(i,"problem",e.target.value)} /></label>
            <label className="biz-field"><span>الأداة أو التكامل المقترح</span><input value={item.proposedTool} onChange={e => updateDigital(i,"proposedTool",e.target.value)} /></label>
            <label className="biz-field"><span>خطة الإتاحة واستخدام الهاتف</span><input value={item.accessibility} onChange={e => updateDigital(i,"accessibility",e.target.value)} placeholder="بدائل نصية، لوحة مفاتيح، تباين، شاشة صغيرة..." /></label>
            <label className="biz-field"><span>الحالة</span><select value={item.status} onChange={e => updateDigital(i,"status",e.target.value)}><option value="not_started">لم يبدأ</option><option value="mapping">قيد التحليل</option><option value="pilot">تجربة محدودة</option><option value="integrated">تكامل مكتمل</option></select></label>
          </div>
        </div>)}
        <button onClick={addDigital}>+ إضافة عملية للتحول الرقمي</button>
        <label className="biz-field" style={{marginTop:14}}><span>ملاحظات التكامل والملكية ومصدر الحقيقة</span><textarea value={draft.integrationNotes} onChange={e => set("integrationNotes",e.target.value)} placeholder="من يملك البيانات؟ ما النظام المرجعي؟ ما الذي لا نربطه؟" /></label>
      </section>
      <div className="biz-actions"><button className="primary" onClick={save}>حفظ الخطة محلياً</button><button onClick={() => discardDraft("cancel")}>إلغاء التعديل</button></div>
      <p className="biz-notice" role="status" aria-live="polite">{notice}</p>
      <section className="biz-panel">
        <h2>الخطط المحفوظة على هذا الجهاز</h2>
        {plans.length === 0 ? <p className="biz-muted">لا توجد خطط محفوظة بعد.</p> : plans.map(plan => <article className="biz-saved" key={plan.id}>
          <b>{plan.name}</b><p className="biz-muted">{plan.purpose}</p><span className="biz-status">آخر تحديث: {new Date(plan.updatedAt).toLocaleString("ar")}</span>
          <div className="biz-actions" style={{marginTop:10}}><button onClick={() => edit(plan)}>فتح وتعديل</button><button onClick={() => remove(plan.id)}>حذف</button></div>
        </article>)}
      </section>
    </section>
  </main>;
}
