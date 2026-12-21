import { useMemo, useState, type FormEvent } from "react";
import { writeJson } from "../storage/safeJsonStorage.js";

type PlaceStatus = "needs_review" | "archived";
type Place = {
  id: string;
  name: string;
  category: string;
  area: string;
  summary: string;
  source: string;
  status: PlaceStatus;
  updatedAt: string;
};

const storageKey = "sense-destination-ops-v1";
const seedPlaces: Place[] = [
  { id: "PLC-0001", name: "كنيسة مار لعازر", category: "معلم ديني", area: "العيزرية", summary: "سجل أولي لمعْلم ذي أهمية دينية وتاريخية؛ يحتاج وصف الزيارة وشروط الوصول إلى مراجعة.", source: "", status: "needs_review", updatedAt: "لم يراجع بعد" },
  { id: "PLC-0002", name: "جامع العُزير / المسجد العمري", category: "معلم ديني", area: "العيزرية", summary: "الاسم والتسمية والتاريخ والوصف بحاجة إلى توثيق من مصادر محلية موثوقة.", source: "", status: "needs_review", updatedAt: "لم يراجع بعد" },
  { id: "PLC-0003", name: "القناطر التاريخية", category: "تراث عمراني", area: "العيزرية", summary: "يجب تقسيم المعالم/النقاط إلى سجلات مستقلة قبل إنشاء مسار زيارة.", source: "", status: "needs_review", updatedAt: "لم يراجع بعد" },
  { id: "PLC-0004", name: "المتحف المحلي", category: "متحف", area: "العيزرية", summary: "يلزم تأكيد الاسم الرسمي والوجود الفعلي وساعات الزيارة ووسيلة التواصل.", source: "", status: "needs_review", updatedAt: "لم يراجع بعد" }
];

type StoredPlace = Omit<Place, "status"> & { status: PlaceStatus | "verified" };

function loadPlaces(): Place[] {
  try {
    const saved = window.localStorage.getItem(storageKey);
    if (!saved) return seedPlaces;
    return (JSON.parse(saved) as StoredPlace[]).map((place): Place =>
      place.status === "verified"
        ? { ...place, status: "needs_review", updatedAt: "يتطلب إعادة مراجعة" }
        : place as Place
    );
  } catch {
    return seedPlaces;
  }
}

const statusLabel: Record<PlaceStatus, string> = {
  needs_review: "بانتظار التحقق",
  archived: "مؤرشف"
};

export function DestinationOpsDashboard({ onNavigate }: { onNavigate: (href: string) => void }) {
  const [places, setPlaces] = useState<Place[]>(loadPlaces);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"all" | PlaceStatus>("all");
  const [name, setName] = useState("");
  const [category, setCategory] = useState("معلم تراثي");
  const [summary, setSummary] = useState("");
  const [source, setSource] = useState("");
  const [message, setMessage] = useState("هذه مساحة تشغيل تجريبية محلية. لا تُنشر السجلات ولا تُرسل إلى خادم.");
  const [showForm, setShowForm] = useState(false);

  const filtered = useMemo(() => places.filter((place) => {
    const matchesFilter = filter === "all" || place.status === filter;
    const haystack = `${place.name} ${place.category} ${place.area} ${place.summary}`.toLowerCase();
    return matchesFilter && haystack.includes(query.trim().toLowerCase());
  }), [places, filter, query]);

  const counts = useMemo(() => ({
    total: places.length,
    review: places.filter((place) => place.status === "needs_review").length,
    archived: places.filter((place) => place.status === "archived").length
  }), [places]);

  function persist(next: Place[]): boolean {
    setPlaces(next);
    try {
      return writeJson(window.localStorage, storageKey, next);
    } catch {
      return false;
    }
  }

  function addPlace(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || !summary.trim()) {
      setMessage("أدخل اسم المعلم ووصفًا أوليًا قبل الإضافة.");
      return;
    }
    const next: Place = {
      id: `PLC-${String(Date.now()).slice(-8)}`,
      name: name.trim(), category, area: "العيزرية", summary: summary.trim(),
      source: source.trim(), status: "needs_review",
      updatedAt: new Date().toLocaleDateString("ar")
    };
    const saved = persist([next, ...places]);
    setName(""); setSummary(""); setSource(""); setShowForm(false);
    setMessage(saved
      ? "أُضيف السجل وحُفظ محليًا بحالة «بانتظار التحقق». لن يظهر للزائر قبل تحقق مستقل."
      : "أُضيف السجل لهذه الجلسة فقط؛ تعذر حفظه في تخزين المتصفح. صدّر السجلات قبل إغلاق الصفحة أو تحديثها.");
  }

  function changeStatus(id: string, status: PlaceStatus) {
    const next = places.map((place) => place.id === id ? { ...place, status, updatedAt: new Date().toLocaleDateString("ar") } : place);
    const saved = persist(next);
    setMessage(saved
      ? "تم تحديث الحالة وحفظها محليًا. لا يمكن اعتماد السجل من هذه اللوحة؛ استخدم سجل الادعاءات والمراجعة."
      : "تم تحديث الحالة لهذه الجلسة فقط؛ تعذر حفظها في تخزين المتصفح. صدّر السجلات قبل إغلاق الصفحة أو تحديثها.");
  }

  function exportData() {
    const blob = new Blob([JSON.stringify({ version: 1, destination: "العيزرية", exportedAt: new Date().toISOString(), places }, null, 2)], { type: "application/json;charset=utf-8" });
    const href = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = href; link.download = "sense-al-eizariya-places.json"; link.click();
    URL.revokeObjectURL(href);
  }

  return <main className="destination-ops" dir="rtl" id="main-content">
    <style>{`
      .destination-ops{min-height:100vh;background:#f4f3ed;color:#173f38;padding-bottom:70px;font-family:inherit}
      .do-nav{display:flex;justify-content:space-between;align-items:center;padding:20px 5vw;border-bottom:1px solid #d8e1d9;background:#fbfbf7}
      .do-brand{font-weight:900;font-size:20px;letter-spacing:.04em;color:#0d5552}.do-brand small{display:block;font-size:9px;color:#a17b36;letter-spacing:.16em}
      .do-nav button,.do-btn{min-height:44px;border:1px solid #c9d8cf;border-radius:8px;padding:10px 14px;background:#fff;color:#24584e;font:inherit;font-size:12px;font-weight:800;cursor:pointer}
      .do-wrap{max-width:1180px;margin:0 auto;padding:36px 5vw}
      .do-head{display:flex;justify-content:space-between;align-items:end;gap:20px;margin-bottom:24px}.do-kicker{color:#a17b36;font:700 10px monospace;letter-spacing:.12em}
      .do-head h1{margin:8px 0;font-size:clamp(30px,4vw,48px);letter-spacing:-.04em}.do-head p{max-width:650px;color:#6d8178;line-height:1.9;font-size:13px}
      .do-actions{display:flex;gap:8px;flex-wrap:wrap}.do-btn.primary{background:#0d5552;color:#fff;border-color:#0d5552}
      .do-boundary{padding:13px 16px;border-right:3px solid #c79c47;background:#f6eedb;color:#6d592b;font-size:12px;line-height:1.8;margin-bottom:20px}
      .do-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin:18px 0 26px}.do-stat{padding:18px;border:1px solid #dbe4dc;border-radius:12px;background:#fff}.do-stat span{display:block;color:#71847a;font-size:11px}.do-stat b{display:block;margin-top:7px;font:700 30px monospace;color:#174e49}
      .do-toolbar{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:14px}.do-toolbar input,.do-toolbar select,.do-form input,.do-form textarea,.do-form select{min-height:44px;border:1px solid #cbd9d0;border-radius:8px;background:#fff;padding:11px 12px;color:#173f38;font:inherit;font-size:12px}.do-toolbar input{flex:1;min-width:210px}
      .do-list{display:grid;gap:10px}.do-place{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:16px;padding:18px;border:1px solid #dce5de;border-radius:12px;background:#fff}.do-place h3{margin:0 0 6px;font-size:17px}.do-place p{margin:6px 0;color:#63796f;font-size:12px;line-height:1.8}.do-meta{color:#a17b36;font-size:10px;font-weight:800}.do-place-controls{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.do-place-controls select{min-height:44px;max-width:150px;border:1px solid #cbd9d0;border-radius:7px;padding:8px;background:#fbfcf9;color:#24584e;font:inherit;font-size:11px}
      .do-status{display:inline-block;border-radius:20px;padding:5px 9px;background:#f7efdc;color:#806321;font-size:10px;font-weight:800}.do-status.verified{background:#e5f1e8;color:#2f6c4d}.do-status.archived{background:#edf0ef;color:#68756f}
      .do-form{margin:18px 0;padding:20px;border:1px solid #cbd9d0;border-radius:12px;background:#fff}.do-form h2{margin:0 0 12px}.do-form-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}.do-form label{display:grid;gap:6px;color:#587166;font-size:11px;font-weight:800}.do-form label.full{grid-column:1/-1}.do-form textarea{resize:vertical}.do-form-actions{display:flex;gap:8px;margin-top:12px}.do-message{margin-top:18px;padding:12px;border-radius:8px;background:#eaf1eb;color:#456b58;font-size:12px;line-height:1.8}
      @media(max-width:720px){.do-head{display:block}.do-stats{grid-template-columns:repeat(2,1fr)}.do-place{grid-template-columns:1fr}.do-place-controls{justify-content:space-between}.do-form-grid{grid-template-columns:1fr}.do-form label.full{grid-column:auto}}
    `}</style>
    <header className="do-nav"><div className="do-brand">SENSE <small>DESTINATION OPERATIONS</small></div><button onClick={() => onNavigate("/")}>العودة إلى المنصة ↗</button></header>
    <section className="do-wrap">
      <div className="do-head"><div><p className="do-kicker">AL-EIZARIYA · PILOT WORKSPACE</p><h1>إدارة الوجهة</h1><p>مساحة تشغيل أولية لإدارة المعالم ومراجعة جاهزية بياناتها. أضف السجلات، راجع مصادرها، وتابع حالة كل سجل قبل أن يدخل تجربة الزائر.</p></div><div className="do-actions"><button className="do-btn" onClick={() => onNavigate("/سجل-الادعاءات")}>فتح سجل الادعاءات والمراجعة ↗</button><button className="do-btn" onClick={() => onNavigate("/مختبر-اختبار-السوق")}>مختبر اختبار السوق ↗</button><button className="do-btn" onClick={exportData}>تصدير السجلات JSON</button><button className="do-btn primary" onClick={() => setShowForm((value) => !value)}>+ إضافة معلم</button></div></div>
      <div className="do-boundary"><b>حدود النسخة:</b> تحفظ البيانات على هذا المتصفح فقط. لا يوجد اتصال بقاعدة الإنتاج أو مزامنة بين المستخدمين. لا يمكن اعتماد المعلم من هذه اللوحة. استخدم سجل الادعاءات لإرسال تصريح ومرجع دليل، ويظل قرار التحقق للمراجع المخوّل فقط.</div>
      <div className="do-stats"><div className="do-stat"><span>إجمالي السجلات</span><b>{counts.total}</b></div><div className="do-stat"><span>بانتظار التحقق</span><b>{counts.review}</b></div><div className="do-stat"><span>مؤرشفة</span><b>{counts.archived}</b></div></div>
      {showForm && <form className="do-form" onSubmit={addPlace}><h2>سجل معلم جديد</h2><div className="do-form-grid"><label>اسم المعلم<input value={name} onChange={(event) => setName(event.target.value)} required placeholder="اسم المعلم" /></label><label>التصنيف<select value={category} onChange={(event) => setCategory(event.target.value)}><option>معلم تراثي</option><option>معلم ديني</option><option>متحف</option><option>طبيعة</option><option>خدمة سياحية</option></select></label><label className="full">وصف أولي<textarea value={summary} onChange={(event) => setSummary(event.target.value)} required rows={3} placeholder="وصف يحتاج مراجعة قبل النشر" /></label><label className="full">مصدر أو مرجع (اختياري)<input value={source} onChange={(event) => setSource(event.target.value)} placeholder="رابط أو اسم مصدر أو مرجع ميداني" /></label></div><div className="do-form-actions"><button className="do-btn primary" type="submit">حفظ السجل محليًا</button><button className="do-btn" type="button" onClick={() => setShowForm(false)}>إلغاء</button></div></form>}
      <div className="do-toolbar"><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="ابحث في اسم المعلم أو وصفه…" aria-label="بحث في المعالم" /><select value={filter} onChange={(event) => setFilter(event.target.value as typeof filter)} aria-label="تصفية حسب الحالة"><option value="all">كل الحالات</option><option value="needs_review">بانتظار التحقق</option><option value="archived">مؤرشف</option></select></div>
      <div className="do-list">{filtered.map((place) => <article className="do-place" key={place.id}><div><span className="do-meta">{place.id} · {place.category} · {place.area}</span><h3>{place.name}</h3><p>{place.summary}</p><p><b>المصدر:</b> {place.source || "لم يُسجل مصدر بعد"} · <b>آخر تحديث:</b> {place.updatedAt}</p></div><div className="do-place-controls"><span className={`do-status ${place.status}`}>{statusLabel[place.status]}</span><select value={place.status} onChange={(event) => changeStatus(place.id, event.target.value as PlaceStatus)} aria-label={`حالة ${place.name}`}><option value="needs_review">بانتظار التحقق</option><option value="archived">أرشفة</option></select></div></article>)}</div>
      {!filtered.length && <p className="do-message">لا توجد سجلات تطابق البحث الحالي.</p>}
      <p className="do-message" role="status">{message}</p>
    </section>
  </main>;
}
