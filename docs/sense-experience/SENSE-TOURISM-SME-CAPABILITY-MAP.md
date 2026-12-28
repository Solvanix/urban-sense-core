# SENSE Learning-to-Product Traceability: Tourism SME Capability Map

**Status:** Source review completed for the visible C2 course structure and Modules 1–5; product mapping is a proposed SENSE interpretation, not a claim that these capabilities are implemented.
**Pilot boundary:** Al-Eizariya remains the initial destination pilot.

## 1. Why this document exists

This document maps tourism-business learning themes to SENSE product and operating capabilities. The course platform is a research source only. SENSE product names and roadmap items remain independent of that source.

## 2. Source structure and observed completion state

The learner dashboard showed:
- One course: **C2: Manage Your Small to Medium Business in the Tourism Industry**.
- Status: **IN PROGRESS**.
- Progress: **33% Complete**, **2/6 Steps**.
- Last activity shown: December 21, 2026, 1:41 AM.
- Personal stats: **1 Courses**, **0 Completed**, **0 Certificates**.

The six listed steps and dashboard labels were:
1. M1: Introduction to Tourism Industry: Tourism Fundamentals — Completed.
2. M2: AI in tourism: Transforming Experience — Completed.
3. M3: Product Design and Management — Not started.
4. M4: Tourism Marketing — Not started.
5. M5: Business Management — Not started.
6. Course Feedback Survey — Incomplete.

**Important discrepancy:** Earlier SCORM inspection exposed content within M3, M4, and M5, including their sections and interactions, while the current course dashboard still labels those modules “Not started.” This means content inspection and platform completion tracking are not equivalent. Do not infer module completion from having opened or audited its SCORM content.

## 3. Final course step: feedback survey

The final listed step is **Course Feedback Survey**. The inspected page showed “FEEDBACK 1 OF 1”, a WPForms form, and a “Submit” button. It contained demographic questions, self-assessments, course/platform ratings, and free-text feedback prompts.

No feedback or demographic information was submitted. These answers represent the learner's personal experience and identity and must not be fabricated or inferred by an assistant. The course page showed no scored final exam, passing-grade threshold, or explicit certificate criteria. The observed dashboard sequence suggests the survey is the sixth and final step, but this observation alone does not prove that submitting it guarantees a certificate.

## 4. SENSE capability mapping

| Learning theme observed | SENSE capability/domain | Product implication | Evidence needed before claiming readiness |
|---|---|---|---|
| Tourism fundamentals, motivations, trends, impacts, stakeholders | Destination Intelligence | Destination facts, visitor needs, stakeholder and seasonality context | Verified local sources, visitor research, update owner |
| Tourism product components and quality | Experience Design & Catalog | Structured experiences with core, tangible, and augmented layers | Complete product records, provider permissions, QA |
| Market research, trends, product testing | Product Validation Operations | Pilot design, visitor feedback, iteration decisions | Test plan, sample, metrics, feedback and decision log |
| AI in tourism | SENSE AI Tourism Agent | Guided discovery, itinerary assistance, visitor support | Grounded content, guardrails, accessibility and human escalation tests |
| Segmentation, SMART goals, 7Ps, channels | Growth & Marketing Operations | Campaign planning, audience targeting, coordinated channel execution | Baselines, event instrumentation, campaign evidence |
| Governance, strategy, outsourcing, funding, budgeting | SENSE Business Operations | Roles, approvals, supplier management, budget and risk controls | Decision matrix, contracts, budget approvals, audit trail |
| CRM, booking, analytics, mobile and communication | Commerce & Visitor Operations | Enquiry/booking lifecycle, customer records, service analytics | Working workflows, privacy/security checks, integration tests |

## 5. Product priorities for the Al-Eizariya pilot

1. Establish a verified destination and attraction information layer.
2. Define a small number of complete, accessible visitor experiences rather than a large unvalidated catalog.
3. Create a route and itinerary journey with non-map alternatives and practical access information.
4. Add a human-reviewed visitor enquiry/assistance workflow before representing booking as available.
5. Instrument a small set of measurable outcomes, such as qualified enquiries, route engagement, information usefulness, and reported access barriers.
6. Establish municipal/provider roles and content approval before public publishing.
7. Use pilot findings to decide whether to launch, improve, pause, or pivot each experience.

## 6. Evidence and integrity rules

- Distinguish course content inspected from course steps marked complete.
- Do not submit personal demographic questions, ratings, or free-text feedback on the user's behalf.
- Do not claim a certificate, passing grade, or course completion without a platform-confirmed status.
- Do not convert illustrative course case-study metrics into SENSE performance.
- Do not claim that SENSE has CRM, booking, AI, analytics, or municipal integrations merely because they appear in a roadmap.
- Record each SENSE capability as **Implemented**, **Partially implemented**, **Planned**, or **Unverified**, with evidence.

## 7. Reference audit records

The following records preserve the learning-source inspection and interface findings:
- `docs/sense-experience/MAHARAT-C2-M3-DEEP-INSPECTION-2026-12-21.md`
- `docs/sense-experience/MAHARAT-C2-M4-M5-DEEP-AUDIT-2026-12-21.md`
- `docs/sense-experience/MAHARAT-C2-M5-DEEP-AUDIT-2026-12-21.md`

These are source-audit records. New SENSE specifications and implementation tasks should use SENSE capability/domain names.


## 8. Provider guidance vertical slice (December 28, 2026)

The existing Business Management Workbench in draft PR #33 now includes an original SENSE provider-development and market-evidence panel. It is an internal local-first planning capability, not a new standalone product, an AI/LLM service, a public provider portal, or a commerce publication path.

- Sector, launch country, stage and multiple target markets are independently selected. Initial sectors cover rural tourism, green solutions/biogas, crafts/CNC, apparel, digital/media/STEAM and other ventures.
- Shared checks cover need, differentiation, offer, costs, demand testing, inclusion/impact and positioning. Sector checks differ by the selected industry. Each distinct origin-to-target route has a separate review prompt (including local routes); no trade eligibility, regulatory approval, safety or customer demand is inferred.
- The next three open checks are selected deterministically by priority, with human review of risks ahead of promotion. A self-documented check counts only when a reference/note is also entered. Neither the count nor the list is a readiness certificate.
- Legacy plans continue to work. The optional `providerReadiness` property is an additive part of the existing browser-local plan and JSON export. Notes from inactive sectors and markets remain in that plan but are not counted in the active scope; changing the origin does not reuse the prior route's review note.
- Tourism points to the existing Routes and Experience Studio concepts (#83, #94); other sectors point toward Commerce catalog preparation. These are planning recommendations only: there is no record transfer, authentication, sharing, submission, public listing, or live integration. Biogas prompts are commercial/evidence and qualified-review guidance, not engineering or installation instructions.
- The source interpretation derives from the Maharat learning mapping (market testing, positioning, governance, budgeting, access) and original SENSE product decisions; it does not reproduce a third-party platform, content or design.
- User-entered notes must not include confidential records or personal data. The current PR's authentication and publication gates remain in force.

Implementation: `apps/sense-experience/src/providerReadiness.ts`, `apps/sense-experience/src/ui/ProviderReadinessPanel.tsx`, integrated in `BusinessManagementWorkbench.tsx`; tests: `apps/sense-experience/tests/providerReadiness.test.ts`. Full CI and practical browser checks must precede release. No deployment, paid API or server was added.


### Review follow-up / local safety and handoff

The independent Claude review of #33 / #94 identified that a punctuation-only self-note could hide a priority-zero item, and that exporting a whole business plan is inappropriate for a reviewer who does not need private financial fields. The implementation keeps all priority-zero items explicitly pending human review; no reviewer status can be set in this local surface. Reference text needs at least three letters/digits to count as a self-recorded reference, not as verified evidence.

The additive `reviewOffer` fields store an offer kind (product/service or experience), title and non-confidential description alongside the local plan. The separate `sense.provider-offer-review.v1` JSON packet is built from an allowlist of scope fields and check statuses; references are opted out by default and may be intentionally included only after a new preview. It never pulls structured budget, funding, earnings or cash fields. Manually entered text still requires user redaction. The packet contains no authority to publish and marks accessibility unknown pending review. This is a preparation/handoff format, not reviewer submission, linked catalog creation, or integration with #94. A structured accessibility contract and reviewer-controlled persistence remain next.

Each check now displays an original SENSE planning phase and thematic basis (Maharat M3/M4/M5, Switchers Access to Market where relevant, or SENSE sector-specific controls). This is traceability to themes, not copied curriculum or authorization to redistribute course material. Existing course audit notes require rights/provenance review before public republication.

The storage protection from draft PR #55 is incorporated into #33 without merging into main. The workbench keeps failed writes in the current draft, blocks overwriting unreadable stored records, and allows a separate unsaved-draft export. Browser verification uses the pinned Ubuntu 24.04 / Playwright Chromium runner, covering desktop/mobile, local restore, separate review packet, failed-write draft export and invalid-storage protection. Real users, assistive technologies, authentication, rights and field evidence remain release gates.
