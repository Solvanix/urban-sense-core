import { useState } from "react";
import type { ExperienceDraft } from "../onboarding/experienceCard.js";
import { createWaterStoneDraft, previewWaterStoneJourney, waterStoneModules, waterStonePresets, waterStoneSource, type JourneyMode, type WaterStoneModuleId } from "../onboarding/waterStoneJourney.js";

const modes: { id: JourneyMode; label: string }[] = [
  { id: "discover", label: "Discover · اكتشف القصة" },
  { id: "explore", label: "Explore · استكشف العلاقات" },
  { id: "experience", label: "Experience · طبّق ما تعلمته" }
];

export function WaterStoneTemplate({ onApply }: { onApply: (draft: ExperienceDraft) => void }) {
  const [mode, setMode] = useState<JourneyMode>("discover");
  const [modules, setModules] = useState<WaterStoneModuleId[]>([...waterStonePresets.discover]);

  const preview = modules.length ? previewWaterStoneJourney(mode, modules) : null;

  function selectMode(next: JourneyMode) {
    setMode(next);
    setModules([...waterStonePresets[next]]);
  }

  function toggle(id: WaterStoneModuleId) {
    setModules((current) => current.includes(id) ? current.filter((item) => item !== id) : current.length < 3 ? [...current, id] : current);
  }

  return <section className="studio-form" aria-labelledby="water-stone-template-title">
    <p className="eyebrow">SENSE / CUSTOM JOURNEYS</p>
    <h2 id="water-stone-template-title">حكايات الماء والصخر</h2>
    <p>حوّل قصة محلية عن الماء إلى تصور تعليمي مرن. اختر مستوى التفاعل ثم نشاطًا إلى ثلاثة أنشطة.</p>
    <p role="note">هنا نصمم مسودة خاصة، لا نعرض زيارة للبئر أو حجزًا. المصدر تقرير أرشيفي من {waterStoneSource.publishedOn}؛ الواقع الحالي والوصول والسلامة لم تُتحقق بعد.</p>
    <p><a href={waterStoneSource.url} target="_blank" rel="noreferrer">المصدر: {waterStoneSource.publisher}</a></p>
    <fieldset className="access-fieldset"><legend>مستوى التجربة</legend><div>{modes.map((item) => <label key={item.id}><input type="radio" name="water-stone-mode" checked={mode === item.id} onChange={() => selectMode(item.id)} />{item.label}</label>)}</div></fieldset>
    <fieldset className="access-fieldset"><legend>اختر أجزاء تجربتك ({modules.length}/3)</legend><div>{waterStoneModules.map((item) => <label key={item.id}><input type="checkbox" checked={modules.includes(item.id)} disabled={modules.length === 3 && !modules.includes(item.id)} onChange={() => toggle(item.id)} />{item.label}</label>)}</div></fieldset>
    <section className="studio-boundary" aria-label="ما المتوقع أن تتعلمه" aria-live="polite">
      <h3>ماذا سأستفيد من اختياري؟</h3>
      {preview ? <><ul>{preview.activities.map((item) => <li key={item.id}><strong>{item.label}:</strong> {item.outcome}</li>)}</ul><p>وقت جلسة تعليمي مقترح: {preview.suggestedMinutes} دقيقة، يشمل تمهيدًا وختامًا. تقدير للتصميم فقط؛ لا يشمل التنقل ولا يؤكد توفر نشاط أو موقع.</p></> : <p>اختر وحدة واحدة على الأقل لمعاينة الفوائد التعليمية.</p>}
    </section>
    <p>التحميل يستبدل الحقول المعروضة في النموذج، ولن يستبدل المسودة المحفوظة حتى تضغط زر الحفظ.</p>
    <button type="button" className="secondary" disabled={!modules.length} onClick={() => onApply(createWaterStoneDraft(mode, modules))}>تحميل التصور إلى بطاقة التجربة</button>
  </section>;
}
