// Original SENSE provider planning rules; no live research, eligibility or approval.
export const sectors = [
  ["unspecified", "اختر مجال المشروع"],
  ["rural-tourism", "السياحة الريفية والتجارب"],
  ["biogas", "الحلول الخضراء والبيوغاز"],
  ["craft-cnc", "الحرف والتصنيع وCNC"],
  ["apparel", "الملابس والعلامات التجارية"],
  ["digital-steam", "المنتجات الرقمية والإعلام وتعليم STEAM"],
  ["other", "مجال آخر"]
] as const;
export const origins = [
  ["unspecified", "اختر بلد الانطلاق"],
  ["palestine", "فلسطين"],
  ["germany", "ألمانيا"],
  ["other", "بلد آخر"]
] as const;
export const markets = [
  ["palestine", "فلسطين"],
  ["germany", "ألمانيا"],
  ["europe-other", "أسواق أوروبية أخرى"],
  ["other", "أسواق أخرى"]
] as const;
export const stages = [
  ["idea", "فكرة"],
  ["prototype", "نموذج أو تجربة أولية"],
  ["operating", "مشروع قائم"]
] as const;
export type Sector = typeof sectors[number][0];
export type Origin = typeof origins[number][0];
export type Market = typeof markets[number][0];
export type Stage = typeof stages[number][0];
export type EvidenceStatus = "missing" | "planned" | "documented";
export type EvidenceNote = { status: EvidenceStatus; note: string };
// Shared offer/visitor question identifiers. These capture only provider self-reports;
// they are not access certification or individualized suitability assessments.
export const accessFeatures = {
  experience: [
    ["step-free", "مسار دون درجات"],
    ["distance-info", "معلومات واضحة عن مسافة المشي"],
    ["rest-seating", "أماكن جلوس واستراحة"],
    ["accessible-toilet", "دورة مياه مهيأة"],
    ["low-noise", "خيار أهدأ أو أقل ضوضاء"],
    ["accessible-transport", "خيارات نقل مهيأة"],
    ["communication", "وسائل تواصل بديلة"]
  ],
  product: [
    ["description", "وصف نصي واضح للمنتج"],
    ["packaging", "خيار تغليف يسهل فتحه"],
    ["ordering", "طريقة طلب ميسّرة"]
  ]
} as const;
export type AccessSelfStatus = "unknown" | "reported-available" | "reported-unavailable";
export type AccessAnswer = { selfStatus: AccessSelfStatus; observedOn: string };
type AccessDraft = Partial<Record<string, AccessAnswer>>;
type AccessDrafts = Record<ReviewOfferKind, AccessDraft>;
function validDate(value: unknown): string {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return "";
  const d = new Date(value + "T00:00:00Z");
  return Number.isFinite(d.getTime()) && d.toISOString().slice(0, 10) === value ? value : "";
}
function normalizeAccessDraft(value: unknown, kind: ReviewOfferKind): AccessDraft {
  const raw = record(value), out: AccessDraft = {};
  for (const [id] of accessFeatures[kind]) {
    if (!Object.prototype.hasOwnProperty.call(raw, id)) continue;
    const answer = record(raw[id]);
    if (answer.selfStatus === "reported-available" || answer.selfStatus === "reported-unavailable") {
      out[id] = { selfStatus: answer.selfStatus, observedOn: validDate(answer.observedOn) };
    }
  }
  return out;
}
export type ProviderPlan = {
  sector: Sector; origin: Origin; markets: Market[]; stage: Stage;
  evidence: Record<string, EvidenceNote>;
  reviewOffer: { kind: ReviewOfferKind; title: string; description: string; accessibility: AccessDrafts };
};
export type Check = {
  id: string; title: string; action: string; group: string; priority: number;
};
type Definition = Pick<Check, "title" | "action" | "priority">;
const common: Array<[string, Definition]> = [
  ["need", { title: "حاجة العميل والشريحة", action: "حدد مشكلة ملموسة وشريحة أولية، وسجل دليلاً من مقابلات أو ملاحظات حقيقية دون بيانات تعريفية.", priority: 1 }],
  ["position", { title: "القيمة والتميّز", action: "قارن البدائل الفعلية وحدد لماذا سيختار العميل العرض؛ وثق الافتراضات غير المختبرة.", priority: 2 }],
  ["offer", { title: "عرض قابل للتجربة", action: "حدد مكونات العرض وما يتضمنه وما يستثنيه ومعيار قبول الجودة.", priority: 2 }],
  ["economics", { title: "التكاليف ونموذج الإيراد", action: "أنشئ تقديراً مبنياً على عروض أسعار أو تكاليف موثقة، وافصل الإيراد المتوقع عن الفعلي والتمويل.", priority: 2 }],
  ["test", { title: "اختبار الطلب", action: "ضع اختباراً محدوداً بمؤشر نجاح ومدة ومصدر ملاحظات؛ سجل النتائج قبل قرار التوسع.", priority: 3 }],
  ["inclusion", { title: "الإتاحة والأثر المستدام", action: "حدد حواجز الوصول والأثر البيئي والاجتماعي، وأدلة قابلة للقياس دون ادعاء اعتماد أو استدامة.", priority: 2 }],
  ["brand", { title: "الهوية والرسالة والقنوات", action: "صغ رسالة مناسبة للشريحة واختبر قناة وصول واحدة، مع توثيق حقوق الصور والمحتوى.", priority: 3 }]
];
const sectorRules: Record<Sector, Array<[string, Definition]>> = {
  unspecified: [],
  "rural-tourism": [
    ["access-safety", { title: "إتاحة التجربة والسلامة الميدانية", action: "اطلب مراجعة بشرية للموقع والوصول والنقل واحتياجات الزوار؛ لا تعد بإتاحة أو سلامة غير مؤكدة.", priority: 0 }],
    ["host", { title: "المضيفون والمكونات المحلية", action: "وثق موافقة مزودي التجربة ومكونات الاكتشاف والاستكشاف والمشاركة وقدرتهم على تقديمها.", priority: 1 }],
    ["pilot", { title: "نموذج رحلة قابل للتقييم", action: "صمم تجربة محدودة واختبر فائدتها ومدة الأنشطة الفعلية، وافصل زمن التنقل والإتاحة عن التقديرات.", priority: 2 }]
  ],
  biogas: [
    ["safety", { title: "مراجعة السلامة والأدلة الفنية المؤهلة", action: "اطلب وثائق المورد ومراجعة مختص مؤهل للمنتج والتركيب والتشغيل قبل أي عرض. لا تستخدم هذه الأداة لتصميم أو تشغيل منشأة غاز.", priority: 0 }],
    ["customer", { title: "حالة الاستخدام وجدوى العميل", action: "حدد من يحتاج الحل وما المشكلة الاقتصادية أو البيئية، واستخدم أدلة موثقة بدلاً من وعود توفير أو أداء.", priority: 1 }],
    ["service", { title: "مسؤولية التوريد وخدمة ما بعد البيع", action: "وثق مسؤوليات المورد والدعم والصيانة وشروط عرض السعر دون ادعاء توافر أو اعتماد.", priority: 2 }]
  ],
  "craft-cnc": [
    ["sample", { title: "العينة والتصميم والحقوق", action: "جهز عينة تجارية غير خطرة، ووثق مصدر التصميم وحقوقه وجودة التشطيب ومعايير العميل.", priority: 1 }],
    ["supply", { title: "المواد وقدرة المورد", action: "تحقق من مصدر المواد والمهلة وقدرة الإنتاج عبر مورد مؤهل؛ لا تستخدم الأداة كدليل تشغيل للمعدات.", priority: 1 }],
    ["quality", { title: "الجودة والتغليف والتكرار", action: "حدد معايير قبول العينة والتغليف والرفض وخدمة ما بعد البيع.", priority: 2 }]
  ],
  apparel: [
    ["sample", { title: "عينات المقاسات والخامات", action: "اختبر عينات مع الجمهور المستهدف وحدد المقاسات والخامات ومدى ثبات الجودة.", priority: 1 }],
    ["brand", { title: "هوية العلامة ومصدرها", action: "حدد قصة العلامة والتميّز ومصدر المواد والتصنيع؛ تحقق من حقوق التصميم والاسم.", priority: 2 }],
    ["returns", { title: "المخزون والإرجاع", action: "اختبر حجم دفعة صغيرة ومدة التوريد وقدرة تبادل المقاسات والإرجاع قبل التوسع.", priority: 2 }]
  ],
  "digital-steam": [
    ["rights", { title: "الخصوصية والحقوق والإتاحة", action: "تحقق من حقوق الأصول وحماية البيانات وإتاحة الاستخدام؛ تجنب جمع بيانات المتعلمين غير اللازمة.", priority: 0 }],
    ["prototype", { title: "نموذج ومخرجات قابلة للاختبار", action: "عرّف وظيفة أو نتيجة تعلم محددة، واختبر نموذجاً محدوداً مع مستخدمين مستهدفين.", priority: 1 }],
    ["delivery", { title: "التسليم والدعم", action: "حدد مسؤولية الاستضافة أو التسليم والدعم، وتكلفة التشغيل الفعلية وحدود الخدمة.", priority: 2 }]
  ],
  other: [
    ["constraints", { title: "قيود القطاع ومخاطره", action: "حدد متطلبات الجودة والسلامة والإتاحة والحقوق، وراجعها مع المختص المناسب.", priority: 0 }],
    ["prototype", { title: "النموذج الأولي", action: "حدد مكوناً أو خدمة قابلة للاختبار، ومعيار قبول واقعي.", priority: 1 }]
  ]
};
const marketRules: Array<[string, Definition]> = [
  ["demand", { title: "دليل الطلب في السوق", action: "اختر شريحة فعلية في هذا السوق، واختبر الطلب والتسعير والبدائل محلياً ولا تفترض أن نتائج سوق آخر تنطبق هنا.", priority: 1 }],
  ["channel", { title: "قنوات الوصول والتنفيذ", action: "حدد لغة المحتوى والشركاء وقنوات البيع أو الاستفسار والتسليم والدعم، واختبر قابلية التنفيذ.", priority: 2 }]
];
function validChoice<T extends string>(options: readonly (readonly [T, string])[], input: unknown, fallback: T): T {
  return options.find(([key]) => key === input)?.[0] ?? fallback;
}
function record(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value) ? value as Record<string, unknown> : {};
}
function addRules(out: Check[], prefix: string, group: string, rules: Array<[string, Definition]>) {
  for (const [key, rule] of rules) out.push({ id: prefix + ":" + key, group, ...rule });
}
function scopedChecks(scope: Pick<ProviderPlan, "sector" | "origin" | "markets">): Check[] {
  const out: Check[] = [];
  addRules(out, "common", "أساسيات المشروع", common);
  if (scope.sector !== "unspecified") {
    const sectorLabel = sectors.find(([key]) => key === scope.sector)?.[1] ?? "القطاع";
    addRules(out, "sector:" + scope.sector, sectorLabel, sectorRules[scope.sector]);
  }
  for (const market of scope.markets) {
    const label = markets.find(([key]) => key === market)?.[1] ?? market;
    const group = "السوق: " + label;
    addRules(out, "market:" + market, group, marketRules);
    if (scope.origin !== "unspecified") {
      const local = (scope.origin === "palestine" || scope.origin === "germany") && scope.origin === market;
      out.push({
        id: "route:" + scope.origin + ":" + market + ":review", group, priority: 0,
        title: local ? "مراجعة متطلبات السوق المحلي" : "مراجعة مسار الوصول إلى السوق من بلد الانطلاق",
        action: local
          ? "حدد المتطلبات المحلية المناسبة للمنتج أو الخدمة، واطلب مراجعة مختص قبل الالتزام أو النشر."
          : "وثق بلد الإنتاج أو تقديم الخدمة وبلد العميل ومسار التنفيذ أو التسليم؛ اعرض متطلبات التجارة والضرائب والحقوق والتوافق على مختص. لا تفترض أهلية التصدير أو البيع."
      });
    }
  }
  return out;
}
const knownIds = new Set<string>();
for (const [sector] of sectors) for (const [origin] of origins) {
  for (const item of scopedChecks({ sector, origin, markets: markets.map(([market]) => market) })) knownIds.add(item.id);
}
export function normalizeProviderPlan(value: unknown): ProviderPlan {
  const input = record(value);
  const rawEvidence = record(input.evidence);
  const evidence: Record<string, EvidenceNote> = {};
  for (const id of knownIds) {
    if (!Object.prototype.hasOwnProperty.call(rawEvidence, id)) continue;
    const item = record(rawEvidence[id]);
    const status = item.status === "planned" || item.status === "documented" ? item.status : "missing";
    const note = typeof item.note === "string" ? item.note.slice(0, 600) : "";
    if (status !== "missing" || note.trim()) evidence[id] = { status, note };
  }
  const selected = Array.isArray(input.markets) ? input.markets : [];
  const offer = record(input.reviewOffer);
  const access = record(offer.accessibility);
  return {
    sector: validChoice(sectors, input.sector, "unspecified"),
    origin: validChoice(origins, input.origin, "unspecified"),
    markets: markets.map(([key]) => key).filter(key => selected.includes(key)),
    stage: validChoice(stages, input.stage, "idea"),
    evidence,
    reviewOffer: { kind: offer.kind === "experience" ? "experience" : "product", title: typeof offer.title === "string" ? offer.title.slice(0, 160) : "", description: typeof offer.description === "string" ? offer.description.slice(0, 1200) : "", accessibility: { product: normalizeAccessDraft(access.product, "product"), experience: normalizeAccessDraft(access.experience, "experience") } }
  };
}
export function updateAccessAnswer(value: unknown, kind: ReviewOfferKind, id: string, change: Partial<AccessAnswer>): ProviderPlan {
  const plan = normalizeProviderPlan(value);
  if ((kind !== "product" && kind !== "experience") || !accessFeatures[kind].some(([key]) => key === id)) return plan;
  const previous = plan.reviewOffer.accessibility[kind][id] ?? { selfStatus: "unknown", observedOn: "" };
  return normalizeProviderPlan({ ...plan, reviewOffer: { ...plan.reviewOffer,
    accessibility: { ...plan.reviewOffer.accessibility, [kind]: { ...plan.reviewOffer.accessibility[kind], [id]: { ...previous, ...change } } }
  } });
}
export function updateEvidence(value: unknown, id: string, change: Partial<EvidenceNote>): ProviderPlan {
  const plan = normalizeProviderPlan(value);
  if (!scopedChecks(plan).some(item => item.id === id)) return plan;
  const previous = plan.evidence[id] ?? { status: "missing", note: "" };
  return normalizeProviderPlan({ ...plan, evidence: { ...plan.evidence, [id]: { ...previous, ...change } } });
}
export function reviewProviderPlan(value: unknown) {
  const plan = normalizeProviderPlan(value);
  const checks = scopedChecks(plan).map(item => {
    const evidence = plan.evidence[item.id] ?? { status: "missing", note: "" };
    const referenceCharacters = evidence.note.match(/[\p{L}\p{N}]/gu)?.length ?? 0;
    const documented = evidence.status === "documented" && referenceCharacters >= 3;
    const requiresHumanReview = item.priority === 0;
    const phase = item.id.endsWith(":demand") || item.id === "common:need" || item.id.includes(":customer") ? "فهم السوق"
      : item.id === "common:test" || item.id.endsWith(":pilot") || item.id.endsWith(":prototype") ? "اختبار وتحسين"
      : item.id === "common:brand" || item.id.endsWith(":channel") || item.id.startsWith("route:") ? "الوصول إلى السوق"
      : "تصميم العرض وإدارة الأعمال";
    const methodBasis = item.id === "common:position" || item.id === "common:brand" || item.id.endsWith(":channel") || item.id.startsWith("route:")
      ? "SENSE · Access to Market / Maharat M4 (مواءمة أصلية)"
      : item.id === "common:need" || item.id === "common:offer" || item.id === "common:test" || item.id.endsWith(":demand") || item.id.endsWith(":pilot")
        ? "SENSE · Maharat M3 (مواءمة أصلية)"
        : item.id === "common:economics" ? "SENSE · Maharat M5 (مواءمة أصلية)" : "SENSE · ضوابط خاصة بالقطاع";
    return { ...item, evidence, documented, requiresHumanReview, phase, methodBasis };
  });
  const missingScope = [
    ...(plan.sector === "unspecified" ? ["حدد مجال المشروع."] : []),
    ...(plan.origin === "unspecified" ? ["حدد بلد الانطلاق."] : []),
    ...(plan.markets.length === 0 ? ["حدد سوقاً مستهدفاً واحداً على الأقل."] : [])
  ];
  const next = checks.filter(item => !item.documented).sort((a, b) => a.priority - b.priority).slice(0, 3);
  const stageHint: Record<Stage, string> = {
    idea: "اختبر الحاجة قبل الاستثمار في إنتاج أو مخزون أو حملة.",
    prototype: "ابدأ بعينة وتجربة محدودة وسجل نتائج الاختبار قبل التوسع.",
    operating: "راجع بيانات التشغيل الفعلية وجودة التسليم ونتائج كل سوق قبل التوسع."
  };
  const senseFit = plan.sector === "rural-tourism"
    ? "SENSE Routes / Experience Studio: صمم تجربة ومكوناتها للمراجعة؛ ويمكن تقييم عروض المنتجات المحلية ضمن التجارة."
    : plan.sector === "unspecified"
      ? "حدد القطاع لاقتراح مسار داخل منظومة SENSE."
      : "SENSE Commerce: حضّر ملف عرض منتج أو خدمة ومصادر الأدلة؛ ليس إدراجاً أو نشراً تلقائياً.";
  const pendingHumanReview = checks.filter(item => item.requiresHumanReview);
  return { plan, checks, missingScope, next, pendingHumanReview, documentedCount: checks.filter(item => item.documented).length, stageHint: stageHint[plan.stage], senseFit };
}

export type ReviewOfferKind = "product" | "experience";
export function prepareProviderReviewPacket(value: unknown, offer: { kind: ReviewOfferKind; title: string; description: string; includeReferences: boolean }) {
  const review = reviewProviderPlan(value);
  const title = offer.title.trim().slice(0, 160);
  const description = offer.description.trim().slice(0, 1200);
  if ((offer.kind !== "product" && offer.kind !== "experience") || !title || !description) return null;
  if (review.missingScope.length > 0) return null;
  // Allowlist only the current scope and review fields; never spread a full business plan.
  return {
    schema: "sense.provider-offer-review.v1",
    kind: offer.kind, title, description,
    sector: review.plan.sector, origin: review.plan.origin, stage: review.plan.stage,
    markets: [...review.plan.markets],
    state: "awaiting-human-review",
    publicationAuthorized: false,
    accessibility: {
      schema: "sense.accessibility-intake.v1",
      status: "unknown-pending-review",
      attributes: accessFeatures[offer.kind].map(([id]) => {
        const answer = review.plan.reviewOffer.accessibility[offer.kind][id];
        return { id, selfStatus: answer?.selfStatus ?? "unknown", observedOn: answer?.observedOn || null,
          source: answer ? "provider-self-report" : null, reviewStatus: "not-reviewed" };
      })
    },
    evidence: review.checks.map(check => ({
      id: check.id, title: check.title, phase: check.phase,
      selfStatus: check.documented ? "self-documented" : check.evidence.status === "missing" ? "missing" : "planned-or-incomplete",
      humanReview: check.requiresHumanReview ? "required-pending" : "not-reviewed",
      ...(offer.includeReferences && check.evidence.note.trim() ? { reference: check.evidence.note.trim() } : {})
    }))
  };
}
