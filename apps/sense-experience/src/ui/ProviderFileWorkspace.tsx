import { useEffect, useRef, useState, type DragEvent } from "react";

type FileState = "reading" | "ready" | "error" | "cancelled" | "rejected";
type FileRow = { id: number; name: string; kind: string; size: number; state: FileState; percent?: number; remaining?: number; detail: string; preview?: string };
const maxFiles = 6;
const maxBytes = 8 * 1024 * 1024;
const formats: Record<string, string> = {
  pdf:"application/pdf", json:"application/json", jpg:"image/jpeg", jpeg:"image/jpeg", png:"image/png", webp:"image/webp"
};
function formatBytes(size: number) {
  if (size < 1024) return size + " B";
  return size < 1024 * 1024 ? (size / 1024).toFixed(1) + " KB" : (size / (1024 * 1024)).toFixed(1) + " MB";
}
function inspectType(file: File): string | null {
  const suffix = file.name.split(".").at(-1)?.toLowerCase() ?? "";
  const expected = formats[suffix];
  if (!expected || (file.type && file.type !== expected && file.type !== "application/octet-stream")) return null;
  return expected;
}

export function ProviderFileWorkspace() {
  const [rows, setRows] = useState<FileRow[]>([]);
  const [dragging, setDragging] = useState(false);
  const [notice, setNotice] = useState("");
  const sequence = useRef(0);
  const fileInput = useRef<HTMLInputElement>(null);
  const entries = useRef(new Map<number, { file: File; kind: string | null }>());
  const readers = useRef(new Map<number, FileReader>());
  useEffect(() => () => {
    const active = [...readers.current.values()]; readers.current.clear();
    active.forEach(reader => { if (reader.readyState === FileReader.LOADING) reader.abort(); });
    entries.current.clear();
  }, []);

  function change(id: number, patch: Partial<FileRow>) {
    setRows(current => current.map(row => row.id === id ? { ...row, ...patch } : row));
  }
  function read(id: number) {
    const entry = entries.current.get(id);
    if (!entry?.kind || readers.current.has(id) || entry.file.size > maxBytes || !entry.file.size) return;
    const { file, kind } = entry;
    const reader = new FileReader(), started = performance.now();
    readers.current.set(id, reader);
    change(id, { state: "reading", percent: undefined, remaining: undefined, detail: "جارٍ قراءة الملف على هذا الجهاز…", preview: undefined });
    function current() { return readers.current.get(id) === reader; }
    function finish(patch: Partial<FileRow>) { if (!current()) return; readers.current.delete(id); change(id, patch); }
    reader.onprogress = event => {
      if (!current()) return;
      const elapsed = (performance.now() - started) / 1000;
      const percent = event.lengthComputable && event.total > 0 ? Math.min(99, Math.floor(event.loaded / event.total * 100)) : undefined;
      const remaining = event.lengthComputable && event.loaded > 0 && elapsed >= .5 ? Math.ceil((event.total - event.loaded) / (event.loaded / elapsed)) : undefined;
      change(id, { percent, remaining });
    };
    reader.onload = () => {
      const preview = kind.startsWith("image/") && typeof reader.result === "string" ? reader.result : undefined;
      finish({ state:"ready", percent:100, remaining:undefined, preview, detail:"تمت القراءة محلياً؛ لم يُرفع الملف أو يُحفظ." });
    };
    reader.onerror = () => finish({ state:"error", percent:undefined, remaining:undefined, detail:"تعذرت قراءة هذا الملف؛ جرّب مجدداً." });
    reader.onabort = () => finish({ state:"cancelled", percent:undefined, remaining:undefined, detail:"أُلغيت القراءة. يمكنك إعادة المحاولة من البداية." });
    try { if (kind.startsWith("image/")) reader.readAsDataURL(file); else reader.readAsArrayBuffer(file); }
    catch { finish({ state:"error", detail:"تعذر بدء قراءة الملف.", percent:undefined, remaining:undefined }); }
  }
  function add(files: FileList | File[]) {
    const selected = Array.from(files);
    const available = Math.max(0, maxFiles - entries.current.size);
    if (selected.length > available) setNotice("الحد الأقصى ستة ملفات في القائمة. أزل ملفاً لإضافة المزيد.");
    else setNotice("");
    const next: FileRow[] = [], toRead: number[] = [];
    for (const file of selected.slice(0, available)) {
      const id = ++sequence.current, kind = inspectType(file);
      const rejected = !kind ? "نوع غير مدعوم." : file.size === 0 ? "الملف فارغ." : file.size > maxBytes ? "تجاوز الحد: 8 MB للملف." : "";
      entries.current.set(id, { file, kind });
      next.push({ id, name:file.name, size:file.size, kind:kind ?? "غير مدعوم", state:rejected ? "rejected" : "reading", detail:rejected || "جارٍ التحضير…" });
      if (!rejected) toRead.push(id);
    }
    setRows(current => [...current, ...next]);
    toRead.forEach(read);
  }
  function remove(id: number) {
    const reader = readers.current.get(id);
    readers.current.delete(id); entries.current.delete(id);
    if (reader?.readyState === FileReader.LOADING) reader.abort();
    setRows(current => current.filter(row=>row.id!==id)); setNotice("");
  }
  function drop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault(); setDragging(false); add(event.dataTransfer.files);
  }
  return <section className="biz-panel workspace-file-panel" aria-labelledby="workspace-files-title">
    <h2 id="workspace-files-title">فحص ملفات المشروع محلياً</h2>
    <p className="biz-muted">جرّب قراءة وثائق وصور غير حساسة قبل إرفاقها مستقبلاً. لا تُرفع الملفات إلى خادم، ولا تحفظ في الخطة، ولا تتحقق الأداة من صحة المحتوى أو سلامته.</p>
    <div className="workspace-file-drop" data-drag={dragging} onDragOver={e=>{e.preventDefault();setDragging(true);}} onDragLeave={e=>{if (!(e.relatedTarget instanceof Node) || !e.currentTarget.contains(e.relatedTarget)) setDragging(false);}} onDrop={drop}>
      <strong>{dragging ? "أفلت الملفات هنا للقراءة المحلية" : "اسحب الملفات أو اخترها"}</strong>
      <p id="workspace-file-help">PDF، JSON، JPEG، PNG، WebP · حتى 6 ملفات، 8 MB لكل ملف.</p>
      <button type="button" className="primary" onClick={()=>fileInput.current?.click()}>اختيار الملفات من الجهاز</button>
      <input className="workspace-file-input" ref={fileInput} tabIndex={-1} aria-label="اختيار ملفات المشروع للفحص المحلي" aria-describedby="workspace-file-help" type="file" multiple accept=".pdf,.json,.jpg,.jpeg,.png,.webp" onChange={e=>{if(e.target.files) add(e.target.files); e.target.value="";}}/>
    </div>
    {notice && <p className="workspace-file-status" role="status">{notice}</p>}
    {rows.length > 0 && <ul className="workspace-files" aria-label="الملفات المختارة">
      {rows.map(row=><li className="workspace-file" key={row.id} data-state={row.state}>
        {row.preview ? <img className="workspace-file-thumb" src={row.preview} alt="" onError={()=>change(row.id,{preview:undefined,detail:"تمت قراءة الملف محلياً، لكن تعذر عرض الصورة المصغرة."})}/> : <span className="workspace-file-type" aria-hidden="true">{row.kind.includes("/") ? row.kind.split("/").at(-1)?.toUpperCase() : "—"}</span>}
        <div className="workspace-file-info"><strong><bdi>{row.name}</bdi></strong><small><bdi>{row.kind}</bdi> · <bdi>{formatBytes(row.size)}</bdi></small>
          {row.state==="reading" && <><progress max={100} value={row.percent} aria-label={"تقدم قراءة "+row.name}/><small>{row.percent===undefined ? "جارٍ التحقق من حجم القراءة…" : row.percent+"%"}{row.remaining!==undefined ? " · زمن تقديري: "+row.remaining+" ث" : ""}</small></>}
          {row.state==="ready" && <small>100% · القراءة مكتملة</small>}
          <p className="workspace-file-status" data-state={row.state==="rejected"?"error":row.state} role="status">{row.detail}</p>
        </div><div className="workspace-file-actions">
          {row.state==="reading" && <button type="button" onClick={()=>readers.current.get(row.id)?.abort()}>إلغاء</button>}
          {(row.state==="error" || row.state==="cancelled") && <button type="button" onClick={()=>read(row.id)}>إعادة القراءة</button>}
          <button type="button" aria-label={"إزالة "+row.name} onClick={()=>remove(row.id)}>إزالة</button>
        </div>
      </li>)}
    </ul>}
  </section>;
}
