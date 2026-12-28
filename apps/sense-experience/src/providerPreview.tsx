import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";
import "./accessibility.css";
import "./inclusive-tourism.css";
import "./workspace-design.css";
import { AccessibilityControls } from "./ui/AccessibilityControls.js";
import { BusinessManagementWorkbench } from "./ui/BusinessManagementWorkbench.js";
import { MarketingPlanWorkbench } from "./ui/MarketingPlanWorkbench.js";
import { MarketTestWorkbench } from "./ui/MarketTestWorkbench.js";
import { DestinationOpsDashboard } from "./ui/DestinationOpsDashboard.js";

type View = "business" | "marketing" | "market" | "destination";
const labels: Record<View, string> = { business: "تطوير الأعمال", marketing: "التسويق 360°", market: "اختبار السوق", destination: "إدارة الوجهة" };
function Preview() {
  const [view, setView] = useState<View>("business");
  const [notice, setNotice] = useState("");
  function choose(next: View) { setView(next); setNotice(""); window.scrollTo(0, 0); }
  function navigate(href: string) {
    if (href === "/إدارة-الأعمال" || href === "/business-management") choose("business");
    else if (href === "/خطة-التسويق-360") choose("marketing");
    else if (href === "/مختبر-اختبار-السوق") choose("market");
    else if (href === "/إدارة-الوجهة") choose("destination");
    else setNotice("هذه الوجهة ليست ضمن المعاينة المعزولة. اختر من الأدوات المتاحة أعلاه.");
  }
  return <><a className="skip-link" href="#main-content">انتقل إلى المحتوى الرئيسي</a><AccessibilityControls />
    <aside style={{background:"#143f3d",color:"#fff",padding:"12px 18px",fontFamily:"system-ui",position:"relative",zIndex:5}}>
      <strong>SENSE · معاينة خاصة</strong>
      <p style={{margin:"5px 0",fontSize:13}}>تُحفظ المسودة محلياً في متصفحك. لا تدخل معلومات شخصية أو مالية حقيقية. لا يوجد نشر أو إرسال إلى مراجع.</p>
      <nav aria-label="أدوات المعاينة" style={{display:"flex",gap:8,flexWrap:"wrap",marginTop:8}}>
        {(Object.keys(labels) as View[]).map(k=><button key={k} aria-pressed={view===k} onClick={()=>choose(k)} style={{border:"1px solid #c4dbd5",borderRadius:8,padding:"7px 12px",background:view===k?"#fff":"transparent",color:view===k?"#143f3d":"#fff",cursor:"pointer"}}>{labels[k]}</button>)}
        <a href="../index.html" style={{color:"#fff",padding:"7px 12px"}}>معرض المنتجات</a>
      </nav>{notice && <p role="status">{notice}</p>}
    </aside>
    {view === "business" ? <BusinessManagementWorkbench onNavigate={navigate}/> : view === "marketing" ? <MarketingPlanWorkbench onNavigate={navigate}/> : view === "market" ? <MarketTestWorkbench onNavigate={navigate}/> : <DestinationOpsDashboard onNavigate={navigate}/>}
  </>;
}
const root = document.getElementById("root");
if (!root) throw new Error("Missing preview root.");
createRoot(root).render(<StrictMode><Preview/></StrictMode>);
