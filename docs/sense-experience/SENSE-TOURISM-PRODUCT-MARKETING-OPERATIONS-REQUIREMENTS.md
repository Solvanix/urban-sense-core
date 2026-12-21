# SENSE Tourism Product, Marketing & Operations Requirements

**Status:** Research-derived product requirements; not an implementation or a claim of deployed capability.  
**Scope:** SENSE tourism products and destination services. The first destination pilot remains Al-Eizariya.  
**Evidence basis:** Learning-source audits recorded in the repository under `docs/sense-experience/`. Those audit records identify the source course where relevant; this product specification is intentionally named for SENSE, not for the learning platform.

## 1. Purpose

Translate verified learning material and observed course-interface patterns into actionable requirements for SENSE. Keep source-derived concepts, SENSE design decisions, and unvalidated hypotheses distinct.

## 2. Tourism product model

Treat a tourism product as a complete experience composed of:
- **Core benefit:** the need or motivation the visitor is trying to satisfy.
- **Tangible offer:** attractions, activities, transport, accommodation, and other concrete service elements.
- **Augmented layer:** supporting information, booking or enquiry, access guidance, assistance, follow-up, and service recovery.

SENSE requirement: every published experience must describe its core value, tangible inclusions, augmented support, audience, constraints, accessibility information, price or quote status, responsible provider, and evidence/source for material claims.

## 3. Product discovery and validation

Before launch, each experience must have:
1. A defined target segment and visitor need.
2. A clear product objective and measurable success criteria.
3. A competitor and alternative-offer review.
4. A documented prototype or sample journey.
5. A selected test audience/location and test method.
6. A record of observations, feedback, incidents, and performance.
7. An iteration decision: launch, improve, pause, or pivot.

Do not convert illustrative course examples or generic market trends into SENSE performance claims. A pilot is evidence only for the scope actually tested.

## 4. Experience quality and accessibility

Evaluate each experience against six quality dimensions:
- Quality and reliability
- Uniqueness and local relevance
- Visitor experience
- Accessibility
- Sustainability
- Value for money

Accessibility is a release requirement, not a marketing label. Record practical access information and alternatives for mobility, vision, hearing, cognition, and communication needs. Provide text alternatives for visual information, captions/transcripts for media, keyboard-operable interactions, reduced-motion options, and non-map alternatives to route instructions. Test against WCAG 2.2 AA where applicable; do not claim conformance without documented testing.

## 5. Marketing and growth operations

Use the 7Ps as an operational checklist:
- Product
- Price
- Place
- Promotion
- People
- Process
- Physical evidence

For each campaign:
- Define a segment/persona using evidence, not stereotypes.
- Set SMART objectives and a baseline.
- Choose a coordinated channel mix (owned, earned, and paid).
- Align message, landing experience, service capacity, and follow-up.
- Track relevant funnel metrics such as qualified visits, enquiries, booking conversion where booking is genuinely enabled, acquisition cost, repeat engagement, and campaign return.
- Review results and optimize iteratively.

Do not present traffic, conversion, bookings, customer acquisition cost, or ROI as actual SENSE results unless instrumented and evidenced. Example metrics in learning materials are examples only.

## 6. Business governance and operating model

SENSE operating procedures should define:
- Decision rights, accountability, transparency, and stakeholder responsibilities.
- Vision, mission, measurable strategic objectives, and an action plan.
- What is performed internally versus outsourced, with selection criteria, service levels, ownership, data access, and exit/continuity arrangements.
- Funding sources and restrictions, cash-flow assumptions, budget owners, and approval thresholds.
- Planning cadence, variance review, and documented decisions.
- Digital systems, data ownership, integrations, access controls, backup, and incident response.

Do not treat grants, loans, investment, or projected sales as secured funds or realized revenue until documented.

## 7. Digital operating capabilities to consider

The product roadmap may evaluate CRM, enquiry/booking workflows, digital marketing, analytics, mobile-first service delivery, and automated communications. Each capability must have:
- A named owner and user roles.
- A defined workflow and exception path.
- Data minimization and permission controls.
- Human escalation for consequential decisions.
- Audit history and measurable acceptance tests.

AI may assist with drafting, analysis, recommendations, and routine support. It must not independently approve commercial claims, publish provider listings, commit funds, or make consequential changes without authorized human approval.

## 8. Minimum release gates

A tourism experience or campaign is not ready for public launch until:
- Content, ownership, provider permission, and factual claims are verified.
- Audience, price/quote, availability, and fulfilment boundaries are explicit.
- Accessibility and responsive checks have passed for the supported journey.
- Privacy, security, and consent checks are complete.
- Analytics events and baseline definitions are documented.
- Support, cancellation/change, complaint, and escalation paths are defined.
- An authorized human has approved publication.

## 9. Evidence and traceability

Maintain three distinct evidence classes:
1. **Source-derived:** concepts explicitly present in the reviewed learning material.
2. **SENSE requirement/decision:** an intentional product or operating rule adopted by SENSE.
3. **Unvalidated hypothesis:** an idea requiring research, prototype testing, or field evidence.

Reference audit records (source provenance):
- `docs/sense-experience/MAHARAT-C2-M3-DEEP-INSPECTION-2026-12-21.md`
- `docs/sense-experience/MAHARAT-C2-M4-M5-DEEP-AUDIT-2026-12-21.md`
- `docs/sense-experience/MAHARAT-C2-M5-DEEP-AUDIT-2026-12-21.md`

These audit filenames are historical source-audit records, not SENSE product names. New product specifications, implementation tasks, and tests should use SENSE capability/domain names.

## 10. Next implementation work

1. Convert each requirement into a traceable issue and acceptance test.
2. Map current SENSE capabilities against these requirements; mark each as implemented, partial, planned, or unverified.
3. Prioritize the Al-Eizariya pilot journey and one measurable visitor outcome.
4. Run responsive and accessibility tests across 320, 360, 390, 768, 1024, and 1440 px widths, including RTL and keyboard/screen-reader checks.
5. Keep all pilot results and commercial outcomes evidence-backed.
