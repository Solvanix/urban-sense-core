import { useMemo, useState } from "react";

type JourneyMode = "story" | "explore" | "calm";

const modes: Array<{ id: JourneyMode; label: string; description: string }> = [
  { id: "story", label: "حكاية المكان", description: "ابدأ بالسياق والرواية، ثم انتقل بين المحطات." },
  { id: "explore", label: "اكتشاف تفاعلي", description: "اجعل الملاحظة والأسئلة والمهام الصغيرة تقود تجربتك." },
  { id: "calm", label: "إيقاع هادئ", description: "تقدم مرن، نصوص واضحة، ومحطات أقل عند الحاجة." },
];

const chapters = [
  { id: "arrival", number: "01", eyebrow: "قبل الوصول", title: "ابدأ من السؤال، لا من قائمة الأماكن", place: "العيزرية · نقطة البداية", description: "ما الذي تريد أن تراه أو تفهمه؟ اختر اهتمامك، وراجع معلومات الوصول والوقت قبل أن تبدأ. تتشكل الرحلة حول احتياج الزائر، لا حول ترتيب ثابت يفرضه التطبيق.", story: "لكل زيارة إيقاع مختلف. قد تأتي بحثًا عن حكاية، أو عمارة، أو لقاء محلي. نساعدك على اختيار مدخل مناسب، ونوضح ما يحتاج إلى تأكيد قبل التحرك.", mission: "اختر سؤالًا واحدًا تريد أن تحملَه معك خلال الرحلة.", prompt: "ما الذي يجعل المكان ذا معنى بالنسبة إليك؟", status: "نموذج تجربة" },
  { id: "lazarus", number: "02", eyebrow: "محطة قصة", title: "عتبة الحكاية", place: "كنيسة مار لعازر · العيزرية", description: "تجربة تفسيرية حول ذاكرة الموقع ورواياته الدينية والتاريخية، مع فصل الرواية المنقولة عن المعلومة الموثقة، وإظهار مصادر كل ادعاء.", story: "بدل عرض فقرة طويلة، يمكن أن تتكشف القصة في مشاهد قصيرة: صورة للمكان، خط زمني، رواية صوتية، وشهادات موثقة عند توفرها.", mission: "تأمل تفصيلاً معماريًا أو بصريًا، ثم افتح السؤال الذي يرافق هذه المحطة.", prompt: "أي جزء من قصة المكان يستحق أن تسمعه من أهله؟", status: "المحتوى يحتاج مراجعة مصادر محلية" },
  { id: "layers", number: "03", eyebrow: "محطة استكشاف", title: "طبقات متجاورة", place: "جامع العُزير · القناطر · محيط البلدة", description: "مسار يربط عناصر المكان في صورة واحدة. لا يعرض تواريخ أو أوصافًا أثرية غير مراجعة؛ بل يتيح للزائر الانتقال بين نقاط موثقة ومقارنة طبقات المشهد.", story: "الخريطة هنا ليست مجرد طريق بين نقطتين. إنها مساحة لفهم علاقة المعالم ببعضها، وكيف تتغير قراءة المكان عندما نراه من زوايا متعددة.", mission: "قارن بين محطتين: ما الذي يتغير في المشهد، وما الذي يبقى حاضرًا؟", prompt: "كيف يمكن أن تروي الخريطة علاقة هذه المواقع ببعضها؟", status: "المسار يحتاج تحققًا ميدانيًا" },
  { id: "people", number: "04", eyebrow: "لقاء محلي", title: "من المكان إلى الناس", place: "الحرف والتجارب المحلية", description: "اكتشف تجربة أو منتجًا محليًا من خلال صاحبه، بعد موافقته ومراجعة التفاصيل. يمكن أن تنتقل من القصة إلى لقاء أو ورشة أو شراء مسؤول.", story: "لا تنتهي الرحلة عند مشاهدة المعلم. يمكن أن تقودك إلى حرفي أو مضيف أو منتج محلي، مع عرض واضح لمن يقدم الخدمة وما إذا كان الحجز أو الشراء متاحًا فعلًا.", mission: "اختر سؤالًا تود طرحه على صاحب تجربة محلية، أو احفظ فكرة لزيارة لاحقة.", prompt: "ما الذي تريد أن يبقى من زيارتك في المجتمع المحلي؟", status: "نبحث عن تجارب محلية بموافقة أصحابها" },
];

export function getJourneyProgress(completed: string[]) {
  const completedCount = chapters.filter((chapter) => completed.includes(chapter.id)).length;
  return { completedCount, total: chapters.length, percent: Math.round((completedCount / chapters.length) * 100) };
}

export function JourneyStoryExperience({ onNavigate }: { onNavigate: (href: string) => void }) {
  const [mode, setMode] = useState<JourneyMode>("story");
  const [activeId, setActiveId] = useState(chapters[0].id);
  const [completed, setCompleted] = useState<string[]>([]);
  const [reflection, setReflection] = useState("");
  const activeIndex = chapters.findIndex((chapter) => chapter.id === activeId);
  const active = chapters[activeIndex] ?? chapters[0];
  const progress = useMemo(() => getJourneyProgress(completed), [completed]);
  const modeDescription = modes.find((item) => item.id === mode)?.description;
  const storyCard = (
    <div className="journey-story-card">
      <span>حكاية مرئية / صوتية</span><h3>مشهد يُروى، لا شريحة تُقرأ</h3><p>{active.story}</p>
      <small>مساحة إنتاج مخصصة لفيلم قصير أو حلقة وثائقية أو سرد صوتي عند توفر المادة والحقوق والمراجعة.</small>
    </div>
  );
  const missionCard = (
    <div className="journey-mission-card">
      <span>دعوة للاستكشاف</span><h3>{active.mission}</h3><p>{active.prompt}</p>
      <label htmlFor="journey-reflection">ملاحظة شخصية اختيارية</label>
      <textarea id="journey-reflection" rows={2} value={reflection} onChange={(event) => setReflection(event.target.value)} placeholder="اكتب لنفسك ما تريد تذكره..." />
      <small>هذه الملاحظة لا تُحفظ ولا تُرسل.</small>
    </div>
  );

  function toggleComplete(id: string) {
    setCompleted((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  }

  function moveTo(index: number) {
    const safeIndex = Math.max(0, Math.min(chapters.length - 1, index));
    setActiveId(chapters[safeIndex].id);
  }

  return (
    <section className="journey-experience" aria-labelledby="journey-title">
      <div className="journey-topline">
        <button type="button" className="journey-back" onClick={() => onNavigate("/")}>← العودة إلى SENSE</button>
        <span>DESTINATION STORY / AL-EIZARIYA PILOT</span>
      </div>
      <header className="journey-hero">
        <div className="journey-hero-copy">
          <p className="journey-kicker">SENSE JOURNEY · تجربة سياحية تفاعلية</p>
          <h1 id="journey-title">لا تكتفِ بأن ترى المكان.<br /><em>اكتشف حكايته.</em></h1>
          <p>نموذج أولي يحوّل المحتوى إلى رحلة: مشاهد قصيرة، محطات مترابطة، أسئلة استكشاف، وتجارب محلية. لا دورات ولا اختبارات تعليمية ولا شهادات.</p>
          <div className="journey-hero-actions">
            <button type="button" className="journey-primary" onClick={() => moveTo(0)}>ابدأ الرحلة <span aria-hidden="true">←</span></button>
            <button type="button" className="journey-secondary" onClick={() => onNavigate("/خطة-الوصول")}>راجع احتياجات الوصول</button>
          </div>
        </div>
        <div className="journey-hero-art">
          <img src="/media/hero.jpg" alt="ممر حجري يمثل مدخلًا بصريًا لحكاية المكان" />
          <div className="journey-art-caption"><span>01 / 04</span><strong>كل محطة فصل من الرحلة</strong></div>
        </div>
      </header>
      <section className="journey-mode-panel" aria-labelledby="journey-mode-title">
        <div><span className="journey-label">اختر إيقاعك</span><h2 id="journey-mode-title">الرحلة تتكيف معك</h2><p>{modeDescription}</p></div>
        <div className="journey-mode-options" role="group" aria-label="نمط التجربة">
          {modes.map((item) => <button key={item.id} type="button" className={mode === item.id ? "active" : ""} aria-pressed={mode === item.id} onClick={() => setMode(item.id)}>{item.label}</button>)}
        </div>
      </section>
      <section className="journey-workspace" aria-label="محطات الرحلة">
        <aside className="journey-sidebar">
          <div className="journey-progress-head"><span className="journey-label">تقدم رحلتك</span><strong>{progress.completedCount} / {progress.total}</strong></div>
          <div className="journey-progress-track" role="progressbar" aria-label="المحطات التي استكشفتها" aria-valuemin={0} aria-valuemax={progress.total} aria-valuenow={progress.completedCount}><span style={{ width: progress.percent + "%" }} /></div>
          <ol className="journey-chapter-list">
            {chapters.map((chapter, index) => <li key={chapter.id}>
              <button type="button" className={active.id === chapter.id ? "active" : ""} aria-current={active.id === chapter.id ? "step" : undefined} onClick={() => setActiveId(chapter.id)}>
                <span className="journey-chapter-number">{completed.includes(chapter.id) ? "✓" : chapter.number}</span>
                <span><small>{chapter.eyebrow}</small><strong>{chapter.title}</strong><em>{chapter.place}</em></span>
                <span className="journey-chapter-arrow" aria-hidden="true">{index === activeIndex ? "●" : "←"}</span>
              </button>
            </li>)}
          </ol>
          <p className="journey-privacy-note">التقدم في هذا النموذج محفوظ داخل حالة الصفحة فقط؛ لا نرسل اختياراتك أو تأملاتك إلى خادم.</p>
        </aside>
        <article className="journey-chapter-view" aria-live="polite">
          <div className="journey-chapter-visual">
            <img src={active.id === "people" ? "/media/stone.jpg" : active.id === "layers" ? "/media/map.jpg" : "/media/hero.jpg"} alt="" />
            <span>{active.number} / 04</span>
            <div><small>{active.eyebrow}</small><strong>{active.place}</strong></div>
          </div>
          <div className="journey-chapter-content">
            <span className="journey-label">{active.status}</span>
            <h2>{active.title}</h2>
            <p className="journey-chapter-description">{active.description}</p>
            {mode === "explore" ? missionCard : storyCard}
            {mode === "explore" ? storyCard : missionCard}
            {mode === "calm" && <p className="journey-calm-note">خذ وقتك. يمكنك الاكتفاء بمحطة واحدة، والعودة لاحقًا دون ترتيب إلزامي أو سباق لإكمال الرحلة.</p>}
            <div className="journey-chapter-actions">
              <button type="button" className={completed.includes(active.id) ? "journey-complete done" : "journey-complete"} onClick={() => toggleComplete(active.id)}>{completed.includes(active.id) ? "أُنجز استكشاف هذه المحطة ✓" : "أنهيت استكشاف المحطة"}</button>
              <div><button type="button" className="journey-step-button" disabled={activeIndex === 0} onClick={() => moveTo(activeIndex - 1)}>السابق</button><button type="button" className="journey-step-button next" disabled={activeIndex === chapters.length - 1} onClick={() => moveTo(activeIndex + 1)}>المحطة التالية ←</button></div>
            </div>
          </div>
        </article>
      </section>
      <section className="journey-conversion">
        <div><span className="journey-label">من الحكاية إلى التجربة</span><h2>هل تريد اكتشاف مسارات أخرى؟</h2><p>يمكن أن تتصل القصص بالخرائط وخطط اليوم ومقدمي التجارب المحليين، بعد التحقق من البيانات والتوافر.</p></div>
        <div><button type="button" className="journey-primary" onClick={() => onNavigate("/اكتشف")}>اكتشف المسارات <span aria-hidden="true">←</span></button><button type="button" className="journey-secondary" onClick={() => onNavigate("/حجزي")}>انتقل إلى خطة يومي</button></div>
      </section>
      <div className="journey-trust-boundary" role="note"><strong>حدود النموذج التجريبي</strong><p>المحطات والأوصاف هنا نموذج لتصميم التجربة، وليست دليلًا سياحيًا معتمدًا أو تأكيدًا لمواعيد الزيارة أو الأسعار أو التوافر أو إمكانية الوصول. يجب مراجعة المعلومات ميدانيًا وتوثيق مصادرها وموافقة أصحاب المحتوى قبل النشر.</p></div>
    </section>
  );
}
