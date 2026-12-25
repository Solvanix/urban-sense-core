import { useMemo, useState } from "react";
import { readJsonArray, writeJson } from "../storage/safeJsonStorage.js";

type Channel = { name: string; budget: number; purpose: string };
type MarketingPlan = {
  id: string; name: string; model: "B2B" | "B2C"; persona: string; promise: string;
  action: string; channels: Channel[]; totalBudget: number; targetLeads: number;
  actualLeads: number; conversions: number; revenue: number; status: "draft" | "running" | "review";
  updatedAt: string;
};
const key = "sense-360-marketing-plans-v1";
const starterChannels: Channel[] = [
  { name: "الموقع وصفحات الهبوط", budget: 0, purpose: "تحويل الاهتمام إلى إجراء" },
  { name: "SEO والمحتوى", budget: 0, purpose: "اكتشاف عضوي طويل الأمد" },
  { name: "الإعلانات المدفوعة PPC", budget: 0, purpose: "وصول مدفوع قابل للقياس" },
  { name: "الشبكات الاجتماعية", budget: 0, purpose: "الوعي والتفاعل" },
  { name: "البريد وCRM", budget: 0, purpose: "المتابعة وبناء العلاقة" },
  { name: "الشراكات والفعاليات", budget: 0, purpose: "تطوير قنوات B2B أو حضور ميداني" },
  { name: "العلاقات العامة", budget: 0, purpose: "الثقة والتغطية" },
  { name: "المطبوعات", budget: 0, purpose: "نقاط اتصال ميدانية" }
];
const blank: MarketingPlan = {
  id: "", name: "", model: "B2C", persona: "", promise: "", action: "",
  channels: starterChannels, totalBudget: 0, targetLeads: 0, actualLeads: 0,
  conversions: 0, revenue: 0, status: "draft", updatedAt: ""
};
function readPlans(): MarketingPlan[] {
  try { return readJsonArray<MarketingPlan>(window.localStorage, key); }
  catch { return []; }
}
export function calculateMarketingMetrics(plan: Pick<MarketingPlan, "totalBudget" | "actualLeads" | "conversions" | "revenue">) {
  const roi = plan.totalBudget > 0 ? ((plan.revenue - plan.totalBudget) / plan.totalBudget) * 100 : null;
  return {
    roi,
    costPerLead: plan.actualLeads > 0 ? plan.totalBudget / plan.actualLeads : null,
    conversionRate: plan.actualLeads > 0 ? (plan.conversions / plan.actualLeads) * 100 : null,
    acquisitionCost: plan.conversions > 0 ? plan.totalBudget / plan.conversions : null
  };
}
export function MarketingPlanWorkbench({ onNavigate }: { onNavigate: (href: string) => void }) {
  const [plans, setPlans] = useState<MarketingPlan[]>(readPlans);
  const [draft, setDraft] = useState<MarketingPlan>(blank);
  const [editing, setEditing] = useState(false);
  const [notice, setNotice] = useState("خطط متعددة القنوات، بميزانية ومؤشرات منفصلة. الأرقام لا تصبح نتائج فعلية إلا بعد إدخال بيانات موثقة.");
  const metrics = useMemo(() => calculateMarketingMetrics(draft), [draft]);
  const channelTotal = draft.channels.reduce((sum, channel) => sum + channel.budget, 0);
  function set<K extends keyof MarketingPlan>(field: K, value: MarketingPlan[K]) { setDraft(current => ({ ...current, [field]: value })); }
  function setChannel(index: number, budget: number) {
    setDraft(current => ({ ...current, channels: current.channels.map((channel, i) => i === index ? { ...channel, budget } : channel) }));
  }
  function persist(next: MarketingPlan[]): boolean {
    setPlans(next);
    try { return writeJson(window.localStorage, key, next); }
    catch { return false; }
  }
  function save() {
    if (!draft.name.trim() || !draft.persona.trim() || !draft.promise.trim() || !draft.action.trim()) {
      setNotice("أكمل اسم الحملة والجمهور والوعد والفعل المطلوب قبل الحفظ."); return;
    }
    const item = { ...draft, id: draft.id || `MKT-${Date.now()}`, updatedAt: new Date().toISOString() };
    const stored = persist([item, ...plans.filter(plan => plan.id !== item.id)]);
    setDraft(blank); setEditing(false);
    setNotice(stored
      ? "حُفظت الخطة محلياً. لم تُطلق حملة ولم تُنفق ميزانية ولم تُرسل رسائل."
      : "تم تحديث العرض الحالي، لكن تعذر الحفظ في تخزين المتصفح. صدّر الخطط قبل مغادرة الصفحة.");
  }
  function edit(plan: MarketingPlan) { setDraft(plan); setEditing(true); setNotice("تعديل الخطة المحددة."); }
  function exportData() {
    const blob = new Blob([JSON.stringify({ schemaVersion: 1, scope: "SENSE / Al-Eizariya pilot", exportedAt: new Date().toISOString(), plans }, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob); const a = document.createElement("a"); a.href = url; a.download = "sense-360-marketing-plans.json"; a.click(); URL.revokeObjectURL(url);
  }
  const money = (value: number | null) => value === null ? "—" : value.toLocaleString("en-US", { maximumFractionDigits: 2 });
  return <main dir="rtl" id="main-content" className="m360-shell">
    <style>{`
      .m360-shell{min-height:100vh;background:#f4f5f1;color:#173f38;padding-bottom:60px}
      .m360-nav{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:18px 5vw;background:white;border-bottom:1px solid #dce5de}
      .m360-nav button,.m360-btn{border:1px solid #cbd9d0;border-radius:8px;padding:10px 14px;background:white;color:#24584e;font:inherit;font-size:12px;font-weight:800;cursor:pointer}
      .m360-wrap{max-width:1120px;margin:auto;padding:30px 5vw}
      .m360-wrap h1{font-size:clamp(27px,4vw,42px);margin:8px 0}.m360-muted{color:#687e73;font-size:12px;line-height:1.9}
      .m360-note{background:#f7efdc;border-right:3px solid #c79c47;padding:13px 16px;font-size:12px;line-height:1.8;margin:18px 0}
      .m360-actions{display:flex;gap:8px;flex-wrap:wrap;margin:16px 0}.m360-btn.primary{background:#0d5552;color:white;border-color:#0d5552}
      .m360-panel,.m360-card{background:white;border:1px solid #dce5de;border-radius:12px;padding:18px;margin:12px 0}
      .m360-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}.m360-field{display:grid;gap:6px;font-size:11px;font-weight:800;color:#587166}.m360-field.full{grid-column:1/-1}
      .m360-field input,.m360-field textarea,.m360-field select{width:100%;box-sizing:border-box;border:1px solid #cbd9d0;border-radius:8px;padding:11px;background:white;color:#173f38;font:inherit;font-size:12px}
      .m360-field textarea{min-height:70px}.m360-channels{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}
      .m360-channel{display:grid;grid-template-columns:1fr 110px;align-items:center;gap:8px;border:1px solid #e1e9e3;border-radius:8px;padding:10px;font-size:11px}
      .m360-channel input{width:100%;box-sizing:border-box;padding:8px;border:1px solid #cbd9d0;border-radius:6px}
      .m360-kpis{display:grid;grid-template-columns:repeat(4,1fr);gap:9px}.m360-kpi{background:#edf3ee;border-radius:9px;padding:12px}.m360-kpi strong{display:block;font-size:20px;margin-top:5px}.m360-kpi small{font-size:10px;color:#61786d}
      .m360-tag{font-size:10px;color:#9b7636;font-weight:900}.m360-card h3{margin:6px 0}.m360-card p{font-size:12px;line-height:1.8;color:#64796f}
      @media(max-width:700px){.m360-grid,.m360-channels{grid-template-columns:1fr}.m360-field.full{grid-column:auto}.m360-kpis{grid-template-columns:1fr 1fr}.m360-channel{grid-template-columns:1fr 100px}}
    `}</style>
    <header className="m360-nav"><b>SENSE · 360° MARKETING</b><div style={{display:"flex",gap:8,flexWrap:"wrap"}}><button onClick={() => onNavigate("/إدارة-الأعمال")}>إدارة الأعمال M5</button><button onClick={() => onNavigate("/مختبر-الحملات")}>العودة إلى مختبر الحملات ↗</button></div></header>
    <section className="m360-wrap">
      <span className="m360-tag">MAHARAT M4 · B2B / B2C · IMC · ROI</span>
      <h1>مخطط التسويق المتكامل 360°</h1>
      <p className="m360-muted">خطط برسالة موحدة عبر القنوات، وافصل بين سوق المؤسسات B2B وسوق الأفراد B2C. ضع الميزانية ومؤشرات الأداء قبل التنفيذ، ثم أدخل النتائج الفعلية عند توفرها.</p>
      <div className="m360-note"><b>حدود النسخة:</b> أداة تخطيط وقياس محلية. لا تنشر محتوى ولا تشغّل إعلانات ولا تتصل بـ CRM أو Analytics. لا تعتبر التوقعات نتائج، ولا تعتبر الإيرادات المدخلة إيرادات SENSE موثقة دون مستندات مستقلة.</div>
      <div className="m360-actions"><button className="m360-btn primary" onClick={() => { setDraft(blank); setEditing(false); }}>+ خطة جديدة</button><button className="m360-btn" onClick={exportData}>تصدير JSON</button></div>
      <section className="m360-panel">
        <h2>{editing ? "تعديل خطة تسويقية" : "بناء الخطة"}</h2>
        <div className="m360-grid">
          <label className="m360-field"><span>اسم الحملة</span><input value={draft.name} onChange={e => set("name", e.target.value)} placeholder="حملة اكتشاف العيزرية" /></label>
          <label className="m360-field"><span>نموذج السوق</span><select value={draft.model} onChange={e => set("model", e.target.value as MarketingPlan["model"])}><option value="B2C">B2C · أفراد وزوار</option><option value="B2B">B2B · شركات ومؤسسات وشركاء</option></select></label>
          <label className="m360-field full"><span>شخصية الجمهور / Persona</span><textarea value={draft.persona} onChange={e => set("persona", e.target.value)} placeholder="الاحتياجات، الدوافع، العوائق، سلوك القرار، وصاحب القرار في B2B." /></label>
          <label className="m360-field"><span>الوعد والرسالة الموحدة</span><textarea value={draft.promise} onChange={e => set("promise", e.target.value)} placeholder="رسالة صادقة ومتسقة عبر القنوات." /></label>
          <label className="m360-field"><span>الفعل المطلوب / CTA</span><textarea value={draft.action} onChange={e => set("action", e.target.value)} placeholder="حفظ مسار، طلب معلومات، التواصل مع مزود..." /></label>
          <label className="m360-field"><span>إجمالي الميزانية المخططة</span><input type="number" min="0" value={draft.totalBudget} onChange={e => set("totalBudget", Math.max(0, Number(e.target.value) || 0))} /></label>
          <label className="m360-field"><span>عدد العملاء المحتملين المستهدف</span><input type="number" min="0" value={draft.targetLeads} onChange={e => set("targetLeads", Math.max(0, Number(e.target.value) || 0))} /></label>
          <label className="m360-field"><span>الحالة</span><select value={draft.status} onChange={e => set("status", e.target.value as MarketingPlan["status"])}><option value="draft">مسودة</option><option value="running">قيد التنفيذ</option><option value="review">بانتظار مراجعة النتائج</option></select></label>
        </div>
        <h3>توزيع القنوات والميزانية</h3><p className="m360-muted">هذه القنوات إطار تخطيطي. وزّع المبلغ ثم قارن مجموع التوزيع بالميزانية الإجمالية.</p>
        <div className="m360-channels">{draft.channels.map((channel, index) => <label className="m360-channel" key={channel.name}><span><b>{channel.name}</b><br/><small>{channel.purpose}</small></span><input aria-label={`ميزانية ${channel.name}`} type="number" min="0" value={channel.budget} onChange={e => setChannel(index, Math.max(0, Number(e.target.value) || 0))} /></label>)}</div>
        <p className="m360-muted">مجموع توزيع القنوات: <b>{money(channelTotal)}</b> · الميزانية المخططة: <b>{money(draft.totalBudget)}</b> · الفرق: <b>{money(draft.totalBudget - channelTotal)}</b></p>
        <h3>قياس الأداء بعد التنفيذ فقط</h3>
        <div className="m360-grid">
          <label className="m360-field"><span>Leads فعلية</span><input type="number" min="0" value={draft.actualLeads} onChange={e => set("actualLeads", Math.max(0, Number(e.target.value) || 0))} /></label>
          <label className="m360-field"><span>Conversions فعلية</span><input type="number" min="0" value={draft.conversions} onChange={e => set("conversions", Math.max(0, Number(e.target.value) || 0))} /></label>
          <label className="m360-field"><span>الإيراد المنسوب للحملة</span><input type="number" min="0" value={draft.revenue} onChange={e => set("revenue", Math.max(0, Number(e.target.value) || 0))} /></label>
        </div>
        <div className="m360-kpis">
          <div className="m360-kpi"><small>ROI</small><strong>{metrics.roi === null ? "—" : `${money(metrics.roi)}%`}</strong></div>
          <div className="m360-kpi"><small>Cost per Lead</small><strong>{money(metrics.costPerLead)}</strong></div>
          <div className="m360-kpi"><small>Conversion Rate</small><strong>{metrics.conversionRate === null ? "—" : `${money(metrics.conversionRate)}%`}</strong></div>
          <div className="m360-kpi"><small>Cost per Conversion</small><strong>{money(metrics.acquisitionCost)}</strong></div>
        </div>
        <p className="m360-muted">ROI = (الإيراد المنسوب − تكلفة الحملة) ÷ تكلفة الحملة × 100. هذه حسبة على المدخلات فقط؛ لا تثبت السببية أو صحة نسبة الإيراد للحملة.</p>
        <div className="m360-actions"><button className="m360-btn primary" onClick={save}>حفظ الخطة محلياً</button><button className="m360-btn" onClick={() => { setDraft(blank); setEditing(false); }}>مسح النموذج</button></div>
      </section>
      <h2>الخطط المحفوظة</h2>
      {plans.length === 0 ? <p className="m360-muted">لا توجد خطط محفوظة بعد.</p> : plans.map(plan => <article className="m360-card" key={plan.id}><span className="m360-tag">{plan.model} · {plan.status} · {plan.id}</span><h3>{plan.name}</h3><p>{plan.promise}</p><p>الميزانية: {money(plan.totalBudget)} · Leads: {plan.actualLeads} · Conversions: {plan.conversions} · Revenue: {money(plan.revenue)}</p><div className="m360-actions"><button className="m360-btn" onClick={() => edit(plan)}>تعديل</button><button className="m360-btn" onClick={() => {
            const stored = persist(plans.filter(item => item.id !== plan.id));
            setNotice(stored ? "حُذفت الخطة من التخزين المحلي." : "حُذفت من العرض الحالي، لكن تعذر تحديث التخزين المحلي.");
          }}>حذف</button></div></article>)}
      <p role="status" className="m360-muted">{notice}</p>
    </section>
  </main>;
}
