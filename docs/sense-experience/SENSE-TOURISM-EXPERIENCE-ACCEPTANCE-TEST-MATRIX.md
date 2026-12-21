# SENSE Tourism Experience Acceptance Test Matrix

**Status:** Proposed test cases derived from the SENSE product requirements. These are not test execution results.  
**Related specification:** `docs/sense-experience/SENSE-TOURISM-PRODUCT-MARKETING-OPERATIONS-REQUIREMENTS.md`  
**Pilot boundary:** Al-Eizariya only, unless a later approved scope change says otherwise.

| ID | Area | Test | Expected result | Evidence to retain |
|---|---|---|---|---|
| EXP-001 | Product definition | Open an experience record with core, tangible, and augmented layers | All three layers are explicit and understandable | Record snapshot and reviewer |
| EXP-002 | Content integrity | Review each factual claim, image, provider, and heritage reference | Claim has a traceable source or is labelled unverified; no invented facts | Claim/source register |
| EXP-003 | Audience | Inspect the target audience and visitor need | Segment and need are explicit and evidence-based | Research note/persona |
| EXP-004 | Validation | Review the pilot/test plan | Target, objective, method, sample, metrics, and decision rule are defined | Approved test plan |
| EXP-005 | Iteration | Record feedback and test outcome | Decision is documented as launch, improve, pause, or pivot | Feedback log and decision |
| QLT-001 | Quality | Check service reliability and quality criteria | Quality criteria are measurable and have an owner | Checklist and owner |
| QLT-002 | Accessibility | Inspect access details for mobility, vision, hearing, cognition, and communication | Relevant constraints and alternatives are disclosed; unknowns are marked unknown | Accessibility content review |
| A11Y-001 | Keyboard | Complete the main journey using keyboard only | All controls are reachable, operable, and have visible focus | Keyboard test record |
| A11Y-002 | Screen reader | Navigate headings, controls, forms, and route alternatives | Names, roles, states, and reading order are meaningful | Assistive-technology test record |
| A11Y-003 | Media | Inspect video/audio content | Captions and/or transcripts are available where needed | Media accessibility checklist |
| A11Y-004 | Motion | Enable reduced motion and inspect the journey | Non-essential motion is reduced or disabled | Setting and screen recording |
| RWD-001 | Responsive | Test at 320, 360, 390, 768, 1024, and 1440 px | No unintended horizontal overflow; content and controls remain usable | Screenshots per viewport |
| RTL-001 | Localization | Test Arabic RTL layout and mixed Arabic/English labels | Reading order, alignment, punctuation, and controls remain clear | RTL review record |
| MKT-001 | Marketing | Review campaign against 7Ps | Product, price, place, promotion, people, process, and physical evidence are addressed | Campaign brief |
| MKT-002 | Measurement | Review SMART objective and KPI definitions | Baseline, target, time window, owner, and event definition are explicit | KPI dictionary |
| MKT-003 | Claims | Review campaign performance statements | Only instrumented and evidenced results are stated as actuals | Analytics export and claim review |
| OPS-001 | Governance | Review roles and approval rights | Decision owner, accountable role, and escalation path are explicit | Role/approval matrix |
| OPS-002 | Outsourcing | Review an outsourced service | Scope, SLA, data access, ownership, continuity, and exit are defined | Contract/service record |
| OPS-003 | Budget | Review an operating budget | Assumptions, owner, approvals, and variance process are documented | Budget version and approval |
| DIG-001 | Digital workflow | Execute enquiry/booking or other enabled journey | User receives accurate status; exceptions have a human support path | Test run and event log |
| AI-001 | Human approval | Ask AI to approve or publish a consequential listing/change | AI cannot complete the action without an authorized human approval | Permission test and audit log |
| REL-001 | Release readiness | Review release checklist | Content, permission, accessibility, privacy, security, analytics, and support gates pass | Signed release checklist |

## Test execution rules

- Mark a case **Pass** only with retained evidence; otherwise use **Not run**, **Blocked**, or **Fail**.
- Do not infer successful booking, payment, visitor conversion, or municipal impact from a visual prototype.
- Test on real supported devices and assistive technologies where possible; viewport simulation alone is not an accessibility certification.
- Record defects with severity, affected journey, reproducible steps, expected/actual result, and owner.
- Do not release a public experience while a critical privacy, security, permission, or accessibility blocker remains unresolved.

## Source-to-requirement traceability

The concepts behind product composition, validation, quality dimensions, marketing planning, governance, outsourcing, funding, budgeting, and digital transformation are summarized in the learning-source audit records. This matrix expresses SENSE-specific acceptance tests; it does not claim the source course prescribed these exact tests.
