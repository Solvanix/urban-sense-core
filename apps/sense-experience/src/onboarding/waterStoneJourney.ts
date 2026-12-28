import type { ExperienceDraft } from "./experienceCard.js";

/**
 * A research lead, not a verified site or a bookable experience.
 * Archived reporting documents a story; it cannot establish access today.
 */
export const waterStoneSource = {
  url: "https://www.youtube.com/watch?v=6oS5-9jVBOg",
  publisher: "وكالة وطن للأنباء",
  publishedOn: "2013-10-24",
  reviewedOn: "2026-12-28",
  evidenceType: "archival-report",
  currentAccess: "not_verified",
  publicListing: "blocked_pending_review"
} as const;

export const waterStoneModules = [
  { id: "story", label: "الإنسان والذاكرة", activity: "قراءة قصة موثقة ومناقشة السياق المجتمعي", outcome: "تمييز ما يرويه المصدر التاريخي وما يحتاج تحققًا", minutes: 15 },
  { id: "stone", label: "الصخر والجيولوجيا", activity: "ملاحظة عينات صخرية آمنة ومقارنتها", outcome: "فهم اختلاف خصائص الصخور وعلاقتها بالمكان", minutes: 20 },
  { id: "water", label: "المياه والاستدامة", activity: "رسم دورة الماء ومناقشة حصاد المطر", outcome: "شرح علاقة الماء بالموارد المحلية وحصاد المطر", minutes: 20 },
  { id: "steam", label: "STEAM وتصميم الحلول", activity: "تصميم نموذج مكتبي مبسط لخزان ماء", outcome: "رسم نموذج تعليمي مبسط وتقييم فكرته", minutes: 30 },
  { id: "impact", label: "المجتمع والأثر", activity: "اقتراح فكرة محلية ومؤشر أثر قابل للقياس", outcome: "صياغة فكرة مجتمعية ومؤشر لقياسها", minutes: 15 }
] as const;

export type WaterStoneModuleId = (typeof waterStoneModules)[number]["id"];
export type JourneyMode = "discover" | "explore" | "experience";

export const waterStonePresets: Record<JourneyMode, readonly WaterStoneModuleId[]> = {
  discover: ["story", "water"],
  explore: ["story", "stone", "water"],
  experience: ["water", "steam", "impact"]
};

export function previewWaterStoneJourney(mode: JourneyMode, selected: readonly WaterStoneModuleId[]) {
  if (!Object.prototype.hasOwnProperty.call(waterStonePresets, mode)) throw new Error("Unknown journey mode");
  if (selected.length < 1 || selected.length > 3 || new Set(selected).size !== selected.length) {
    throw new Error("Choose one to three distinct modules");
  }
  const chosen = selected.map((id) => {
    const module = waterStoneModules.find((item) => item.id === id);
    if (!module) throw new Error("Unknown module");
    return module;
  });
  const approaches: Record<JourneyMode, string> = {
    discover: "التعرف الأولي إلى الوحدات المختارة",
    explore: "استكشاف الوحدات المختارة ومناقشتها",
    experience: "التفاعل التعليمي مع الوحدات المختارة"
  };
  return {
    activities: chosen.map(({ id, label, activity, outcome, minutes }) => ({ id, label, activity, outcome, minutes })),
    goal: approaches[mode] + ": " + chosen.map((module) => module.outcome).join("؛ ") + ".",
    // Design estimate only: 10 minutes introduction and 10 minutes reflection.
    suggestedMinutes: 20 + chosen.reduce((total, item) => total + item.minutes, 0),
    status: "research_draft" as const
  };
}

export function createWaterStoneDraft(mode: JourneyMode, selected: readonly WaterStoneModuleId[]): ExperienceDraft {
  const preview = previewWaterStoneJourney(mode, selected);
  return {
    title: "حكايات الماء والصخر — تصور تعليمي قيد التطوير",
    category: "تراث مائي · استدامة · تعليم",
    publicArea: "الخليل، فلسطين — دراسة حالة تاريخية؛ لا توجد زيارة مؤكدة",
    guestGoal: preview.goal,
    stages: [
      "قبل اللقاء: التعرف إلى تقرير عام 2013 واختيار سؤال تعلم؛ لا يشمل البرنامج دخول البئر.",
      "جلسة تعليمية مقترحة في مكان آمن ومعتمد لاحقًا: " + preview.activities.map((item) => item.activity).join("؛ "),
      "بعد اللقاء: مشاركة فكرة للحفاظ على الماء وتوثيق ما تعلمه الضيف دون جمع بيانات شخصية."
    ],
    accessNeeds: [],
    accessOperationalNote: "يلزم تقييم مستقل لمكان النشاط: المداخل والمقاعد ودورات المياه وبدائل حسية ولغوية. لا يُفترض أن أي موقع متاح أو ملائم.",
    privateOperationalNotes: "المصدر الأرشيفي: " + waterStoneSource.url + " (2013-10-24؛ روجع 2026-12-28). التحقق من هوية الموقع ووضعه الحالي، إذن أصحاب العلاقة، مراجعة السلامة المهنية وقابلية الوصول؛ لا نزول إلى البئر ولا حفر أو اختبار للماء أو شربه. لا صور/نصوص معاد نشرها من التقرير دون إذن. لا سعر ولا حجز ولا موعد ثابت قبل اعتماده.",
    publicListingConsent: false
  };
}
