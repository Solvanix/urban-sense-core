# SENSE Experience

> **تطبيق عربي مستقل لمسار مزودي الخدمات والتجارب والمراجعة البشرية.** يشارك Urban‑Sense المستودع ومعايير الجودة فقط؛ ولا يقرأ أو يكتب بلاغاته أو مستخدميه أو أدواره أو قاعدة بياناته.

[العودة إلى فهرس رحلة المستخدم](../../INDEX.md)

## المنتج الحالي بصراحة

| المجال | الحالة |
|---|---|
| الواجهة العامة ومسار الجاهزية | موجودان في الكود وقابلان للتشغيل محليًا. |
| اكتشاف المسارات وخطة اليوم | موجودان في الواجهة العامة مع حفظ محلي ومسودة طلب مراجعة آمنة. |
| API، مخطط البيانات، وترحيلات الخدمة | موجودة داخل التطبيق وبحدود مستقلة. |
| هوية المراجع وعقد أدواره | موجودان في الكود مع قيود وتدقيق مستقلين. |
| سجل الادعاءات والأدلة والمراجعة | موجود في الكود والاختبارات؛ ترحيله مولّد ولم يطبق، ولا يقبل بيانات حقيقية بعد. |
| رابط إنتاج مستقل | غير موجود بعد. |
| استقبال بيانات مزودين حقيقية | غير مسموح قبل تشغيل مستقل وهوية مراجع نشطة وضوابط احتفاظ وموافقة جاهزية مكتوبة. |
| دليل عام حقيقي أو حجوزات أو أسعار أو تقييمات | المسارات الحالية مقترحة وموسومة بحالة التحقق؛ لا يوجد حجز أو سعر أو توافر حي. |

### مخطط تصميم التجربة — `/مخطط-التجربة` أو `/experience-design-planner`

- أداة تخطيط محلية لتصميم التجربة من الفكرة والهدف والجمهور إلى الأنشطة والوصول والسلامة ودليل السوق والاستدامة والميزانية.
- تحفظ المسودة في `localStorage` على الجهاز الحالي فقط؛ لا ترسل بيانات إلى API أو مزوّد ولا تنشر بطاقة عامة.
- تتضمن دورة اختبار السوق حالات منفصلة ومتطلبات دليل قبل الانتقال من التخطيط إلى التنفيذ والتقييم.
- المجموع المالي المعروض هو مجموع تكاليف مخططة فقط، وليس سعراً أو إيراداً أو ربحاً.
- لا تعتبر تعبئة النموذج دليلاً على الترخيص أو السلامة أو إتاحة المكان أو وجود طلب سوقي.

## التشغيل والمسارات المحلية

| المسار | الغرض | الحد التشغيلي |
|---|---|---|
| `/` | منصة SENSE السياحية: صورة المكان، المسارات، وخطة اليوم. | محتوى مقترح واضح الحالة؛ لا توافر حي. |
| `/اكتشف` أو `/discover` | دليل المسارات والفلاتر. | يحفظ اختيارات الزائر محليًا. |
| `/حجزي` أو `/booking` | خطة اليوم ومسودة طلب المراجعة. | لا إرسال خادمي ولا دفع نهائي في النسخة التجريبية. |
| `/للشركاء` أو `/partners` | تعريف أصحاب التجارب بمسار الشراكة. | يبدأ من `/انضم` عند تفعيل الخدمة المستقلة. |
| `/جواز-المشروع` أو `/tourism-readiness` | ملف جاهزية سياحية قابل لإعادة الاستخدام. | يحفظ محليًا ويولد بطاقة عرض، مقابلة، قصة WordPress، وفجوات تطوير. |
| `/انضم` أو `/providers` | مسار انضمام/جاهزية مزود. | لا يُعامل كفتح تسجيل إنتاجي. |
| `/مراجعة` | واجهة قائمة المراجعة. | يتطلب إعداد هوية مراجع مستقلة عند التشغيل الفعلي. |
| `/سجل-الادعاءات` أو `/claims` | مسودة ادعاء/دليل خاصة وطابور مراجعة مقيد. | لا رفع ملفات ولا نشر تلقائي ولا بيانات حقيقية قبل التفعيل. |

## الفصل عن Urban‑Sense

لا يوجد حساب موحد، ولا قاعدة بيانات مشتركة، ولا وصول مشترك إلى البلاغات أو عضويات البلديات. أي عملية قبول أو مراجعة أو نشر في SENSE Experience يجب أن تستخدم هوية ومخزنًا وسجل تدقيق وعقد بيانات خاصًا بالخدمة.

## البنية داخل هذا المجلد

| الموضع | الغرض |
|---|---|
| `src/ui/` | الموقع العام، الدعوة، وتجربة واجهة الجاهزية. |
| `src/onboarding/` | عقود ومسار انضمام ومراجعة مزودين. |
| `server/` | Express/tRPC، هوية المراجع، وخدمات المراجعة المستقلة. |
| `drizzle/` | مخطط وترحيلات قاعدة البيانات الخاصة بالخدمة. |
| `tests/` | اختبارات الانضمام، المسارات، المراجعة، الهوية، ومنع تجاوز الصلاحيات. |

## الجودة والتشغيل المحلي

```bash
pnpm install --frozen-lockfile
pnpm check
pnpm test
pnpm build
pnpm dev
pnpm dev:api
```

قبل إضافة متغيرات بيئة أو تطبيق ترحيلات أو إدخال بيانات حقيقية، راجع بوابات الجاهزية أدناه. لا تستخدم التخزين المحلي أو إعدادات التطوير مع بيانات مزودين حقيقية.

## الوثائق الملزمة قبل التشغيل

- [جاهزية البيانات الحقيقية](../../docs/sense-experience/REAL-DATA-READINESS.md)
- [عقد هوية المراجع](../../docs/sense-experience/REVIEWER-IDENTITY-CONTRACT.md)
- [عقد بيانات الخدمة](../../docs/sense-experience/SERVICE-DATA-CONTRACT.md)
- [حدود المنتج](../../docs/sense-experience/PRODUCT-BOUNDARIES.md)
- [SENSE Live وخطة الطوارئ](../../docs/sense-experience/SENSE-LIVE-AND-EMERGENCY-PLAN.md)
- [حجز مقاعد الندوات البيئية — MVP](../../docs/sense-experience/SEMINAR-BOOKING-MVP.md)
- [استراتيجية النطاق: العيزرية أولًا، فلسطين تدريجيًا](../../docs/sense-experience/PALESTINE-SCOPE-STRATEGY.md)
- [خارطة منصة SENSE للمدن والبلديات الفلسطينية](../../docs/sense-experience/PALESTINE-SENSE-PLATFORM-ROADMAP.md)
- [دليل التسليم الهندسي الحي](../../docs/sense-experience/ENGINEERING-HANDOFF.md)
- [مدخل وثائق المنظومة](../../docs/README.md)

### Cache isolation and draft budget
The service worker retires legacy SENSE Experience runtime caches and never intercepts requests. A fresh offline reload is not supported; this is intentional until an audited public-static-asset-only offline strategy exists. Draft storage remains local on the device (do not enter confidential information on shared devices). Budget currency is explicit in the version 2 local export; legacy drafts have no assumed currency. Blank duration and group size can be saved as incomplete drafts, but are required for validated exports.

### Visitor-facing boundary
The public home and itinerary now omit the operations atlas/launchpad, community test navigation, demo-only visit signals, unconnected seminar and booking forms, and provider onboarding CTA. The source components and direct internal routes remain available for development; hiding links is not authentication or authorization. Public registration, booking, live status, and operational launch require separate end-to-end verification and access controls.
