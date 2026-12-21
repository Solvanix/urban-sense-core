import { useEffect, useState, type FormEvent } from "react";
import type { DestinationPlace } from "../destinations/destinationPlaceContract.js";
import { configuredSenseExperienceApiBaseUrl, createProviderInterestApi } from "../onboarding/interestApi.js";

type Api = ReturnType<typeof createProviderInterestApi>;
type Access = { authenticated: boolean; role: "reviewer" | "administrator" | null };

const unverifiedAccessibility = {
  stepFree: { status: "not_verified" }, steps: { status: "not_verified" }, ramp: { status: "not_verified" },
  lift: { status: "not_verified" }, accessibleToilet: { status: "not_verified" }, seating: { status: "not_verified" },
  surface: { status: "not_verified" }, gradient: { status: "not_verified" }, hearingSupport: { status: "not_verified" },
  visualSupport: { status: "not_verified" }, sensoryNotes: { status: "not_verified" }, restPoints: { status: "not_verified" }
} as const;

const statusLabels: Record<DestinationPlace["status"], string> = {
  draft: "مسودة",
  needs_review: "بانتظار المراجعة",
  verified: "تم التحقق",
  published: "منشور",
  archived: "مؤرشف"
};

export function DestinationReviewWorkspace({ onNavigate }: { onNavigate: (href: string) => void }) {
  const [api, setApi] = useState<Api | null>(null);
  const [access, setAccess] = useState<Access | null>(null);
  const [places, setPlaces] = useState<DestinationPlace[]>([]);
  const [message, setMessage] = useState("جارٍ التحقق من جلسة المراجع...");
  const [busy, setBusy] = useState(false);
  const [placeId, setPlaceId] = useState("");
  const [destinationId, setDestinationId] = useState("al-eizariya");
  const [nameAr, setNameAr] = useState("");
  const [nameEn, setNameEn] = useState("");
  const [summary, setSummary] = useState("");
  const [category, setCategory] = useState<DestinationPlace["category"]>("heritage_site");
  const [visibility, setVisibility] = useState<"private" | "public">("private");
  const [evidenceById, setEvidenceById] = useState<Record<string, string>>({});
  const [reasonById, setReasonById] = useState<Record<string, string>>({});
  const [expandedHistory, setExpandedHistory] = useState<Record<string, boolean>>({});
  const [eventsById, setEventsById] = useState<Record<string, Array<{
    id: string; action: string; fromStatus: DestinationPlace["status"] | null;
    toStatus: DestinationPlace["status"]; occurredAt: string; reason?: string; evidenceRef?: string;
  }>>>({});
  const [historyLoading, setHistoryLoading] = useState<Record<string, boolean>>({});

  async function refresh(client: Api) {
    const records = await client.destinationPlaces.listForReview.query();
    setPlaces(records);
  }

  useEffect(() => {
    let active = true;
    try {
      const client = createProviderInterestApi();
      setApi(client);
      client.destinationPlaces.access.query().then(async (result) => {
        if (!active) return;
        setAccess(result);
        if (!result.authenticated) {
          setMessage("تحتاج هذه المساحة إلى جلسة مراجع مستقلة. لم يتم تحميل أي سجلات.");
          return;
        }
        const records = await client.destinationPlaces.listForReview.query();
        if (!active) return;
        setPlaces(records);
        setMessage(records.length ? "" : "لا توجد سجلات في قائمة المراجعة أو النشر بعد.");
      }).catch(() => {
        if (active) setMessage("تعذر التحقق من جلسة المراجع أو الاتصال بخدمة الوجهات.");
      });
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "خدمة الوجهات غير مهيأة.");
    }
    return () => { active = false; };
  }, []);

  async function createPlace(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!api || access?.role !== "administrator") return;
    setBusy(true);
    setMessage("");
    try {
      const place = await api.destinationPlaces.createForReview.mutate({
        id: placeId.trim(),
        destinationId: destinationId.trim(),
        category,
        name: { ar: nameAr.trim(), ...(nameEn.trim() ? { en: nameEn.trim() } : {}) },
        ...(summary.trim() ? { summary: summary.trim() } : {}),
        accessibility: unverifiedAccessibility,
        visibility
      });
      setPlaceId(""); setNameAr(""); setNameEn(""); setSummary("");
      await refresh(api);
      setMessage(`أُنشئ سجل ${place.name.ar} في قائمة المراجعة. خصائص الوصولية بقيت «غير متحققة».`);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "تعذر إنشاء سجل المراجعة.");
    } finally {
      setBusy(false);
    }
  }

  async function transition(place: DestinationPlace, action: "request_changes" | "verify" | "publish" | "archive") {
    if (!api) return;
    setBusy(true);
    setMessage("");
    try {
      await api.destinationPlaces.transition.mutate({
        placeId: place.id,
        action,
        ...(reasonById[place.id]?.trim() ? { reason: reasonById[place.id].trim() } : {}),
        ...(evidenceById[place.id]?.trim() ? { evidenceRef: evidenceById[place.id].trim() } : {})
      });
      await refresh(api);
      setMessage(`تم تسجيل الإجراء «${action}» على السجل ${place.name.ar}.`);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "تعذر تنفيذ الإجراء.");
    } finally {
      setBusy(false);
    }
  }

  const loginUrl = (() => {
    try { return `${configuredSenseExperienceApiBaseUrl()}/auth/reviewer/start`; }
    catch { return undefined; }
  })();

  return <main className="destination-review" id="main-content" dir="rtl">
    <style>{`
      .destination-review{min-height:100vh;background:#f4f3ed;color:#173f38;padding:0 0 56px;font-family:inherit}
      .dr-nav{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:16px clamp(16px,4vw,48px);background:#fbfbf7;border-bottom:1px solid #d8e1d9}
      .dr-brand{font-weight:900;color:#0d5552}.dr-brand small{display:block;font-size:10px;color:#a17b36;letter-spacing:.12em}
      .dr-wrap{max-width:1120px;margin:auto;padding:28px clamp(16px,4vw,48px)}
      .dr-heading{display:flex;justify-content:space-between;align-items:end;gap:16px;flex-wrap:wrap}
      .dr-kicker{color:#9a7534;font:700 11px monospace;letter-spacing:.12em}
      .dr-heading h1{font-size:clamp(28px,4vw,44px);margin:8px 0}
      .dr-heading p{max-width:680px;color:#64786f;line-height:1.9;font-size:14px}
      .dr-btn{display:inline-flex;align-items:center;justify-content:center;text-decoration:none;min-height:44px;border:1px solid #c5d5cb;border-radius:9px;padding:10px 14px;background:white;color:#24584e;font:inherit;font-weight:800;cursor:pointer}
      .dr-btn.primary{background:#0d5552;color:white;border-color:#0d5552}
      .dr-btn:disabled{opacity:.55;cursor:not-allowed}
      .dr-btn:focus-visible,.dr-field input:focus-visible,.dr-field select:focus-visible,.dr-field textarea:focus-visible{outline:3px solid #c18d2c;outline-offset:2px}
      .dr-boundary{margin:18px 0;padding:14px 16px;border-right:4px solid #c79c47;background:#f6eedb;color:#6d592b;line-height:1.9;font-size:13px}
      .dr-panel{margin:18px 0;padding:18px;border:1px solid #d8e2da;border-radius:14px;background:white}
      .dr-panel h2{margin:0 0 12px;font-size:20px}
      .dr-form{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
      .dr-field{display:grid;gap:6px;color:#526d62;font-size:12px;font-weight:800}
      .dr-field.full{grid-column:1/-1}
      .dr-field input,.dr-field select,.dr-field textarea{width:100%;min-height:44px;border:1px solid #cbd9d0;border-radius:8px;background:#fff;padding:10px 12px;color:#173f38;font:inherit;font-size:14px}
      .dr-field textarea{resize:vertical}
      .dr-help{color:#71847a;font-size:12px;line-height:1.8;font-weight:400}
      .dr-list{display:grid;gap:12px}
      .dr-place{border:1px solid #d8e2da;border-radius:12px;background:white;padding:18px}
      .dr-place-head{display:flex;align-items:start;justify-content:space-between;gap:12px;flex-wrap:wrap}
      .dr-place h3{margin:0;font-size:18px}.dr-place p{color:#64786f;line-height:1.8;font-size:13px}
      .dr-status{display:inline-block;padding:6px 10px;border-radius:20px;background:#f5eddb;color:#755c25;font-size:11px;font-weight:800}
      .dr-status.verified{background:#e5f1e8;color:#2f6c4d}.dr-status.published{background:#e6edf4;color:#345d82}
      .dr-controls{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:12px}
      .dr-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}
      .dr-message{padding:12px 14px;border-radius:8px;background:#eaf1eb;color:#456b58;line-height:1.8;font-size:13px}
      .dr-empty{padding:24px;text-align:center;color:#64786f;border:1px dashed #cbd9d0;border-radius:12px;background:#fff}
      .dr-history{margin-top:14px;padding:14px;border-radius:10px;background:#f5f7f3;border:1px solid #dce6dc}
      .dr-history-list{display:grid;gap:10px;margin:10px 0 0;padding:0;list-style:none}
      .dr-history-item{border-right:2px solid #b8cdbd;padding:4px 12px;color:#45675b;font-size:12px;line-height:1.8}
      .dr-history-item time{display:block;color:#77877e;font-size:11px}
      .dr-history-item p{margin:2px 0}
      @media(max-width:640px){.dr-form,.dr-controls{grid-template-columns:1fr}.dr-field.full{grid-column:auto}.dr-heading{display:block}.dr-nav{align-items:flex-start}.dr-place{padding:14px}}
    `}</style>
    <header className="dr-nav">
      <div className="dr-brand">SENSE <small>DESTINATION REVIEW</small></div>
      <button className="dr-btn" onClick={() => onNavigate("/")}>العودة إلى المنصة</button>
    </header>
    <section className="dr-wrap">
      <div className="dr-heading">
        <div><p className="dr-kicker">AL-EIZARIYA · SECURE WORKSPACE</p><h1>مراجعة بيانات الوجهة</h1><p>إدارة سجلات المعالم من خلال خدمة SENSE Experience وصلاحيات المراجعين المعتمدة. لا تُعرض هنا بيانات عامة ولا تُستخدم بيانات تجريبية لتعبئة القائمة.</p></div>
      </div>
      <div className="dr-boundary"><b>قاعدة الثقة:</b> حالة النشر منفصلة عن حالة الوصولية. جميع خصائص الوصول تبدأ «غير متحققة»، ولا يمكن تأكيدها دون دليل محدد ومؤرخ ضمن سجل البيانات.</div>
      {access && !access.authenticated && <div className="dr-panel"><h2>دخول المراجع مطلوب</h2><p className="dr-help">{message}</p>{loginUrl && <a href={loginUrl} className="dr-btn primary">دخول المراجع المستقل</a>}</div>}
      {!access && <div className="dr-panel"><h2>تعذر تحميل الصلاحيات</h2><p className="dr-help">{message}</p></div>}
      {access?.authenticated && <>
        <div className="dr-panel"><p className="dr-kicker">صلاحية الجلسة</p><h2>{access.role === "administrator" ? "مدير النظام" : "مراجع"}</h2><p className="dr-help">تُشتق الصلاحية من جلسة الخادم، ولا تقبل الواجهة دورًا أو هوية من مدخلات المستخدم.</p></div>
        {access.role === "administrator" && <section className="dr-panel">
          <h2>إضافة سجل إلى قائمة المراجعة</h2>
          <form className="dr-form" onSubmit={createPlace}>
            <label className="dr-field">معرّف السجل<input value={placeId} onChange={e=>setPlaceId(e.target.value)} required minLength={3} maxLength={81} pattern="[a-z0-9][a-z0-9-]{2,80}" placeholder="al-eizariya-church" /></label>
            <label className="dr-field">معرّف الوجهة<input value={destinationId} onChange={e=>setDestinationId(e.target.value)} required minLength={3} maxLength={81} pattern="[a-z0-9][a-z0-9-]{2,80}" /></label>
            <label className="dr-field">الاسم بالعربية<input value={nameAr} onChange={e=>setNameAr(e.target.value)} required minLength={2} maxLength={160} /></label>
            <label className="dr-field">الاسم بالإنجليزية (اختياري)<input value={nameEn} onChange={e=>setNameEn(e.target.value)} maxLength={160} /></label>
            <label className="dr-field">التصنيف<select value={category} onChange={e=>setCategory(e.target.value as DestinationPlace["category"])}><option value="religious_site">موقع ديني</option><option value="heritage_site">موقع تراثي</option><option value="museum">متحف</option><option value="craft_site">موقع حرفي</option><option value="nature_site">موقع طبيعي</option><option value="service">خدمة</option><option value="other">أخرى</option></select></label>
            <label className="dr-field">الرؤية الأولية<select value={visibility} onChange={e=>setVisibility(e.target.value as "private"|"public")}><option value="private">خاص</option><option value="public">مسموح بالنشر بعد التحقق</option></select></label>
            <label className="dr-field full">وصف أولي<textarea rows={3} value={summary} onChange={e=>setSummary(e.target.value)} maxLength={1000} /></label>
            <p className="dr-help full">لن تُملأ معلومات الوصولية افتراضيًا. ستظل الأبعاد الاثنا عشر «غير متحققة» حتى يضيف فريق المراجعة أدلة موثقة.</p>
            <div className="dr-actions full"><button className="dr-btn primary" disabled={busy}>إضافة للمراجعة</button></div>
          </form>
        </section>}
        <section className="dr-panel"><h2>قائمة المراجعة والنشر</h2>
          {places.length === 0 ? <div className="dr-empty">لا توجد سجلات في هذه القائمة حاليًا.</div> : <div className="dr-list">{places.map(place=><article className="dr-place" key={place.id}>
            <div className="dr-place-head"><div><h3>{place.name.ar}{place.name.en ? ` · ${place.name.en}` : ""}</h3><p>{place.id} · {place.destinationId} · {place.category}</p></div><span className={`dr-status ${place.status}`}>{statusLabels[place.status]}</span></div>
            {place.summary && <p>{place.summary}</p>}
            <p className="dr-help">الرؤية: {place.visibility === "public" ? "مسموح بالنشر بعد التحقق" : "خاص"} · آخر تحديث: {new Date(place.updatedAt).toLocaleString("ar")}</p>
            {place.status === "needs_review" && <div className="dr-controls">
              <label className="dr-field">مرجع الدليل للتحقق<input value={evidenceById[place.id] ?? ""} onChange={e=>setEvidenceById(current=>({...current,[place.id]:e.target.value}))} placeholder="مرجع تقرير أو زيارة أو وثيقة" /></label>
              <label className="dr-field">سبب طلب التعديل<input value={reasonById[place.id] ?? ""} onChange={e=>setReasonById(current=>({...current,[place.id]:e.target.value}))} placeholder="سبب واضح من 8 أحرف على الأقل" /></label>
            </div>}
            <div className="dr-actions">
              {place.status === "needs_review" && <><button className="dr-btn primary" disabled={busy || !(evidenceById[place.id] ?? "").trim()} onClick={()=>transition(place,"verify")}>تحقق من السجل</button><button className="dr-btn" disabled={busy || (reasonById[place.id] ?? "").trim().length<8} onClick={()=>transition(place,"request_changes")}>طلب تعديلات</button></>}
              {place.status === "verified" && access.role === "administrator" && <button className="dr-btn primary" disabled={busy || place.visibility!=="public"} onClick={()=>transition(place,"publish")}>نشر السجل</button>}
              {place.status === "published" && access.role === "administrator" && <button className="dr-btn" disabled={busy || (reasonById[place.id] ?? "").trim().length<8} onClick={()=>transition(place,"archive")}>أرشفة مع سبب</button>}
            </div>
            {expandedHistory[place.id] && <section className="dr-history" aria-label={`سجل مراجعة ${place.name.ar}`}>
              <b>التسلسل الزمني للقرارات</b>
              {historyLoading[place.id] ? <p className="dr-help">جارٍ تحميل سجل الأحداث...</p>
                : (eventsById[place.id] ?? []).length === 0 ? <p className="dr-help">لا توجد أحداث مسجلة لهذا السجل.</p>
                : <ol className="dr-history-list">{(eventsById[place.id] ?? []).map(event => <li className="dr-history-item" key={event.id}>
                    <b>{event.action === "created_for_review" ? "إنشاء للمراجعة" : event.action === "request_changes" ? "طلب تعديلات" : event.action === "verify" ? "التحقق" : event.action === "publish" ? "النشر" : "الأرشفة"}</b>
                    <span> · {statusLabels[event.fromStatus ?? "draft"]} ← {statusLabels[event.toStatus]}</span>
                    <time dateTime={event.occurredAt}>{new Date(event.occurredAt).toLocaleString("ar")}</time>
                    {event.reason && <p>السبب: {event.reason}</p>}
                    {event.evidenceRef && <p>مرجع الدليل: {event.evidenceRef}</p>}
                  </li>)}</ol>}
            </section>}
          </article>)}</div>}
        </section>
      </>}
      <p className="dr-message" role="status" aria-live="polite">{message}</p>
    </section>
  </main>;
}
