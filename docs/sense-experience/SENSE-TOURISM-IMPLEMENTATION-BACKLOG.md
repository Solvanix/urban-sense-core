# SENSE Tourism Experience — Implementation Backlog

**Status:** Planning backlog; all work items below are **Not started** unless evidence is added.
**Pilot boundary:** Al-Eizariya.
**Parent requirements:** [Tourism Product, Marketing & Operations Requirements](./SENSE-TOURISM-PRODUCT-MARKETING-OPERATIONS-REQUIREMENTS.md)
**Acceptance matrix:** [Tourism Experience Acceptance Test Matrix](./SENSE-TOURISM-EXPERIENCE-ACCEPTANCE-TEST-MATRIX.md)
**Commerce dependency:** [Commerce Operations Roadmap](../commerce-marketplace/IMPLEMENTATION-ROADMAP.md)

> This backlog is a plan, not proof that features exist. A task moves to **In progress** only when implementation work is linked; it moves to **Done** only when acceptance evidence is retained. No pilot outcomes, revenue, bookings, accessibility conformance, or municipal impact are assumed.

## Delivery rules

- Keep SENSE product decisions, source-derived learning, and unvalidated hypotheses distinguishable.
- Design for phone and desktop together; Arabic RTL and English LTR are first-class.
- Accessibility is part of the definition of done, with WCAG 2.2 AA as the target baseline; do not claim conformance without testing.
- Every product benchmark distinguishes global, regional, and local competitors and separates market-standard parity from evidence-backed SENSE differentiation.
- AI can assist and recommend; consequential publication, financial, privacy, and provider decisions require authorized human approval.
- Do not publish, deploy to production, activate payments, notify customers, or change live municipal systems without explicit owner approval.

## Priority key

- **P0 — Foundation/blocker:** required before a credible pilot journey or public release.
- **P1 — Pilot capability:** required to deliver and measure the first destination experience.
- **P2 — Expansion:** add after pilot evidence and validated demand.

## Backlog

| ID | Priority | Workstream | Deliverable / task | Acceptance criteria | Dependencies | Status |
|---|---|---|---|---|---|---|
| TOUR-001 | P0 | Product discovery | Inventory current SENSE tourism applications, repositories, hosting, data stores, integrations, authentication and deployment paths. | Each component is labelled verified / partial / unknown with source, owner and last-checked date; no credentials copied into docs. | Read-only access to relevant systems | In progress — initial GitHub-side inventory only |
| TOUR-002 | P0 | Product definition | Define the Al-Eizariya visitor journey from discovery to on-site visit, assistance and follow-up. | Journey map names visitor needs, steps, touchpoints, failure states, human support and measurable events; no unsupported claims. | TOUR-001; field evidence | Not started |
| TOUR-003 | P0 | Content & provenance | Build a destination/place/experience content schema with source register. | Every material factual claim has a source or is visibly marked unverified; each record has owner, review date and update status. | TOUR-001 | In progress — claim/evidence foundations exist; destination-wide source register incomplete |
| TOUR-004 | P0 | Competitive intelligence | Benchmark global, regional and local tourism platforms, destination apps, booking tools and relevant commerce products. | For each category record competitor, geography, audience, features, accessibility, mobile/desktop quality, business model, evidence/date, parity features, gaps and SENSE opportunity; distinguish verified facts from inference. | Research sources and defined product categories | Not started |
| TOUR-005 | P0 | Architecture | Map current SENSE capabilities to target product domains and define system boundaries. | Architecture diagram identifies front ends, services, data ownership, APIs, identity, analytics, hosting and integration risks; Experience and Urban Operations data are not merged by assumption. | TOUR-001 | In progress — partial technical inventory; full target architecture and deployment map outstanding |
| TOUR-006 | P0 | Design system | Specify responsive RTL/LTR patterns for key visitor and operator journeys. | Layouts and prototypes reviewed at 320, 360, 390, 768, 1024 and 1440 CSS px; no unintended horizontal overflow; touch targets and text scaling checked. | TOUR-005 | In progress — source audit and design foundation only; rendered breakpoint tests outstanding |
| TOUR-007 | P0 | Accessibility | Establish accessibility content model and test protocol. | Mobility, vision, hearing, cognition and communication access details can be recorded; keyboard, screen-reader, captions/transcripts, reduced motion, alt text and non-map alternatives are testable; defects tracked. | TOUR-006 | In progress — access planner and local preference safeguards exist; human/AT testing and full content model outstanding |
| TOUR-008 | P0 | Security & governance | Define roles, permissions, privacy, consent, audit and incident paths for visitor, provider, editor, reviewer and publisher. | Server-side authorization matrix and negative tests prevent unauthorized edits, access and publication; sensitive data is minimized. | TOUR-005 | In progress — reviewer/admin API authorization exists; client workbench/admin route access and publication gates remain unresolved |
| TOUR-009 | P0 | Release control | Implement or verify an explicit human publication gate for destination content and provider offers. | Draft/review/ready/pending states remain private; only an authorized human action publishes; direct URL, API, search, sitemap and cache leak tests pass. | TOUR-008; commerce publication spec | Not started |
| TOUR-010 | P1 | Experience design | Prototype one complete Al-Eizariya itinerary/experience with core, tangible and augmented layers. | Prototype states visitor value, inclusions, access, constraints, provider, price/quote status, assistance and evidence; no booking/payment is implied unless actually enabled. | TOUR-002, 003, 006, 007 | Not started |
| TOUR-011 | P1 | Navigation | Provide route guidance with map and equivalent accessible text instructions. | Route steps include distance/landmark cues and known access barriers; map is not the sole source; uncertain route/access data is labelled. | TOUR-003, 007, 010 | Not started |
| TOUR-012 | P1 | AI tourism agent | Define an AI-assisted visitor planning workflow and guardrails. | Agent asks for relevant constraints, cites/uses approved destination data, identifies uncertainty, offers accessible alternatives and escalates unsupported or safety-sensitive requests; it cannot invent availability or complete unenabled bookings. | TOUR-003, 007, 008, 010 | Not started |
| TOUR-013 | P1 | Marketing operations | Create campaign planning template using 7Ps, segments, SMART objectives and channel plan. | Every campaign has baseline, target, time window, owner, channel, budget assumption and KPI definitions; illustrative metrics are never reported as actual results. | TOUR-004, 010 | In progress — local planning workbench exists; no campaign execution or attributed results |
| TOUR-014 | P1 | Measurement | Define analytics event taxonomy and pilot measurement plan. | Events, consent, retention, baseline, numerator/denominator, source and reporting owner are documented; enquiry, booking and conversion are distinguished. | TOUR-002, 010, 013 | In progress — measurement dictionary drafted; no event instrumentation or actual KPI feed |
| TOUR-015 | P1 | Operations | Define enquiry, booking (only if enabled), change/cancellation, complaint and escalation workflows. | Each workflow has accurate statuses, accountable role, response path, exception handling and audit record; no false confirmation. | TOUR-005, 008, 010 | Not started |
| TOUR-016 | P1 | Pilot validation | Run a bounded prototype test with a defined audience and method. | Test plan specifies sample, recruitment, consent, task, success threshold and stop conditions; observations and decision (launch/improve/pause/pivot) are recorded. | TOUR-010–015 | Not started |
| TOUR-017 | P1 | QA | Execute acceptance matrix across functional, responsive, RTL, accessibility, security and content integrity checks. | Each case marked Pass only with evidence, otherwise Not run / Blocked / Fail; critical blockers prevent release. | TOUR-006–016 | Not started |
| TOUR-018 | P2 | Local commerce | Connect validated local providers and offers using tenant-scoped listing workflows. | Provider ownership, permission, content verification, availability and publication controls pass negative tests; no provider can alter another tenant's records. | TOUR-008, 009; commerce WP1–WP5 | Not started |
| TOUR-019 | P2 | Destination intelligence | Build operator dashboard for content readiness, visitor enquiries, service exceptions and pilot KPIs. | Dashboard displays source, freshness, definitions and missing data; no metric is shown as actual without an instrumented source. | TOUR-014, 015 | In progress — dashboard MVP is local-first; seed records remain review-needed and no live KPI feed exists |
| TOUR-020 | P2 | Sustainability | Evaluate environmental and community-impact indicators for the pilot. | Each indicator has a defensible method, baseline, boundary, data source and limitation; CO2 or SDG claims are not published from generic estimates alone. | TOUR-016; validated data sources | Not started |

## Initial execution order

1. **TOUR-001** — read-only technical and product inventory.
2. **TOUR-002 + TOUR-003** — journey and verified destination data.
3. **TOUR-004 + TOUR-005** — competitor evidence and architecture boundaries.
4. **TOUR-006 + TOUR-007 + TOUR-008 + TOUR-009** — responsive, inclusive, secure product foundations and publication gate.
5. **TOUR-010 + TOUR-011 + TOUR-012** — one visitor experience and AI-assisted planning.
6. **TOUR-013 + TOUR-014 + TOUR-015** — marketing, measurement and operating workflows.
7. **TOUR-016 + TOUR-017** — pilot validation and evidence-backed release decision.

## Verified implementation snapshot — 2026-12-21

The following statuses reflect source-level implementation evidence on branch `feat/sense-destination-ops-dashboard`, not production deployment or field validation:

- **TOUR-001:** Initial read-only inventory exists at `docs/architecture/SENSE-TECHNICAL-INVENTORY-READONLY-2026-12-21.md`. It covers repository metadata and selected engineering documents; several repositories, Pages settings and live environments remain unaudited.
- **TOUR-003:** Claim/evidence registry foundations exist, but destination-wide facts, source ownership and review dates are not yet complete.
- **TOUR-005:** The technical inventory documents parts of the current stack and separation boundaries. A complete target architecture, hosting map and integration design remain outstanding.
- **TOUR-006:** A source-level UX audit and proposed design-system foundation exist. They are not a shared component library or proof of visual behavior at the required viewport widths.
- **TOUR-007:** The access planner and preference-resilience tests exist. They do not certify WCAG conformance, venue accessibility or usability with assistive technology.
- **TOUR-008:** Server-side reviewer/administrator authorization exists for the provider/claim API. The new client-side operations workbenches and admin routes are not yet protected by an equivalent authenticated route gate; public release remains blocked.
- **TOUR-013:** A local-first Marketing 360 planning workbench exists. It does not launch campaigns, spend advertising budget or establish campaign performance.
- **TOUR-014:** A pilot measurement dictionary is documented. No live event instrumentation or actual KPI feed is established.
- **TOUR-019:** A Destination Operations dashboard MVP exists. Its Al-Eizariya seed records remain review-needed; it is not a live operational dashboard.

The workbenches and dashboard have passed the current SENSE Experience CI type-check, unit-test and production-build workflow on the integrated feature branch. This validates the build/test pipeline only; it does not validate real-device accessibility, production hosting, identity, live data or field outcomes.

## Evidence register template

For each task, retain:
- Evidence ID and task ID.
- Source / repository path / URL / test run.
- Date checked and environment.
- Expected result and observed result.
- Screenshot, log, test output or approved decision.
- Reviewer and unresolved limitations.

## Definition of done

A work item is Done only when its deliverable exists, acceptance criteria are met, evidence is linked, accessibility and security impacts are considered, and the product owner has approved any consequential release decision. Documentation alone does not count as implemented functionality.
