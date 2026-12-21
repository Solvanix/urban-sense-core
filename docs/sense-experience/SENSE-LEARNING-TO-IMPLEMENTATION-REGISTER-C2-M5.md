# SENSE Learning-to-Implementation Register — Tourism SME Management (C2 / M5)

**Status:** Living implementation register; derived from course progress and verified learning activities, not evidence that the listed capabilities are already deployed.
**Scope:** SENSE ecosystem, with the Al-Eizariya tourism pilot as the initial destination context.
**Source course:** Manage Your Small to Medium Business in the Tourism Industry (C2), Module 5 — Business Management.
**Last reviewed:** 2026-12-21

## 1. Evidence boundary

- LMS course progress reported: 66%; M1–M4 completed.
- M5 SCORM progress reported: 50%.
- M5 Sections 1 Corporate Governance and 2 From Vision to Strategy were already complete.
- Section 3 Outsourcing was completed in the latest learning session. The three correct responses were supported by course content: define objectives and expectations; establish clear and detailed contracts; monitor and evaluate performance regularly.
- Section 4 Funding Your Activities remains in progress. The SCORM scenario repeated a venture-capital question after a supported answer; treat this as a suspected interaction/progress-loop blocker, not proof of completion.
- Sections 5 Planning and Budgeting and 6 Digital Transformation and Integration were not started in that session.
- No survey was submitted; no personal data was entered; no End of Module or Mark Complete action was taken.
- These are learning and LMS observations. They are not proof of SENSE revenue, provider contracts, municipal approval, bookings, or production deployment.

## 2. Translate learning into SENSE operating controls

### 2.1 Governance → decision rights and evidence
Create a lightweight governance register for each SENSE product and pilot:
- Product owner, operational owner, technical owner, data steward, reviewer, and authorized publisher are explicit roles.
- Every material decision records date, decision owner, rationale, affected product/data, evidence, and review date.
- Separate proposal, review, approval, publication, and operational execution.
- AI may draft, classify, compare, and recommend; it must not approve claims, publish provider content, commit funds, or change access rights autonomously.
- Keep SENSE Experience, Urban-Sense civic reporting, commerce, and other product data/permissions separate unless an explicit architecture decision authorizes a controlled integration.

**Acceptance checks**
- Every public claim has a source, verification status, owner, and last-checked date.
- No provider listing becomes public without an authorized human publisher.
- No production integration is enabled by documentation alone; require security, privacy, identity, and operational readiness checks.

### 2.2 Strategy → measurable destination outcomes
For the Al-Eizariya pilot, define a hypothesis-to-measurement chain rather than asserting impact:
- Visitor discovery → qualified destination/profile views.
- Planning → itinerary starts, route detail views, and accessibility-information use.
- Local economic connection → merchant/provider enquiries and attributable referrals.
- Experience quality → accessible feedback completion, issue themes, and provider follow-up.
- Institutional value → response ownership, time-to-triage, closure evidence, and aggregate reporting.

For each metric, document: definition, numerator/denominator, event source, consent/legal basis, owner, baseline, target rationale, reporting cadence, and known limitations. Do not invent baselines or claim increases before measurement.

### 2.3 Outsourcing → supplier and partner management
Use a documented service-provider lifecycle:
1. Define the business need, scope, deliverables, service levels, exclusions, and acceptance criteria.
2. Assess capability, references, safeguarding, accessibility, privacy/security, continuity, and conflicts of interest.
3. Agree written terms: ownership/licensing, confidentiality, data processing, subcontracting, support, incident reporting, exit/transition, and payment milestones.
4. Assign a SENSE contract owner and operational contact.
5. Monitor agreed KPIs and service quality at a stated cadence.
6. Record corrective actions, decisions, renewals, and offboarding.

**Pilot examples:** tour guides, transport providers, experience hosts, craft suppliers, content creators, translation/accessibility services, hosting and software vendors. Do not imply any of these relationships currently exists.

**Acceptance checks**
- Each active supplier has a named owner, signed/approved terms, scope, evidence of acceptance, and review date.
- No sensitive visitor data is shared with a supplier without approved purpose, minimum necessary fields, retention, and access controls.
- Outsourced work is not accepted solely because a file or task was delivered; verify against agreed criteria.

### 2.4 Funding → evidence-led financing readiness
Do not select a funding source before defining the use of funds and evidence:
- Separate grant, self-funding, debt, equity/venture capital, angel investment, sponsorship, and earned revenue as different instruments with different obligations.
- Prepare a use-of-funds schedule, cash-flow forecast, milestones, downside scenario, runway, assumptions, and evidence pack.
- Distinguish non-dilutive funding from repayable finance and equity dilution.
- For grants, map eligibility, allowable costs, reporting, procurement, and match-funding conditions.
- For investment, document traction honestly, ownership/cap table, governance, IP rights, risk, and realistic growth assumptions.
- Do not record unverified sales, municipal support, bookings, or impact as traction.

**Open learning item:** M5 Section 4 must be completed from course material. A repeated SCORM question is a blocker to investigate, not permission to guess or bypass completion.

### 2.5 Planning and budgeting → delivery control
When M5 Section 5 is studied, convert its validated concepts into:
- Work breakdown by product, milestone, owner, dependency, acceptance test, and due date.
- Cost categories: people, software/hosting, field operations, content/media, accessibility, security/privacy, support, marketing, and contingency.
- Monthly cash-flow and scenario forecasts; separate one-time setup from recurring operating costs.
- Planned vs actual spend and variance explanations.
- Change control for scope, cost, dates, and assumptions.
- A release gate that requires QA, accessibility, security, backup/rollback, and named approval.

No budget or financial projection should be presented as actual expenditure or revenue unless supported by records.

### 2.6 Digital transformation → integrated but bounded operations
When M5 Section 6 is studied, map only verified learning to architecture decisions. Candidate capability areas for evaluation:
- Shared identity and role model where justified, without collapsing product authorization boundaries.
- Auditable APIs and explicit data contracts between destination discovery, provider operations, commerce, feedback, and municipal reporting.
- Data quality, provenance, consent, retention, export, and deletion workflows.
- Human-reviewed AI assistance with traceable sources and confidence/uncertainty.
- Resilient mobile-first, low-bandwidth, multilingual, RTL experiences.
- Accessibility baseline: WCAG 2.2 AA target, keyboard and screen-reader support, captions/transcripts, text alternatives to drag/drop and maps, reduced motion, and user testing with people with disabilities.

These are requirements and evaluation candidates, not claims of implemented or certified functionality.

## 3. Product-specific application boundaries

| Product area | Candidate application | Boundary / proof required |
|---|---|---|
| SENSE Experience | Destination discovery, itineraries, provider profiles, feedback | Separate database and reviewer/publisher roles; no live booking or payment claim without end-to-end evidence |
| Urban-Sense | Civic reporting and municipal follow-up | Preserve separate data, roles, and institutional authorization |
| SENSE Commerce | Catalog, provider submissions, orders and fulfilment | Explicit human publication; verify order/payment lifecycle before claiming transactional readiness |
| SENSE Analytics | Aggregated visitor/provider/service insights | Defined event taxonomy, consent, data quality, retention and privacy review |
| SENSE AI agents | Research, planning, drafting, analysis and operational assistance | Source citations, uncertainty, human approval for consequential actions |

## 4. Competitor and market discipline

For each product, maintain separate global, regional, and local competitor scans. Record:
- Competitor and product category, market and customer segment.
- Standard capabilities users reasonably expect.
- Evidence-backed SENSE parity, differentiation, and gaps.
- Pricing/revenue model only when sourced.
- Accessibility, mobile, language, integrations, privacy, and operational maturity.
- Features deliberately deferred and why.

Do not claim SENSE is unique, first, superior, or market-leading without comparative evidence. Distinguish globally standardized capabilities from regionally/localized workflows and SENSE-specific hypotheses.

## 5. Implementation backlog generated from the learning

| ID | Work item | Priority | Completion evidence |
|---|---|---|---|
| LTI-01 | Create product governance/decision-rights register | High | Approved role matrix and decision log |
| LTI-02 | Define Al-Eizariya outcome and event measurement dictionary | High | Metric definitions, baseline plan, privacy review |
| LTI-03 | Create supplier due-diligence, contract and performance templates | High | Reviewed templates and sample completed record |
| LTI-04 | Build funding-readiness model and assumptions register | High | Scenario-based cash-flow, use-of-funds, evidence checklist |
| LTI-05 | Establish budget vs actual and change-control process | High | Monthly reporting template and approval workflow |
| LTI-06 | Map product data contracts and integration boundaries | High | Architecture decision records and tested contracts |
| LTI-07 | Run responsive/accessibility acceptance tests | High | Test evidence at 320, 360, 390, 768, 1024 and 1440px; assistive-technology checks |
| LTI-08 | Complete global/regional/local competitor matrices per product | Medium | Sourced comparison with explicit evidence gaps |
| LTI-09 | Convert remaining M5 Section 4–6 learning into reviewed requirements | High | Course-backed notes and mapped acceptance tests |

## 6. Operating cadence

- After each course section: capture concepts, answer rationale, practical example, uncertainty, and one or more backlog items.
- Before implementation: inspect existing code/docs/issues to avoid duplicate work.
- Implement on a feature branch; add tests and documentation; run existing CI.
- Report commit, changed paths, test results, and remaining risks.
- Do not merge, deploy, publish, alter production data, or create financial commitments without the required human authorization.

## 7. Next learning actions

1. Resume M5 Section 4 without repeating completed sections. Investigate the repeated venture-capital question and try the course's Practice path if available.
2. Complete Sections 5 and 6 only after their content and activities are understood; do not guess drag-and-drop interactions.
3. Update this register with verified concepts and implementation evidence after each section.
4. Keep LMS completion status separate from GitHub implementation status.
