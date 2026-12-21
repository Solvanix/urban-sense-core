import { useEffect, useMemo, useState } from "react";
import type { InterestReviewDecision, ProviderInterest, ProviderInterestInput, ProviderInterestStatusLookup } from "../onboarding/contracts.js";
import { configuredSenseExperienceApiBaseUrl, createProviderInterestApi } from "../onboarding/interestApi.js";
import { clearProviderDraft, readProviderDraft, writeProviderDraft } from "../onboarding/providerDraftStorage.js";
import { ProviderInvitationPage } from "./ProviderInvitationPage.js";

type Draft = {
  dataProcessing: boolean;
  humanReview: boolean;
  publicListing: boolean;
  brandName: string;
  providerType: string;
  area: string;
  contactChannel: string;
  serviceCategory: string;
  guestJourney: string;
  languages: string[];
  availability: string;
};

const emptyDraft: Draft = {
  dataProcessing: false,
  humanReview: false,
  publicListing: false,
  brandName: "",
  providerType: "",
  area: "",
  contactChannel: "",
  serviceCategory: "",
  guestJourney: "",
  languages: ["العربية"],
  availability: ""
};

const steps = ["الموافقة", "العلامة", "الخدمة", "المراجعة"];
const storageKey = "sense-experience-provider-draft-v1";

function loadDraft(): Draft {
  try {
    return readProviderDraft(window.localStorage, storageKey, emptyDraft);
  } catch {
    return emptyDraft;
  }
}

function persistDraft(draft: Draft): boolean {
  try {
    return writeProviderDraft(window.localStorage, storageKey, draft);
  } catch {
    return false;
  }
}

function removeStoredDraft(): boolean {
  try {
    return clearProviderDraft(window.localStorage, storageKey);
  } catch {
    return false;
  }
}

function updateField<K extends keyof Draft>(draft: Draft, field: K, value: Draft[K]): Draft {
  return { ...draft, [field]: value };
}

export function ProviderOnboardingApp({ initialScreen = "invite" }: { initialScreen?: "invite" | "onboarding" | "reviewer" }) {
  const [step, setStep] = useState(0);
  const [screen, setScreen] = useState<"invite" | "onboarding" | "reviewer">(initialScreen);
  const [saved, setSaved] = useState(false);
  const [storageNotice, setStorageNotice] = useState("");
  const [interests, setInterests] = useState<ProviderInterest[]>([]);
  const [reviewerMessage, setReviewerMessage] = useState("");
  const apiConfiguration = useMemo(() => {
    try {
      return { api: createProviderInterestApi(), error: "" };
    } catch (caught) {
      return { api: null, error: caught instanceof Error ? caught.message : "تعذر تهيئة خدمة المراجعة المستقلة." };
    }
  }, []);
  const interestApi = apiConfiguration.api;
  const reviewerLoginUrl = interestApi ? `${configuredSenseExperienceApiBaseUrl()}/auth/reviewer/start` : undefined;
  const [draft, setDraft] = useState<Draft>(loadDraft);

  useEffect(() => {
    const persisted = persistDraft(draft);
    setStorageNotice(persisted
      ? ""
      : "مسودة المزود متاحة في هذه الجلسة فقط؛ تخزين المتصفح محجوب أو غير متاح. انسخ المعلومات المهمة قبل إغلاق الصفحة.");
  }, [draft]);

  const guidance = useMemo(() => {
    const prompts: string[] = [];
    if (!draft.brandName) prompts.push("ابدأ باسم العلامة الذي تريد أن يراه الزائر، لا بالاسم القانوني إن لم ترغب في نشره.");
    if (!draft.serviceCategory) prompts.push("ما نوع التجربة أو الخدمة الأولى التي يستطيع الضيف فهمها خلال ثوانٍ؟");
    if (draft.guestJourney.trim().length < 60) prompts.push("صف رحلة الضيف: كيف يصل، ماذا يحدث، وكيف تنتهي التجربة؟");
    if (!draft.availability) prompts.push("اذكر ملاحظة واقعية عن التوفر أو الحجز، من دون وعد بتوافر حي.");
    if (!draft.publicListing) prompts.push("لن يظهر أي ملف للعامة ما لم توافق صراحة على النشر بعد المراجعة.");
    return prompts.slice(0, 2);
  }, [draft]);

  const canContinue = [
    draft.dataProcessing && draft.humanReview,
    Boolean(draft.brandName.trim() && draft.providerType && draft.area.trim()),
    Boolean(draft.serviceCategory.trim() && draft.guestJourney.trim().length >= 20)
  ][step] ?? true;

  function saveDraft() {
    const persisted = persistDraft(draft);
    setSaved(persisted);
    setStorageNotice(persisted
      ? "حُفظت المسودة على هذا الجهاز فقط؛ لم تُرسل إلى المراجعة ولم تُنشر."
      : "تعذر حفظ المسودة في المتصفح. بقيت متاحة لهذه الجلسة فقط؛ انسخ المعلومات المهمة قبل إغلاق الصفحة.");
    window.setTimeout(() => setSaved(false), 2000);
  }

  function clearDraft() {
    const cleared = removeStoredDraft();
    setDraft(emptyDraft);
    setStep(0);
    setStorageNotice(cleared
      ? "أُعيدت المسودة إلى حالة فارغة."
      : "أُعيدت المسودة لهذه الجلسة، لكن تعذر حذف النسخة المحفوظة في المتصفح.");
  }

  useEffect(() => {
    if (screen !== "reviewer") return;
    if (!interestApi) {
      setInterests([]);
      setReviewerMessage(apiConfiguration.error);
      return;
    }
    let active = true;
    interestApi.providerInterest.listForReview.query().then((records) => {
      if (active) {
        setInterests(records);
        setReviewerMessage("");
      }
    }).catch(() => {
      if (active) {
        setInterests([]);
        setReviewerMessage("هذه المساحة لا تعرض أي بيانات قبل التحقق من جلسة المراجع المستقلة ودوره الفعّال.");
      }
    });
    return () => { active = false; };
  }, [screen, interestApi, apiConfiguration.error]);

  async function saveInterest(input: ProviderInterestInput) {
    if (!interestApi) throw new Error("خدمة SENSE Experience المستقلة غير مفعلة؛ لا تُرسل بيانات مزود حقيقية في هذه المعاينة.");
    return interestApi.providerInterest.submit.mutate(input);
  }

  async function lookupInterestStatus(input: ProviderInterestStatusLookup) {
    if (!interestApi) throw new Error("خدمة SENSE Experience المستقلة غير مفعلة؛ لا يمكن التحقق من حالة طلب حقيقي في هذه المعاينة.");
    return interestApi.providerInterest.lookupStatus.query(input);
  }

  async function decideInterest(interestId: string, outcome: InterestReviewDecision["outcome"], reason: string) {
    if (!interestApi) throw new Error("خدمة المراجعة المستقلة غير مفعلة.");
    await interestApi.providerInterest.decide.mutate({ interestId, outcome, reason });
    const records = await interestApi.providerInterest.listForReview.query();
    setInterests(records);
  }

  return (
    <main id="main-content" tabIndex={-1} className="app-shell">
      <section className="topbar">
        <div className="brand-lockup">
          <span className="brand-mark" aria-hidden="true">س</span>
          <div>
            <p className="eyebrow">SENSE EXPERIENCE</p>
            <h1>ملف مزود الخدمة</h1>
          </div>
        </div>
        <div className="mode-control" aria-label="التنقل داخل المعاينة">
          <button className={screen === "invite" ? "active" : ""} onClick={() => setScreen("invite")}>الدعوة</button>
          <button className={screen === "onboarding" ? "active" : ""} onClick={() => setScreen("onboarding")}>مسار الملف</button>
          <button className={screen === "reviewer" ? "active" : ""} onClick={() => setScreen("reviewer")}>المراجعة المقيدة</button>
        </div>
      </section>

      <section className="invite-banner" role="status">
        <p><strong>تجربة مزودين محدودة:</strong> هل تقدم خدمة أو تجربة؟ ابدأ بتسجيل اهتمامك، وسنراجع ملاءمة الملف قبل أي نشر.</p>
        <button onClick={() => setScreen("invite")}>أبدِ اهتمامك</button>
      </section>
      {storageNotice && <p className="notice" role="status">{storageNotice}</p>}

      {screen === "invite" ? <ProviderInvitationPage onOpenOnboarding={() => setScreen("onboarding")} onSubmitInterest={saveInterest} onLookupStatus={lookupInterestStatus} /> : screen === "reviewer" ? (
        <ReviewerQueue interests={interests} message={reviewerMessage} reviewerLoginUrl={reviewerLoginUrl} onDecide={decideInterest} />
      ) : (
        <>
          <section className="notice" role="note">
            <strong>معاينة للنواة:</strong> لا يوجد نشر عام أو حجز أو دفع في هذه المرحلة. تُحفظ مسودة الملف على جهازك، أما طلب الاهتمام فلا يرسل إلا إلى الخدمة المستقلة بعد تفعيلها.
          </section>
        <div className="workspace">
          <section className="form-panel">
            <div className="progress" aria-label={`الخطوة ${step + 1} من ${steps.length}`}>
              {steps.map((label, index) => (
                <button key={label} className={index === step ? "current" : index < step ? "done" : ""} onClick={() => index <= step && setStep(index)}>
                  <span>{index + 1}</span>{label}
                </button>
              ))}
            </div>

            {step === 0 && <ConsentStep draft={draft} setDraft={setDraft} />}
            {step === 1 && <BrandStep draft={draft} setDraft={setDraft} />}
            {step === 2 && <ServiceStep draft={draft} setDraft={setDraft} />}
            {step === 3 && <ReviewStep draft={draft} />}

            <div className="form-actions">
              <button className="quiet" onClick={clearDraft}>بدء مسودة جديدة</button>
              <div>
                {step > 0 && <button className="secondary" onClick={() => setStep(step - 1)}>السابق</button>}
                {step < steps.length - 1 ? (
                  <button className="primary" disabled={!canContinue} onClick={() => setStep(step + 1)}>حفظ ومتابعة</button>
                ) : (
                  <button className="primary" disabled={!draft.publicListing} onClick={saveDraft}>{saved ? "حُفظت المسودة" : "حفظ للمراجعة"}</button>
                )}
              </div>
            </div>
          </section>

          <aside className="guidance-panel">
            <p className="eyebrow">المساعد الإرشادي</p>
            <h2>نساعدك على ألا تفوت معلومة يحتاجها الضيف.</h2>
            <p>لن نضيف مميزات أو أرقامًا من عندنا. ستكون كل عبارة مسودة منك وقابلة للمراجعة.</p>
            <div className="prompt-stack">
              {guidance.map((prompt) => <article key={prompt}><span>سؤال مقترح</span><p>{prompt}</p></article>)}
              {!guidance.length && <article className="ready"><span>الملف متماسك</span><p>أكملت المعلومات الأساسية. راجع ما توافق على نشره ثم أرسله للمراجعة البشرية.</p></article>}
            </div>
            <div className="trust-note"><b>قاعدة الثقة</b><br />سيظهر للمراجع الفرق بين ما أفدت به وما تم التحقق منه.</div>
          </aside>
        </div>
        </>
      )}
    </main>
  );
}

function ConsentStep({ draft, setDraft }: { draft: Draft; setDraft: (value: Draft) => void }) {
  return <div className="step-content"><p className="eyebrow">01 — موافقة واضحة</p><h2>قبل أن نبدأ، ما الذي توافق عليه؟</h2><p className="lead">تُستخدم بياناتك لتجهيز ملف ومراجعته. لا يظهر شيء للعامة إلا ما توافق عليه لاحقًا.</p><label className="check-row"><input type="checkbox" checked={draft.dataProcessing} onChange={(event) => setDraft(updateField(draft, "dataProcessing", event.target.checked))} />أوافق على معالجة المعلومات اللازمة لإعداد الملف.</label><label className="check-row"><input type="checkbox" checked={draft.humanReview} onChange={(event) => setDraft(updateField(draft, "humanReview", event.target.checked))} />أوافق على أن يراجع الملف شخص مختص قبل نشره.</label><label className="check-row optional"><input type="checkbox" checked={draft.publicListing} onChange={(event) => setDraft(updateField(draft, "publicListing", event.target.checked))} />أرغب في إرسال الملف للمراجعة بهدف النشر العام عند اكتماله.</label></div>;
}

function BrandStep({ draft, setDraft }: { draft: Draft; setDraft: (value: Draft) => void }) {
  return <div className="step-content"><p className="eyebrow">02 — هوية العلامة</p><h2>من أنتم، وأين تقدمون خدمتكم؟</h2><div className="field-grid"><Field label="اسم العلامة الذي يراه الزائر" value={draft.brandName} onChange={(value) => setDraft(updateField(draft, "brandName", value))} placeholder="مثال: اسم علامتك" /><SelectField label="نوع المزود" value={draft.providerType} onChange={(value) => setDraft(updateField(draft, "providerType", value))} options={["مطعم أو تجربة طعام", "إقامة", "مرشد", "مركز ثقافي", "حرفي", "تجربة أو نشاط", "مؤسسة"]} /><Field label="المنطقة أو المدينة" value={draft.area} onChange={(value) => setDraft(updateField(draft, "area", value))} placeholder="المنطقة التي تريد إظهارها" /><SelectField label="قناة الاستفسار المفضلة" value={draft.contactChannel} onChange={(value) => setDraft(updateField(draft, "contactChannel", value))} options={["طلب تواصل من المنصة", "موقعكم الإلكتروني", "رابط حجز معتمد"]} /></div></div>;
}

function ServiceStep({ draft, setDraft }: { draft: Draft; setDraft: (value: Draft) => void }) {
  const toggleLanguage = (language: string) => setDraft(updateField(draft, "languages", draft.languages.includes(language) ? draft.languages.filter((item) => item !== language) : [...draft.languages, language]));
  return <div className="step-content"><p className="eyebrow">03 — الخدمة الأولى</p><h2>صف التجربة كما يعيشها الضيف.</h2><div className="field-grid"><Field label="فئة الخدمة أو التجربة" value={draft.serviceCategory} onChange={(value) => setDraft(updateField(draft, "serviceCategory", value))} placeholder="مثال: تجربة طعام محلية" /><div className="field"><span>لغات الاستقبال أو المعلومات</span><div className="chip-row">{["العربية", "English"].map((language) => <button type="button" key={language} className={draft.languages.includes(language) ? "chip selected" : "chip"} onClick={() => toggleLanguage(language)}>{language}</button>)}</div></div></div><label className="field full"><span>كيف تبدأ تجربة الضيف، وماذا يحدث حتى النهاية؟</span><textarea value={draft.guestJourney} onChange={(event) => setDraft(updateField(draft, "guestJourney", event.target.value))} placeholder="اكتب ما يحدث فعليًا، بما في ذلك أي حجز أو نقطة لقاء أو خطوة يحتاج الضيف معرفتها." rows={6} /><small>{draft.guestJourney.length}/1800 حرف</small></label><Field label="ملاحظة عن التوفر أو الحجز (اختيارية)" value={draft.availability} onChange={(value) => setDraft(updateField(draft, "availability", value))} placeholder="مثل: يستحسن الاستفسار قبل الزيارة" /></div>;
}

function ReviewStep({ draft }: { draft: Draft }) {
  return <div className="step-content"><p className="eyebrow">04 — ما الذي سيراجعه الإنسان؟</p><h2>راجع المسودة قبل إرسالها.</h2><div className="summary-card"><div><span>العلامة</span><b>{draft.brandName || "لم تكتب بعد"}</b></div><div><span>الفئة</span><b>{draft.serviceCategory || "لم تحدد بعد"}</b></div><div><span>المنطقة</span><b>{draft.area || "لم تحدد بعد"}</b></div><div><span>النشر العام</span><b>{draft.publicListing ? "موافقة مبدئية للمراجعة" : "لم تمنح موافقة نشر"}</b></div></div><article className="review-explainer"><b>ماذا يحدث بعد الحفظ؟</b><p>يرى المراجع بيانات الاتصال داخل مساحة خاصة، ويتحقق من ادعاءات الخدمة قبل ظهورها. لا يعني حفظ المسودة أن الملف أو أي ادعاء أصبح عامًا.</p></article></div>;
}

function ReviewerQueue({ interests, message, reviewerLoginUrl, onDecide }: { interests: ProviderInterest[]; message: string; reviewerLoginUrl?: string; onDecide: (interestId: string, outcome: InterestReviewDecision["outcome"], reason: string) => Promise<void> }) {
  return <section className="reviewer-view">
    <div>
      <p className="eyebrow">مساحة مراجعة منفصلة</p>
      <h2>كل اهتمام ينتظر قرارًا واضحًا ومسببًا.</h2>
      <p className="lead">لا تظهر هذه المساحة بيانات الاتصال إلا بعد جلسة مراجع مستقلة ودور فعّال مسجل في SENSE Experience. ولا يتحول طلب الاهتمام إلى ملف مزود إلا بعد دعوة صريحة.</p>
    </div>
    <div className="reviewer-notice" role="note"><b>قاعدة الحماية:</b> لا توجد صلاحية مراجعة بمجرد فتح الصفحة. يلزم دخول مستقل وهوية فعّالة ودور مراجع مسجل، وتظل بيانات الاتصال خارج أي واجهة عامة.</div>
    {message ? <div className="empty-queue"><p className="eyebrow">وصول مقيّد</p><h3>{message}</h3>{reviewerLoginUrl && <button className="primary" onClick={() => { window.location.assign(reviewerLoginUrl); }}>دخول المراجع المستقل</button>}<p>لن ينشئ النظام سجلات تجريبية أو مزودين وهميين لملء هذه القائمة.</p></div> : interests.length === 0 ? <div className="empty-queue"><p className="eyebrow">لا توجد طلبات محفوظة</p><h3>لا تُعرض السجلات إلا من الخدمة المستقلة بعد تحقق الهوية.</h3><p>لن ينشئ النظام سجلات تجريبية أو مزودين وهميين لملء هذه القائمة.</p></div> : (
      <div className="queue-list">{interests.map((interest) => <InterestReviewCard key={interest.id} interest={interest} onDecide={onDecide} />)}</div>
    )}
  </section>;
}

function InterestReviewCard({ interest, onDecide }: { interest: ProviderInterest; onDecide: (interestId: string, outcome: InterestReviewDecision["outcome"], reason: string) => void }) {
  const [reason, setReason] = useState(interest.reviewDecision?.reason ?? "");
  const [error, setError] = useState("");
  const decided = Boolean(interest.reviewDecision);

  async function submitDecision(outcome: InterestReviewDecision["outcome"]) {
    try {
      await onDecide(interest.id, outcome, reason);
      setError("");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "تعذر حفظ قرار المراجعة.");
    }
  }

  return <article className="interest-card">
    <header><div><span>طلب اهتمام خاص</span><h3>{interest.brandName}</h3><p>{interest.area} · {interest.providerType}</p></div><b className={`status status-${interest.status}`}>{interest.status === "interest_submitted" ? "بانتظار المراجعة" : interest.status === "invited_to_onboard" ? "دُعي للمسار" : "خارج نطاق التجربة"}</b></header>
    <p className="interest-description">{interest.shortDescription}</p>
    <dl className="private-details"><div><dt>المسؤول</dt><dd>{interest.contactName}</dd></div><div><dt>قناة الاتصال الخاصة</dt><dd>{interest.contactChannel}</dd></div><div><dt>وقت التسجيل</dt><dd>{new Date(interest.createdAt).toLocaleString("ar")}</dd></div></dl>
    {decided ? <div className="decision-record"><b>قرار المراجع: {interest.reviewDecision?.outcome === "invited_to_onboard" ? "دعوة لاستكمال الملف" : "ليس ضمن التجربة الحالية"}</b><p>{interest.reviewDecision?.reason}</p></div> : <div className="decision-form"><label className="field full"><span>سبب القرار</span><textarea value={reason} onChange={(event) => setReason(event.target.value)} placeholder="اكتب سببًا واضحًا لصاحب الطلب، بثمانية أحرف على الأقل." rows={3} /></label>{error && <p className="form-error" role="alert">{error}</p>}<div className="review-actions"><button className="secondary" onClick={() => submitDecision("not_in_current_pilot")}>ليس ضمن التجربة</button><button className="primary" onClick={() => submitDecision("invited_to_onboard")}>دعوة لاستكمال الملف</button></div></div>}
  </article>;
}

function Field({ label, value, onChange, placeholder }: { label: string; value: string; onChange: (value: string) => void; placeholder: string }) {
  return <label className="field"><span>{label}</span><input value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} /></label>;
}

function SelectField({ label, value, onChange, options }: { label: string; value: string; onChange: (value: string) => void; options: string[] }) {
  return <label className="field"><span>{label}</span><select value={value} onChange={(event) => onChange(event.target.value)}><option value="">اختر</option>{options.map((option) => <option key={option} value={option}>{option}</option>)}</select></label>;
}
