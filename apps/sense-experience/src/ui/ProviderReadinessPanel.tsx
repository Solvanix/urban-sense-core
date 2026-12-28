import { useMemo, useState } from "react";
import {
  origins, markets, sectors, stages, reviewProviderPlan, updateEvidence, prepareProviderReviewPacket,
  type ProviderPlan, type Sector, type Origin, type Stage, type Market, type EvidenceStatus, type ReviewOfferKind
} from "../providerReadiness.js";

export function ProviderReadinessPanel({ value, onChange }: { value?: unknown; onChange: (value: ProviderPlan) => void }) {
  const review = useMemo(() => reviewProviderPlan(value), [value]);
  const { plan } = review;
  const groups = [...new Set(review.checks.map(check => check.group))];
  const { kind: offerKind, title: offerTitle, description: offerDescription } = plan.reviewOffer;
  const [includeReferences, setIncludeReferences] = useState(false);
  const [preview, setPreview] = useState("");
  const packet = prepareProviderReviewPacket(plan, { kind: offerKind, title: offerTitle, description: offerDescription, includeReferences });
  const packetText = packet ? JSON.stringify(packet, null, 2) : "";
  const previewCurrent = Boolean(preview && preview === packetText);
  function downloadPacket() {
    if (!previewCurrent) return;
    const blob = new Blob([preview], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a"); anchor.href = url; anchor.download = "sense-offer-review-draft.json"; anchor.click(); URL.revokeObjectURL(url);
  }
  function patch(change: Partial<ProviderPlan>) {
    onChange({ ...plan, ...change });
  }
  function toggleMarket(market: Market) {
    patch({ markets: plan.markets.includes(market) ? plan.markets.filter(item => item !== market) : [...plan.markets, market] });
  }
  return <section className="biz-panel" aria-labelledby="provider-readiness-title">
    <style>{`
      .provider-scope{border:0;padding:0;margin:14px 0;min-width:0}
      .provider-scope legend{font-size:12px;font-weight:800;color:#365e4c;margin-bottom:8px}
      .provider-markets{display:flex;flex-wrap:wrap;gap:10px}
      .provider-markets label{display:inline-flex;gap:8px;align-items:center;border:1px solid #cbd9d0;border-radius:8px;padding:9px 11px;font-size:12px;cursor:pointer}
      .provider-markets input{accent-color:#0d5552}
      .provider-next{background:#f0f5f1;border:1px solid #dce5de;border-radius:10px;padding:14px;margin:14px 0}
      .provider-next h3{margin:0 0 8px;font-size:15px}
      .provider-next ol{padding-inline-start:22px;margin:8px 0;font-size:13px;line-height:1.7}
      .provider-next li+li{margin-top:10px}
      .provider-next li span{display:block;color:#3e5d50;font-size:12px}
      .provider-group{border:1px solid #dce5de;border-radius:10px;padding:2px 12px;margin:10px 0}
      .provider-group summary{padding:12px 0;cursor:pointer;font-size:14px;font-weight:800}
      .provider-group summary:focus-visible{outline:3px solid #c58d2e;outline-offset:2px}
      .provider-group summary small{color:#3e5d50;display:inline-block;margin-inline-start:8px;font-weight:500}
      .provider-check{padding:10px 0 14px;border-top:1px solid #e0e8e2}
      .provider-check h4{margin:0;font-size:14px}
      .provider-check p{margin:5px 0 10px}
      .provider-check textarea{min-height:64px}
      .provider-missing{font-size:12px;color:#6d592b}
      .provider-fit{font-size:13px;line-height:1.7;margin:12px 0}
      .provider-review-required{border:1px solid #d6be85;background:#fbf5e6;border-radius:10px;padding:14px;margin:14px 0;color:#5b451d}
      .provider-review-required h3,.provider-handoff h3{font-size:15px;margin:0 0 8px}
      .provider-review-required ul{padding-inline-start:22px;line-height:1.8;font-size:13px;margin:0}
      .provider-handoff{border-top:1px solid #dce5de;padding-top:16px;margin-top:16px;min-width:0}
      .provider-handoff pre{white-space:pre-wrap;overflow-wrap:anywhere;max-height:320px;overflow:auto;border:1px solid #dce5de;background:#f9fbf8;border-radius:8px;padding:12px;font-size:11px;line-height:1.6}
      .provider-method{font-size:11px;color:#3e5d50}
    `}</style>
    <h2 id="provider-readiness-title">مساعد تطوير المشروع والوصول إلى الأسواق</h2>
    <p className="biz-muted">حدد مسار المشروع، ثم وثّق ما تعرفه وما يحتاج إلى اختبار. تحفظ الملاحظات مع خطة العمل على هذا الجهاز. لا تدخل بيانات تعريفية أو عقوداً أو أسراراً.</p>
    <div className="biz-grid">
      <label className="biz-field"><span>مجال المشروع</span><select aria-label="مجال المشروع" value={plan.sector} onChange={e => patch({ sector: e.target.value as Sector })}>
        {sectors.map(([key, label]) => <option value={key} key={key}>{label}</option>)}
      </select></label>
      <label className="biz-field"><span>بلد الانطلاق</span><select aria-label="بلد الانطلاق" value={plan.origin} onChange={e => patch({ origin: e.target.value as Origin })}>
        {origins.map(([key, label]) => <option value={key} key={key}>{label}</option>)}
      </select></label>
      <label className="biz-field full"><span>مرحلة المشروع</span><select aria-label="مرحلة المشروع" value={plan.stage} onChange={e => patch({ stage: e.target.value as Stage })}>
        {stages.map(([key, label]) => <option value={key} key={key}>{label}</option>)}
      </select></label>
    </div>
    <fieldset className="provider-scope"><legend>الأسواق المستهدفة (يمكن اختيار أكثر من سوق)</legend>
      <div className="provider-markets">{markets.map(([key, label]) => <label key={key}>
        <input type="checkbox" checked={plan.markets.includes(key)} onChange={() => toggleMarket(key)} />{label}
      </label>)}</div>
    </fieldset>
    <p className="biz-muted">{review.stageHint}</p>
    <div className="provider-fit"><b>مسار SENSE المقترح:</b> {review.senseFit}</div>
    <div className="provider-next">
      <h3>الخطوات التالية</h3>
      <p className="biz-muted" aria-live="polite">{review.documentedCount} من {review.checks.length} نقاط لها مرجع مسجل ذاتياً (غير متحقق). هذا ليس تقييماً معتمداً أو قرار جاهزية.</p>
      {review.missingScope.length > 0 && <ul className="provider-missing">{review.missingScope.map(item => <li key={item}>{item}</li>)}</ul>}
      {review.next.length > 0 ? <ol>{review.next.map(item => <li key={item.id}><b>{item.title}</b><span>{item.action}</span></li>)}</ol>
        : <p>سُجلت ملاحظات لكل النقاط الظاهرة. اطلب مراجعة الأدلة من مسؤول أو مختص؛ لا تنتقل تلقائياً إلى البيع أو النشر.</p>}
    </div>
    {review.pendingHumanReview.length > 0 && <div className="provider-review-required" aria-labelledby="provider-review-required-title">
      <h3 id="provider-review-required-title">بانتظار مراجعة بشرية</h3>
      <ul>{review.pendingHumanReview.map(check => <li key={check.id}><b>{check.title}</b> · {check.group} — {check.documented ? "مرجع ذاتي مسجل؛ لم يتحقق منه مراجع" : "المرجع لم يكتمل"}</li>)}</ul>
      <p className="biz-muted">لا يستطيع المزوّد إغلاق بنود المخاطر أو تغيير قرار المراجع في هذه النسخة المحلية.</p>
    </div>}
    <p className="biz-muted">الملاحظات المشتركة تبقى عند تغيير الخيارات؛ الملاحظات الخاصة بقطاع أو مسار سوق غير مختار لا تدخل في التقييم الحالي.</p>
    {groups.map(group => {
      const checks = review.checks.filter(check => check.group === group);
      return <details className="provider-group" key={group}>
        <summary>{group} <small>{checks.filter(check => check.documented).length}/{checks.length} مسجلة</small></summary>
        {checks.map(check => <article className="provider-check" key={check.id}>
          <h4>{check.title}</h4>
          <p className="biz-muted">{check.action}</p>
          <p className="provider-method">{check.phase} · {check.methodBasis}</p>
          <div className="biz-grid">
            <label className="biz-field"><span>حالة التوثيق: {check.title}</span><select value={check.evidence.status}
              onChange={e => onChange(updateEvidence(plan, check.id, { status: e.target.value as EvidenceStatus }))}>
              <option value="missing">يحتاج إلى بحث</option>
              <option value="planned">اختبار أو مراجعة مخططة</option>
              <option value="documented">دليل مسجل ذاتياً</option>
            </select></label>
            <label className="biz-field"><span>مرجع أو ملاحظة: {check.title}</span>
              <textarea value={check.evidence.note} maxLength={600} placeholder="مثال: اسم مصدر عام وتاريخ، أو نتيجة اختبار دون بيانات شخصية"
                onChange={e => onChange(updateEvidence(plan, check.id, { note: e.target.value }))} />
            </label>
          </div>
          {check.evidence.status === "documented" && !check.documented && <p className="provider-missing">أدخل مرجعاً أو ملاحظة بحروف أو أرقام كافية؛ لا تُحتسب العلامات وحدها كمرجع.</p>}
        </article>)}
      </details>;
    })}
    <section className="provider-handoff" aria-labelledby="provider-handoff-title">
      <h3 id="provider-handoff-title">تجهيز ملف عرض للمراجعة</h3>
      <p className="biz-muted">مسودة منتج أو تجربة بنطاق محدد، دون نسخ حقول الميزانية والتمويل. لا تُنشر ولا تُرسل إلى جهة خارجية. بيانات الإتاحة غير معروفة حتى التحقق.</p>
      <div className="biz-grid">
        <label className="biz-field"><span>نوع العرض</span><select aria-label="نوع العرض" value={offerKind} onChange={e => patch({ reviewOffer: { ...plan.reviewOffer, kind: e.target.value as ReviewOfferKind } })}><option value="product">منتج أو خدمة</option><option value="experience">تجربة سياحية</option></select></label>
        <label className="biz-field"><span>اسم العرض للمراجعة</span><input aria-label="اسم العرض للمراجعة" maxLength={160} value={offerTitle} onChange={e => patch({ reviewOffer: { ...plan.reviewOffer, title: e.target.value } })} /></label>
        <label className="biz-field full"><span>وصف مختصر غير سري</span><textarea aria-label="وصف مختصر غير سري" maxLength={1200} value={offerDescription} onChange={e => patch({ reviewOffer: { ...plan.reviewOffer, description: e.target.value } })} /></label>
      </div>
      <fieldset className="provider-scope"><legend>معلومات التوثيق</legend>
        <div className="provider-markets"><label><input type="checkbox" checked={includeReferences} onChange={e => setIncludeReferences(e.target.checked)} />إضافة نصوص المراجع التي أدخلتها (اختياري)</label></div>
      </fieldset>
      <p className="biz-muted">لا تدخل بيانات شخصية أو أسراراً أو مبالغ مالية في النص الحر. تبقى المراجع النصية مستبعدة افتراضياً. راجع كل ما سيظهر في الملف قبل تنزيله.</p>
      <div className="biz-actions">
        <button type="button" disabled={!packet} onClick={() => setPreview(packetText)}>معاينة ملف المراجعة</button>
        <button type="button" className="primary" disabled={!previewCurrent} onClick={downloadPacket}>تأكيد وتنزيل مسودة المراجعة</button>
      </div>
      {!packet && <p className="biz-muted">حدد القطاع وبلد الانطلاق وسوقاً مستهدفاً، وأدخل اسم العرض ووصفه لتجهيز المعاينة.</p>}
      {previewCurrent && <pre dir="ltr" aria-label="معاينة ملف المراجعة JSON">{preview}</pre>}
    </section>
    <p className="biz-muted">التوصيات قواعد تخطيط محلية وليست إجابة من نموذج لغوي أو بحثاً حياً. لا تحقق الامتثال أو السلامة أو الطلب ولا تنشر عروضاً أو ترسل طلبات.</p>
  </section>;
}
