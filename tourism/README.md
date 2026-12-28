# SENSE Routes

هذه النسخة العامة على GitHub Pages هي طبقة اكتشاف سياحي وتوثيق، وليست نظام حجز أو اعتمادًا بلديًا.

## مصدر البيانات

المصدر المرجعي هو [`data/routes.json`](data/routes.json)، والإصدار الحالي من العقد هو `1.2.0`. يضم الدليل `field-guide.html` نسخة مضمّنة منه تعمل دون خادم، وتتحقق الاختبارات من تطابقهما.

كل مسار يحتوي على:

- `contentStatus`: حالة المحتوى التحريري.
- `confidence`: مستوى الثقة ومصادرها.
- `access`: حالة الوصول والأدلة المطلوبة.
- `booking`: حالة الحجز وما إذا كان مجرد اهتمام أو غير متاح.
- `difficulty`: مستوى الصعوبة الإرشادي، وليس تصنيفًا ميدانيًا معتمدًا.
- `experienceType`: نوع التجربة المستخدم في التصفية.
- `nextEvidence`: الخطوة التالية المطلوبة قبل رفع مستوى الوعد.

## SENSE Quest — مغامرة البطاقات

يحتوي `data/routes.json` على نموذج أولي لمغامرة من أربع بطاقات: سؤال لمضيف، منفعة لنقطة محلية، فعل عناية، ومشاركة قصة بإذن. التقدم يحفظ محليًا في جهاز الزائر فقط؛ لا يوجد حساب أو دفع أو قرعة تلقائية. أي جائزة مالية أو منفعة عامة تحتاج شريكًا معلنًا وميزانية وشروطًا وآلية مراجعة قبل الإعلان.

## لوحة المضيف والمراجع

توجد معاينة الواجهة في [`reviewer.html`](reviewer.html). تعرض إصدار رمز مؤقت، قائمة إنجازات الفرق، الموافقة والرفض، وسجل التدقيق. هذه محاكاة محلية؛ لا تصدر رموزًا حقيقية ولا تتصل بقاعدة بيانات أو نظام NFC إنتاجي.

## التصفية

تسمح الواجهة بالتصفية حسب:

- المدة: أقل من ساعة، من ساعة إلى ساعتين، أكثر من ساعتين.
- السهولة: سهل، متوسط.
- نوع التجربة: مشي، قصة، ورشة، طعام، طبيعة، عائلة.

التصفية واجهة اكتشاف فقط. لا تغيّر حالة المسار ولا تعني أن المسار أصبح متاحًا أو محجوزًا.

## حالات الثقة

تظهر بطاقة الثقة للمستخدم داخل كل بطاقة مسار، وتعرض:

1. حالة الوصول.
2. المصادر المستخدمة.
3. الأدلة المطلوبة التالية.
4. حالة الحجز أو غيابه.

لا يجوز إضافة مضيف أو سعر أو سعة أو نقطة لقاء من دون دليل قابل للمراجعة ومالك معلوم للمعلومة.

## التشغيل المحلي

```bash
python3 -m http.server 8765 --directory tourism
```

ثم افتح:

```text
http://127.0.0.1:8765/
```

## الاختبارات السريعة

```bash
node --test tourism/index.test.mjs tourism/package-preview.test.mjs tourism/field-guide.test.mjs tourism/experience-passport.test.mjs
python3 -m json.tool tourism/data/routes.json >/dev/null
```

## حدود الإصدار

- لا توجد مدفوعات.
- لا توجد حجوزات تشغيلية مؤكدة.
- لا توجد بيانات مرور حية.
- لا توجد شراكة بلدية مثبتة.
- لا توجد جائزة مضمونة أو نقاط بيع مشاركة قبل اعتمادها ميدانيًا.
- بعض المدد والتصنيفات تحريرية وتحتاج تحققًا ميدانيًا.

الهدف من هذه النسخة هو اختبار: هل يفهم الزائر المسار وحدوده؟ وهل يستطيع الانتقال من القصة إلى بطاقة قابلة للمراجعة دون تضليل؟

## الدليل الرقمي الثنائي اللغة

افتح [الدليل الميداني](field-guide.html) من الواجهة الرئيسية أو مباشرة. يعرض ستة تصورات تحريرية، ويتيح اختيار خطة شخصية، والتصفية، وقائمة الاستعداد، والتنزيل النصي والطباعة. يعمل دون API، ولا ينشئ حجزًا أو تحقّقًا ميدانيًا. يمكن حفظ مجلد `tourism` مع ملف الصورة المحلي للاستخدام دون اتصال؛ الروابط الخارجية تحتاج اتصالًا. احتفظ بالمصدر وتاريخ المراجعة، واختبر تطابق النسخة المضمّنة مع `data/routes.json` قبل أي إصدار جديد.

```sh
node --test tourism/field-guide.test.mjs
```

### Public visitor surface / operations boundary
The visitor entry no longer exposes the unconnected booking and quest prototypes, development-navigation widget, or internal build status. The source dataset and prior implementation remain in Git history; do not present those prototypes as live services. The guide exposes source links for each concept and clears the itinerary and checklist together. Image publication rights remain unverified; this branch must not be merged or released until they are cleared. The downloadable folder works offline; a hosted visit does not imply offline availability after closing the browser.

## Journey value and composition — draft (28 December 2026)

The field guide now includes a bilingual **journey value assistant** within its existing itinerary. It is an independent SENSE editorial/rule-based implementation, informed by the previously reviewed Maharat C2 product-design objectives and continual-improvement principles in The Switchers. It is not a copy of either platform, and does not call a language model/API.

- Discover (story), Explore (walk/nature), Experience (workshop/food/family): editorial classification of the existing six archived concepts, not new field-verified offerings.
- User picks a primary interest and activity-only time budget, then sees the intended value of selected concepts, stage coverage, time remaining/overrun, evidence-required count and one complementary candidate based on declared categories, time and missing stages.
- Only the existing canonical IDs in the guide can be selected, and unknown/paused records are ignored. A family-specific idea is not suggested automatically unless family is the explicit selected interest or already part of the itinerary. A suggestion is not a recommendation to set out: all present concepts require local checks. Clicking Add is explicit; the assistant does not replace the visitor's existing selections.
- Export includes activity time, intended values, and limits. Transfers, price, available capacity/host, accessibility suitability, route conditions, scheduling and actual outcomes are not calculated or guaranteed. Selected experience IDs are local-only as before; new time and interest preferences are session-only. No account, tracking, payment, booking, remote service, or external model invocation.

Validation: 34 combined Node tests passed, including 8 additional journey/value tests alongside existing guide and passport coverage. Browser tests extended for Arabic/English, selecting an interest and time, adding/removing a suggested component, updating total and downloading the explanation. Local browser tests could not launch because the Chromium executable was absent; the existing GitHub Actions pipeline must run the real browser checks. No deployment, merger or operational claim.


### SENSE interaction motion

The field guide now gives actual selection feedback both at the originating card and the itinerary destination: a short motion cue, selected state, exact selected count and a functional link to view the itinerary. Removing a selection also updates the message; blocked storage is explicitly distinguished from a saved itinerary. The passport announces real changes in its own saved list. These cues are disabled for reduced motion and hidden when printing. The design adapts general interaction principles from [Motion UI Interface](https://www.facebook.com/reel/1458912596365958/) without copying any example interface or animation asset. No reservation, payment, navigation or live availability is implied.

### Mobile discovery rail — design reference (28 December 2026)

The visitor guide's existing six concepts now use a horizontally scrolling native card rail on narrow screens when two or more results are present. A small visible part of the next card suggests continuation, with explicit Previous/Next controls and a List view toggle, localized for Arabic RTL and English LTR. At wider widths, when fewer than two results are returned, and in print, the normal grid remains. Scrolling respects reduced-motion settings. No new offer, recommendation or commercial functionality is created.

Inspired by the general discovery principle in [Motion UI Interface's six UX comparisons](https://www.facebook.com/reel/1672868617603233/); its example percentages are not conversion evidence for SENSE. The implemented colors, layout and code are original. The 34 combined model tests passed locally. Local Chromium could not launch because its system executable is absent; rail interaction, bidirectional behavior, list alternative, clipping, persistence and print must pass CI browser checks before deployment.

### Editorial review date is not a live access check

The guide displays its existing dataset review date next to the visitor's pre-travel notice, in Arabic and English, and includes it in the text itinerary export. Missing or invalid dates are declared unrecorded. The message does not convert an editorial source review into present-day field verification. It does not change route availability, booking state, local safety information or the underlying data. Print retains the notice. Model and browser regression tests cover the date, invalid dates, language switch and export.

### Plan builder: Discover, Explore, Experience — draft

The field guide lets a visitor collect parts of different experiences in the existing itinerary. It adds no new content: each of the six concepts offers its existing description as a **story** part and its existing activity text as an **activity** part, under the stage the concept already has in the journey assistant.

- **One plan.** Full experiences and parts share the same ordered list and the same device storage key. Plans saved before this change still load. Entries can be moved earlier or later, and removed.
- **No duplicates.** A part cannot be added twice, or next to the full experience that contains it. Adding the full experience replaces its parts.
- **Durations.** The dataset records an estimated duration for a whole experience only, so a single part shows no duration and is counted separately from the total. When both parts of an experience are in the plan, its recorded duration is counted once. Travel time, prices, routes and bookings are not calculated.
- **Status.** Every plan entry shows the local-check requirement with its recorded access status, on screen, in the download and in print.
- **Accessibility questions** remain in page memory only. Browser tests select all of them and check that storage, cookies, the URL and the download contain none.

### Trial entry page

`index.html` is the front door to the existing guide, plan builder and passport. It replaces the earlier home page, which loaded its data with `fetch` (blocked when a file is opened directly) and kept a second itinerary that the guide could not see. `app.js` and `styles.css` served only that page and were removed. A plan saved by the old home page is **not migrated**: it stays in the browser under `sense-routes-plan-v1`, and no page reads, displays, changes or deletes it.

- Arabic is in the markup; English is applied by the language button. The six concept names are tested against the guide's own data.
- The page stores nothing. Language travels between pages as `?lang=ar|en`, because browsers may isolate storage between local files. The entry finder passes only the selected public catalogue category and estimated-duration filter to the field guide; the guide validates these values, supports resetting them, and never carries plan details or accessibility answers in the URL. The four visitor navigation destinations are Experiences, Design your trip, My plan and Passport.
- The arch drawing is original inline SVG. No visitor page uses a photo, web font or other media file.
- Motion is limited to the drawing and hover feedback, and is off under `prefers-reduced-motion`.

### Clean trial package

`package-preview.sh` copies only the files named in its allowlist: `index.html`, `field-guide.html`, `experience-passport.html`, plus a generated `README.txt`. All drawings are original inline SVG, and text uses fonts already on the device. `package-preview.test.mjs` fails if any other file enters the package or a page refers to media, fonts or remote code.

`media/hero.jpg`, `media/map.jpg` and `media/stone.jpg` stay in the repository as source history with unverified publication rights. No visitor page refers to them and the package leaves them out. The Pages workflow now builds the tested visitor-only package and copies only the three allowlisted HTML pages into `_site/tourism/`. Source media, datasets, internal reviewer pages, and test files are excluded from this tourism publication path. This corrects the previous whole-directory copy; it does not establish rights to the retained media or verify current field access. The trial is still a draft and is not approved for public release until the outstanding field-evidence and review gates are met.

Build the folder, then open `tourism/index.html` inside it:

```sh
sh tourism/package-preview.sh /tmp/sense-routes-preview
```
