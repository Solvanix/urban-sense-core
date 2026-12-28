import { WorkspaceMetrics } from "./WorkspaceMetrics.js";
import { useMemo, useState, type FormEvent } from "react";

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
    const saved = localStorage.getItem(storageKey);
    if (!saved) return seedPlaces;
    return (JSON.parse(saved) as StoredPlace[]).map((place): Place =>
      place.status === "verified"
        ? { ...place, status: "needs_review", updatedAt: "يتطلب إعادة مراجعة" }
        : place as Place
    );
  } catch { return seedPlaces; }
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

  function persist(next: Place[]) {
    setPlaces(next);
    localStorage.setItem(storageKey, JSON.stringify(next));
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
    persist([next, ...places]);
    setName(""); setSummary(""); setSource(""); setShowForm(false);
    setMessage("أُضيف السجل محليًا بحالة «بانتظار التحقق». لن يظهر للزائر قبل تحقق مستقل.");
  }

  function changeStatus(id: string, status: PlaceStatus) {
    const next = places.map((place) => place.id === id ? { ...place, status, updatedAt: new Date().toLocaleDateString("ar") } : place);
    persist(next);
    setMessage("تم تحديث الحالة المحلية. لا يمكن اعتماد السجل من هذه اللوحة؛ استخدم سجل الادعاءات والمراجعة.");
  }

  function exportData() {
    const blob = new Blob([JSON.stringify({ version: 1, destination: "العيزرية", exportedAt: new Date().toISOString(), places }, null, 2)], { type: "application/json;charset=utf-8" });
    const href = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = href; link.download = "sense-al-eizariya-places.json"; link.click();
    URL.revokeObjectURL(href);
  }

  return <main className="sense-workspace destination-ops" dir="rtl" id="main-content">
    
    <header className="do-nav"><div className="do-brand">SENSE <small>DESTINATION OPERATIONS</small></div><button onClick={() => onNavigate("/")}>العودة إلى المنصة ↗</button></header>
    <section className="do-wrap">
      <div className="do-head"><div><p className="do-kicker">العيزرية · سجل محلي</p><h1>إدارة الوجهة</h1><p>مساحة تشغيل أولية لإدارة المعالم ومراجعة جاهزية بياناتها. أضف السجلات، راجع مصادرها، وتابع حالة كل سجل قبل أن يدخل تجربة الزائر.</p></div><div className="do-actions"><button className="do-btn" onClick={() => onNavigate("/سجل-الادعاءات")}>فتح سجل الادعاءات والمراجعة ↗</button><button className="do-btn" onClick={() => onNavigate("/مختبر-اختبار-السوق")}>مختبر اختبار السوق ↗</button><button className="do-btn" onClick={exportData}>تصدير السجلات JSON</button><button className="do-btn primary" onClick={() => setShowForm((value) => !value)}>+ إضافة معلم</button></div></div>
      <div className="do-boundary"><b>حدود النسخة:</b> تحفظ البيانات على هذا المتصفح فقط. لا يوجد اتصال بقاعدة الإنتاج أو مزامنة بين المستخدمين. لا يمكن اعتماد المعلم من هذه اللوحة. استخدم سجل الادعاءات لإرسال تصريح ومرجع دليل، ويظل قرار التحقق للمراجع المخوّل فقط.</div>
      <WorkspaceMetrics title="حالة سجل الوجهة" scope="كل سجلات المتصفح الحالي · لا تتأثر بالبحث · لا تمثل معالم معتمدة" primary={{label:"بانتظار التحقق",value:counts.review}} secondary={[{label:"إجمالي السجلات",value:counts.total},{label:"مؤرشفة",value:counts.archived}]}/>
      {showForm && <form className="do-form" onSubmit={addPlace}><h2>سجل معلم جديد</h2><div className="do-form-grid"><label>اسم المعلم<input value={name} onChange={(event) => setName(event.target.value)} required placeholder="اسم المعلم" /></label><label>التصنيف<select value={category} onChange={(event) => setCategory(event.target.value)}><option>معلم تراثي</option><option>معلم ديني</option><option>متحف</option><option>طبيعة</option><option>خدمة سياحية</option></select></label><label className="full">وصف أولي<textarea value={summary} onChange={(event) => setSummary(event.target.value)} required rows={3} placeholder="وصف يحتاج مراجعة قبل النشر" /></label><label className="full">مصدر أو مرجع (اختياري)<input value={source} onChange={(event) => setSource(event.target.value)} placeholder="رابط أو اسم مصدر أو مرجع ميداني" /></label></div><div className="do-form-actions"><button className="do-btn primary" type="submit">حفظ السجل محليًا</button><button className="do-btn" type="button" onClick={() => setShowForm(false)}>إلغاء</button></div></form>}
      <div className="do-toolbar"><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="ابحث في اسم المعلم أو وصفه…" aria-label="بحث في المعالم" /><select value={filter} onChange={(event) => setFilter(event.target.value as typeof filter)} aria-label="تصفية حسب الحالة"><option value="all">كل الحالات</option><option value="needs_review">بانتظار التحقق</option><option value="archived">مؤرشف</option></select></div>
      <div className="do-list">{filtered.map((place) => <article className="do-place" key={place.id}><div><span className="do-meta">{place.id} · {place.category} · {place.area}</span><h3>{place.name}</h3><p>{place.summary}</p><p><b>المصدر:</b> {place.source || "لم يُسجل مصدر بعد"} · <b>آخر تحديث:</b> {place.updatedAt}</p></div><div className="do-place-controls"><span className={`do-status ${place.status}`}>{statusLabel[place.status]}</span><select value={place.status} onChange={(event) => changeStatus(place.id, event.target.value as PlaceStatus)} aria-label={`حالة ${place.name}`}><option value="needs_review">بانتظار التحقق</option><option value="archived">أرشفة</option></select></div></article>)}</div>
      {!filtered.length && <p className="do-message">لا توجد سجلات تطابق البحث الحالي.</p>}
      <p className="do-message" role="status">{message}</p>
    </section>
  </main>;
}
