import { useMemo, useState } from "react";
import {
  origins, markets, sectors, stages, reviewProviderPlan, updateEvidence, prepareProviderReviewPacket, accessFeatures, updateAccessAnswer,
  type ProviderPlan, type Sector, type Origin, type Stage, type Market, type EvidenceStatus, type ReviewOfferKind, type AccessSelfStatus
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
      <details className="provider-group">
        <summary>بطاقة الإتاحة للمراجعة</summary>
        <p className="biz-muted">أجب عن خصائص العرض نفسه، لا عن تشخيص أو هوية العميل. كل إجابة تصريح ذاتي يحتاج مراجعة بشرية؛ غير معروف لا يعني متاحاً. تاريخ الملاحظة اختياري، ولا يمثل تاريخ اعتماد.</p>
        {accessFeatures[offerKind].map(([id, label]) => {
          const answer = plan.reviewOffer.accessibility[offerKind][id];
          return <div className="biz-grid provider-check" key={id}>
            <label className="biz-field"><span>الإتاحة: {label}</span><select value={answer?.selfStatus ?? "unknown"} onChange={e => onChange(updateAccessAnswer(plan, offerKind, id, { selfStatus: e.target.value as AccessSelfStatus }))}>
              <option value="unknown">غير معروف</option>
              <option value="reported-available">أفاد المزوّد بالتوفر — غير متحقق</option>
              <option value="reported-unavailable">أفاد المزوّد بعدم التوفر — غير متحقق</option>
            </select></label>
            {answer && <label className="biz-field"><span>تاريخ الملاحظة: {label}</span><input type="date" value={answer.observedOn} onChange={e => onChange(updateAccessAnswer(plan, offerKind, id, { observedOn: e.target.value }))}/></label>}
          </div>;
        })}
      </details>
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
