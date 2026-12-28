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
  { id: "story", label: "الإنسان والذاكرة", activity: "قراءة قصة موثقة ومناقشة السياق المجتمعي" },
  { id: "stone", label: "الصخر والجيولوجيا", activity: "ملاحظة عينات صخرية آمنة ومقارنتها" },
  { id: "water", label: "المياه والاستدامة", activity: "رسم دورة الماء ومناقشة حصاد المطر" },
  { id: "steam", label: "STEAM وتصميم الحلول", activity: "تصميم نموذج مكتبي مبسط لخزان ماء" },
  { id: "impact", label: "المجتمع والأثر", activity: "اقتراح فكرة محلية ومؤشر أثر قابل للقياس" }
] as const;

export type WaterStoneModuleId = (typeof waterStoneModules)[number]["id"];
export type JourneyMode = "discover" | "explore" | "experience";

export const waterStonePresets: Record<JourneyMode, readonly WaterStoneModuleId[]> = {
  discover: ["story", "water"],
  explore: ["story", "stone", "water"],
  experience: ["water", "steam", "impact"]
};

export function createWaterStoneDraft(mode: JourneyMode, selected: readonly WaterStoneModuleId[]): ExperienceDraft {
  if (!Object.prototype.hasOwnProperty.call(waterStonePresets, mode)) throw new Error("Unknown journey mode");
  if (selected.length < 1 || selected.length > 3 || new Set(selected).size !== selected.length) {
    throw new Error("Choose one to three distinct modules");
  }
  const chosen = selected.map((id) => {
    const module = waterStoneModules.find((item) => item.id === id);
    if (!module) throw new Error("Unknown module");
    return module.activity;
  });
  const goals: Record<JourneyMode, string> = {
    discover: "اكتشاف قصة محلية موثقة تاريخيًا وفهم بعض علاقات الإنسان بالماء والمكان.",
    explore: "تحليل قضية الماء والصخر والمجتمع عبر ملاحظة ومناقشة تعليمية، دون ادعاء زيارة موقع.",
    experience: "تطبيق ما يتعلمه الضيف في نموذج أو نشاط مكتبي آمن وتقييم أثر فكرة محلية."
  };
  return {
    title: "حكايات الماء والصخر — تصور تعليمي قيد التطوير",
    category: "تراث مائي · استدامة · تعليم",
    publicArea: "الخليل، فلسطين — دراسة حالة تاريخية؛ لا توجد زيارة مؤكدة",
    guestGoal: goals[mode],
    stages: [
      "قبل اللقاء: التعرف إلى تقرير عام 2013 واختيار سؤال تعلم؛ لا يشمل البرنامج دخول البئر.",
      "جلسة تعليمية مقترحة في مكان آمن ومعتمد لاحقًا: " + chosen.join("؛ "),
      "بعد اللقاء: مشاركة فكرة للحفاظ على الماء وتوثيق ما تعلمه الضيف دون جمع بيانات شخصية."
    ],
    accessNeeds: [],
    accessOperationalNote: "يلزم تقييم مستقل لمكان النشاط: المداخل والمقاعد ودورات المياه وبدائل حسية ولغوية. لا يُفترض أن أي موقع متاح أو ملائم.",
    privateOperationalNotes: "المصدر الأرشيفي: " + waterStoneSource.url + " (2013-10-24؛ روجع 2026-12-28). التحقق من هوية الموقع ووضعه الحالي، إذن أصحاب العلاقة، مراجعة السلامة المهنية وقابلية الوصول؛ لا نزول إلى البئر ولا حفر أو اختبار للماء أو شربه. لا صور/نصوص معاد نشرها من التقرير دون إذن. لا سعر ولا حجز ولا موعد ثابت قبل اعتماده.",
    publicListingConsent: false
  };
}
