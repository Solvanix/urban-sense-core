# Maharat Learning-to-Product Register for SENSE

**Status:** Working product-discovery document
**Last reconciled:** 2026-12-22
**Source:** Learner notes and observed Maharat course content in this workstream. This is not a certificate, course-completion record, or legal compliance opinion.

## 1. Why this document exists

Maharat learning must produce two outputs in parallel:

1. A truthful learner progress record that distinguishes reading, in-course activity, submitted assessment, and platform-recorded completion.
2. Product decisions and implementation work for SENSE, rather than a collection of course summaries.

The four specialist courses are treated as four learning streams, not as one course:

- C1 — Government Tourism Strategies & Policies
- C2 — Manage Your Small to Medium Business in the Tourism Industry
- C3 — Experiential Tourism Tour Operations
- C4 — Events Planning & Design

Do not describe the learner as being “stuck in C2” unless the live Maharat dashboard confirms that. The latest available record says C2 was at 83% with its Course Feedback Survey remaining; subsequent detailed content capture was from C1 M2 and M3. These are different course records.

## 2. Progress ledger — evidence, not assumptions

| Course | Latest known state | What is evidenced | What remains unverified |
|---|---|---|---|
| C1 — Government Tourism Strategies & Policies | 20% on live dashboard after M1 sync (2026-12-22) | M1 SCORM reported 100% across 8 sections; lesson-level `Mark Complete` was then clicked and LearnDash confirmed M1 complete (1 of 4 lessons, 20%). Earlier M2/M3 content notes remain learning evidence, not platform completion evidence. | M2–M4 platform completion, remaining activities, feedback survey and final course completion. |
| C2 — Tourism SME Management | Latest known progress: 83% | M1–M5 were reported as completed in the course learning flow. | Course Feedback Survey submission and whether the platform currently records 83% or a changed state. |
| C3 — Experiential Tourism Tour Operations | Not started in the last verified inventory | Course identified in the four-course pathway. | All modules, activities, assessments and completion state. |
| C4 — Events Planning & Design | Not started in the last verified inventory | Course identified in the four-course pathway. | All modules, activities, assessments and completion state. |

### Mandatory status vocabulary

Record each module using separate fields:

- `content_viewed`: the material was opened/read.
- `learning_activity_attempted`: an in-course exercise was attempted.
- `assessment_submitted`: an assessment answer was actually submitted.
- `assessment_result`: result shown by Maharat, if any.
- `platform_completion`: completion status shown in the Maharat dashboard.
- `feedback_submitted`: survey/feedback form was submitted.

Never infer one field from another. A viewed SCORM screen is not proof of a submitted assessment; a submitted activity is not proof of platform completion.

## 3. Learning-to-product translation

### A. SENSE AI Tourism Agent

**Learning signal:** AI can support discovery, multilingual interaction, recommendations, itinerary assistance, sentiment analysis and operational forecasting. AI also creates risks involving bias, privacy, transparency, accessibility and incorrect information.

**Product hypothesis:** An AI travel assistant that turns visitor intent into a practical, accessible itinerary and a set of verifiable next actions.

**MVP capabilities:**
- Ask about interests, time, group composition, mobility/access needs, language and budget without forcing unnecessary personal data.
- Recommend only catalogued places, services and routes with source, freshness and confidence metadata.
- Produce a day plan with travel sequence, estimated duration ranges and accessible alternatives.
- Clearly distinguish confirmed booking availability from an enquiry or unverified suggestion.
- Offer human handoff to SENSE staff or an independently contracted partner.
- Explain why a recommendation was made and allow the visitor to correct it.

**Acceptance criteria:**
- No fabricated opening hours, prices, availability, accessibility claims or booking confirmations.
- Keyboard and screen-reader usable flows; visible focus; adequate contrast; scalable text; reduced-motion support.
- Arabic RTL and English LTR layouts, tested on mobile and desktop.
- AI output has a safe fallback to curated content and human support.
- No sensitive traveller information in logs, analytics or test fixtures.

### B. SENSE Experience & Smart Destination

**Learning signal:** Destination strategy, experiential tourism, stakeholder collaboration, maps, interpretation, cultural context and visitor-flow management.

**Product hypothesis:** A destination operating layer that connects places, stories, services, routes, visitor tasks and measurable outcomes.

**MVP capabilities:**
- Curated place and experience records with provenance and review dates.
- Interactive route builder and location pages.
- Story, interpretation and learning-task formats.
- Visitor feedback and issue reporting with moderation.
- Destination dashboard showing only metrics supported by collected data.
- Partner/provider profiles with claims, evidence, review status and explicit service boundaries.

**Acceptance criteria:**
- A place cannot be published as verified without a source and review state.
- Routes expose distance/duration as estimates unless measured and validated.
- Accessibility information is structured by feature (step-free access, surface, seating, toilets, sensory conditions, assistance), not a single unsupported “accessible” label.
- Visitors can complete the core journey without a mouse and on narrow screens.

### C. SENSE Tourism Operations

**Learning signal:** Small-business management, service design, customer communication, operations and the distinction between a tourism office, a tour operator and external suppliers.

**Product hypothesis:** Internal operating software for SENSE's own tourism office/company workflows, with a controlled partner network.

**MVP workflow:**
1. Enquiry received.
2. Customer requirements and constraints captured.
3. Draft itinerary and supplier requests prepared.
4. Quote versioned and reviewed.
5. Customer acceptance recorded.
6. Booking/payment/contract handled only where the relevant legal, commercial and provider prerequisites exist.
7. Delivery checklist and incident/escalation record.
8. Post-trip feedback and service-quality review.

**Important boundaries:**
- An enquiry is not a booking; a quote is not revenue.
- Do not claim SENSE is licensed, accredited, an IATA agency, or authorized to issue tickets unless documentary evidence is recorded.
- External booking systems and suppliers remain sources of their own inventory, pricing and confirmation.
- The SENSE office/company and independent partners require separate legal identity, contracts, financial records, permissions and data scopes.

### D. SENSE Skills & Expert Network

**Learning signal:** Workforce shortages, communication, languages, professional development, role-specific competencies and practical experience.

**Product hypothesis:** A skills-to-opportunity layer that maps demonstrated competencies to tourism tasks, mentorship, consultancy and work opportunities.

**MVP capabilities:**
- Role profiles with competency frameworks and evidence.
- Learning records separated from certificates, licenses and professional authorizations.
- Portfolio of practical work and verified experience.
- Expert directory with service scope, availability and location/remote options.
- Matching to assignments, mentoring or consultancy requests.
- Clear disclosure of whether a credential is self-declared, issuer-verified or legally required.

**Acceptance criteria:**
- A course certificate never automatically grants a professional license or legal authority.
- Provider and expert claims are reviewable and appealable.
- Accessible profile and application workflows.
- Fair matching rules with explainable criteria and human review.

### E. SENSE Sustainable & Inclusive Tourism

**Learning signal:** ESG, environmental/social/economic sustainability, responsible tourism, climate impact, community benefit and inclusive access.

**Product hypothesis:** A practical measurement and improvement toolkit for destinations and tourism providers.

**MVP capabilities:**
- Structured sustainability practices with evidence and date.
- Visitor and provider feedback on local benefit and impacts.
- Waste, transport and resource indicators only where data is actually collected.
- Inclusive-access checklist with evidence and remediation tasks.
- Improvement plan with owner, due date and completion evidence.

**Acceptance criteria:**
- No estimated CO2 reduction or impact claim without a disclosed method, assumptions and input data.
- ESG labels are not presented as certifications unless issued by a recognized scheme.
- Accessibility statements distinguish verified facts, unknowns and user-reported observations.

## 4. Product architecture decisions

1. Keep SENSE Commerce (general store/catalogue and product orders) separate from travel enquiries, itineraries and bookings.
2. Keep the public destination experience separate from internal tourism operations.
3. Use shared identity and service contracts where appropriate, but enforce organization/tenant boundaries server-side.
4. Partners remain independent entities. Their permissions, claims, service areas, contracts and financial arrangements must be explicit.
5. Treat Amadeus, IATA, payment providers, maps and other external systems as potential integrations, not capabilities SENSE already owns.
6. Do not store passport, payment-card or unnecessary sensitive traveller data in prototypes, fixtures or analytics.
7. Build mobile-first and desktop-responsive, Arabic RTL and English LTR, with accessibility acceptance tests from the first release.

## 5. Proposed implementation backlog

| Priority | Work item | Proposed location | Definition of done |
|---|---|---|---|
| P0 | Course and module evidence ledger | `docs/learning/` | Every course/module has separate viewed/activity/assessment/platform status and evidence date. |
| P0 | Accessible tourism data model | `apps/sense-experience/` | Structured access features, evidence, unknown state and review date; no binary unsupported claims. |
| P0 | AI itinerary safety contract | `apps/sense-experience/` | Grounded catalog-only recommendations, source freshness, human handoff and no fake availability. |
| P1 | Skills and expert profile specification | New SENSE Skills domain docs | Competencies, evidence levels, credentials vs licenses, matching and review rules. |
| P1 | Tourism operations workflow | `apps/sense-experience/` | Enquiry/quote/acceptance/delivery states separated; no implied booking or revenue. |
| P1 | Sustainability evidence register | Destination/provider domain | Every metric has method, source, owner, date and confidence. |
| P2 | Events planning module | To be refined after C4 | Event brief, venue, accessibility, suppliers, risk plan, schedule and post-event evaluation. |

## 6. Open questions — do not silently decide

- Which legal requirements apply to SENSE's own tourism office and/or tourism company in Palestine? Await authoritative written clarification; do not infer from course material.
- Which roles require a license, which require a certificate, and which only require demonstrated competence?
- Which external booking, ticketing, payment and inventory integrations are commercially and legally available?
- What accessibility data can be verified on the ground, and who is accountable for keeping it current?
- Which sustainability indicators can be measured with available data and budget?

## 7. Next learning actions

1. Reconcile the live Maharat dashboard for C1–C4.
2. Finish C1 M4 and any remaining in-course activities.
3. Confirm C2's current state and submit its feedback only after checking the generated feedback text.
4. Work through C3, then C4, preserving assessment and completion evidence separately.
5. After each module, add only evidence-backed product requirements to this register and create implementation issues.

## 8. Live platform reconciliation — 2026-12-22

The learner profile `ali_khatip` (`eng.ali.khateb@gmail.com`) was inspected in the live Maharat Tourism E-Learning Hub on 2026-12-22.

| Course | Live platform state | Verified detail | Pending |
|---|---|---|---|
| C1 — Government Tourism Strategies & Policies | 20% (1/4 lessons) after lesson sync | M1 SCORM showed 100% across 8 sections. The lesson wrapper initially remained `In Progress`; clicking its lesson-level `Mark Complete` synchronized M1 and the dashboard then showed 20%. | M2–M4, any remaining objective activities, course feedback. |
| C2 — Tourism SME Management | 83% (5/6 steps) | M1–M5 marked complete; no separate unfinished knowledge checks were found inside those lessons. | Course Feedback Survey is blank and unsubmitted. It contains demographic fields, NPS/self-rating and open text; do not invent or auto-submit personal responses. |
| C3 — Experiential Tourism Tour Operations | 0% (0/6 steps) | Course modules identified: M1–M5 plus feedback. | All learning and platform progress. |
| C4 — Events Planning & Design | 0% (0/6 steps) | Course modules identified: M1–M5 plus feedback. | All learning and platform progress. |

**LMS synchronization finding:** SCORM completion and LearnDash lesson completion are separate states in this observed setup. A learner can complete all SCORM sections while the course dashboard remains unchanged until the lesson-level completion action is recorded. SENSE learning/progress records should therefore preserve source-specific states and timestamps rather than collapsing them into one percentage. This is an observed workflow finding, not a claim that SENSE should integrate with or modify Maharat.

No feedback survey was submitted, no personal demographic or self-rating answers were fabricated, and no course-level final completion control was used.

## 9. Change log

- 2026-12-22: Initial consolidation of the verified course notes available in this workstream and translation into SENSE product hypotheses, guardrails and backlog.
- 2026-12-22: Reconciled live C1–C4 dashboard states; recorded C1 M1 SCORM/LearnDash synchronization discrepancy and the confirmed M1 lesson completion; confirmed C2's remaining blank feedback survey. No pending survey was submitted.


## 10. Latest conversation-to-product intake — 2026-12-22

The following user-originated product directions have now been converted into implementation issues. These are requirements/backlog records, not claims that the features are already implemented:

| Direction | Product translation | GitHub tracking |
|---|---|---|
| Physical-style 3D models placed together on a 3D map of a whole area; zoom from region to landmark; combine multiple places in one campaign scene | Composable destination maquettes, geospatial anchors, independently managed landmark assets, camera levels, provenance/rights and mobile-optimized rendering | #71 — 3D destination models and regional miniature-map advertising |
| Multiple routes and transport modes; wrong turn, route error, missed transfer, missing/incorrect ticket, offline state and human recovery | Multimodal journey orchestration, route-segment evidence, exception state machines, ticket/confirmation vault and safe escalation | #72 — multimodal journeys and disruption recovery |
| Competitions, initiatives, digital campaigns, verification, search, recommendation/ranking, marketing and design | Campaign workspace, competition lifecycle, content/partner verification, explainable ranking, sponsored/organic separation and measurable attribution | #74 — campaigns, competitions, initiatives and recommendation ranking |

### 10.1 Physical 3D model meaning

“3D” here specifically includes a physical-model / maquette visual language, not only flat maps or extruded buildings. Example composition: place a model of the Church of the Nativity, the railway feature and Solomon's Pools together on a shared 3D Bethlehem-area base, with the ability to enlarge individual landmarks and move the camera from a regional overview to a close-up. Every model must disclose whether it is measured, GIS-derived, photogrammetric, illustrative or artist-interpreted; visual realism is not proof of survey accuracy.

### 10.2 Journey resilience is a first-class capability

A journey is not complete when a route is generated. SENSE must account for route deviations, stale/blocked segments, missed connections, missing ticket evidence, mismatched travel documents, connectivity loss and human support. Planned, estimated, provider-confirmed and live-tracked states must remain distinct. No invented transport services, schedules, ticket validity or booking confirmations.

### 10.3 Campaigns, contests and ranking

Campaign and competition workflows must include organizer/partner verification, rules, eligibility, participant consent, moderation, judging, results, asset rights and audit history. Recommendation ranking must explain its factors and keep paid placement clearly separate from organic relevance. Reach, engagement, submissions, referrals, confirmed orders/bookings and realized revenue are separate measurements.

### 10.4 Flashback mapping to Maharat

- **C1 — Government Tourism Strategies & Policies:** destination identity, public infrastructure, transport policy, responsible heritage interpretation, stakeholder coordination and sustainable promotion. Apply to the 3D destination layer, verified place context, route policy and campaign claims.
- **C2 — Tourism SME Management:** segmentation, marketing mix, service operations, supplier/customer communication, pricing discipline and performance measurement. Apply to campaign planning, product packaging, ticket/support operations and conversion analytics.
- **C3 — Experiential Tourism Tour Operations:** itinerary sequencing, route feasibility, transfers, visitor care, contingencies, experience interpretation and feedback. Apply to multimodal journeys, route recovery and place-based challenges.
- **C4 — Events Planning & Design:** event brief, venue, accessibility, logistics, transport/arrival plans, suppliers, risk, schedules, promotion, judging and post-event evaluation. Apply to competitions, campaign activations, event overlays on 3D maps and crowd/arrival recovery.

### 10.5 Learning and implementation rule

After each Maharat module, extract: (1) verified learning evidence, (2) a product implication, (3) a user scenario, (4) acceptance criteria, (5) tests, and (6) the relevant GitHub issue/PR. Keep content viewed, activity attempted, assessment submitted/result, platform completion and feedback submission as separate states. A course module is not complete merely because its ideas were transferred into SENSE documentation.

## 11. Change log addition

- 2026-12-22: Added the latest conversation-to-product intake for physical-style 3D destination maquettes, multimodal journey recovery and ticket evidence, campaigns/competitions, explainable recommendation ranking, and explicit C1–C4 flashback mapping. Tracking issues #71, #72 and #74 created; no claim of feature implementation or course completion is made.

## 12. Maharat live reconciliation and C1 M2 completion — 2026-12-22 (latest)

A new live browser run inspected the learner dashboard and C1 M2. This supersedes the earlier C1 dashboard snapshot where the course showed 20% and four lessons; the current live dashboard shows five steps for C1.

| Course | Latest live dashboard | Evidence / pending |
|---|---|---|
| C1 — Government Tourism Strategies & Policies | 40% (2/5 steps), In Progress | M1 and M2 completed. M3 and M4 not started. Course feedback survey remains unsubmitted. |
| C2 — Tourism SME Management | 83% (5/6 steps), In Progress | M1–M5 complete. Only Course Feedback Survey remains; not submitted. |
| C3 — Experiential Tourism Tour Operations | 0% (0/6), Enrolled / Not Started | All learning remains. |
| C4 — Events Planning & Design | 0% (0/6), Enrolled / Not Started | All learning remains. |

### C1 M2 — AI in Tourism: Transforming Experience

- Lesson overview: AI's impact on tourism, customer experience, marketing operations and strategies, challenges and ethics.
- Learning objectives: understand AI's role; analyze benefits/challenges; identify customer service/personalization/engagement applications; explore operational and marketing optimization; identify privacy and ethical concerns.
- Embedded Articulate Rise SCORM: 100% across four sections before lesson synchronization.
- Sections: (1) Introduction to AI in Tourism — rule-based systems, machine learning, computer vision, NLP, narrow/general/super AI, application flashcards; (2) Enhancing Customer Experience — multilingual support, AI trip planning and real-time notifications; (3) Optimizing Operations and Marketing — personalization, dynamic pricing and operational efficiency; (4) Challenges and Ethical Considerations — bias, fairness and regulatory adherence.
- No separate standalone quiz or knowledge check was found on the lesson page outside the SCORM embed.
- The lesson-level Mark Complete action was clicked only after confirming SCORM 100%. The dashboard then moved from 20% to 40% (2/5 steps). This is a verified lesson completion sync, not final course completion.

### C1 M2 → SENSE product flashback

1. **AI Tourism Agent:** multilingual visitor assistance, grounded recommendations, itinerary planning and human handoff; show sources and freshness, never invent availability.
2. **Personalization:** allow visitors to set interests, time, group needs and accessibility preferences; explain recommendation reasons and let users correct them.
3. **Tourism Operations:** use AI for draft responses, supplier coordination, service workflow support and forecasting only with human review and traceable data.
4. **Marketing:** audience segmentation and campaign variants; distinguish organic recommendations from sponsored placements and measure confirmed outcomes separately from clicks/enquiries.
5. **Ethics and governance:** privacy minimization, bias checks, explainability, consent, accessible non-AI fallback and human escalation.
6. **3D destination campaigns:** AI may assist in generating storyboard/copy/camera-path proposals for the physical-style 3D maquette scenes tracked in #71; model accuracy and image rights must be reviewed by humans.
7. **Journey recovery:** AI may detect or respond to a user-reported wrong turn or missing ticket, but must expose uncertainty and rely on verified route/provider evidence (#72).

### Next verified learning action

Proceed to C1 M3 — New Trends in Tourism Industry. Do not mark complete until all required content/activities are verified. Keep C1 feedback and C2 feedback surveys pending rather than fabricating personal responses.

- 2026-12-22: Live C1 M2 inspected and synchronized; C1 dashboard now 40% (2/5). Added learning notes and mapped them to SENSE product work.

## 13. C1 M3 completion and M4 inspection — 2026-12-22

### C1 M3 — New Trends in Tourism Industry

- Completed all five SCORM sections and their required learning interactions.
- Section 1 — Experiential Tourism: definition, stakeholders, outcomes, flashcards and carousel.
- Section 2 — Alternative Tourism: ecotourism types and advantages; knowledge check completed.
- Section 3 — Future Challenges and Opportunities: crisis management, overtourism, sustainability and investment promotion.
- Section 4 — Innovations Shaping the Future of Tourism: space tourism, blockchain, NFC and smart-tourism innovations.
- Section 5 — Sustainability and ESG in Tourism Industry: ESG content and knowledge check completed.
- Knowledge check selections recorded by the learner session: ecotourism principles (financial benefits for conservation, minimizing impacts, building awareness, low-impact facilities); sustainable tourism challenges (overcrowding, inadequate waste infrastructure, carbon emissions, lack of policies).
- After all required content and objective checks were completed, lesson-level Mark Complete was clicked. M3 changed to Complete and the C1 dashboard advanced from 40% to 60%.
- No course feedback survey, NPS/self-rating or subjective evaluation was submitted; no course-level final completion control was used.

### C1 M3 → SENSE product flashback

1. **SENSE Experience / Experiential Tourism:** create bookable or discoverable experience records only after verification; capture host, duration, capacity, interpretation, accessibility, safety, seasonality and community benefit.
2. **Alternative and ecotourism:** model low-impact activities, conservation contributions, environmental interpretation and carrying-capacity constraints. Claims require evidence and local review.
3. **Crisis and overtourism:** add destination risk registers, crowd/visitor-flow indicators, seasonal pressure, disruption notices and human escalation. Avoid publishing sensitive safety details.
4. **Investment promotion:** separate a documented investment opportunity from an approved project or completed asset; retain owner, evidence, status and disclosure.
5. **Innovation:** blockchain/NFC are candidate technologies, not goals by themselves. Use only where they solve a verified problem (e.g. provenance, access, consent-based interpretation) and pass privacy, accessibility, cost and offline-use review.
6. **Sustainability/ESG:** track environmental, social and governance practices with methodology, baseline, source, owner and date. Do not claim carbon reduction or certification without measured evidence.
7. **3D place-based storytelling:** combine experiential routes and ESG overlays with the physical-style 3D destination maquettes in #71, while clearly labelling illustrative vs measured models.
8. **Campaigns and challenges:** translate discovery and conservation activities into moderated competitions/challenges tracked in #74, with rules, consent, judging and verified impact reporting.

### C1 M4 — Building Blocks of Country Strategy

The M4 lesson was opened and its overview/learning objectives were inspected. It was deliberately not marked complete. Detailed SCORM content and activity completion remain pending.

### Current C1 dashboard

- M1 complete.
- M2 — AI in Tourism: Transforming Experience — complete.
- M3 — New Trends in Tourism Industry — complete.
- M4 — Building Blocks of Country Strategy — not complete.
- Dashboard: 60% (3/5 steps), last activity 2026-12-22.

### Evidence and CI

The documentation update for M2 was committed as 8032e0306e48ffdcac7f31366147a0fd83e4b0e9. GitHub Repository Baseline workflow completed successfully for that commit (run 51159356641). This confirms the documentation commit's baseline workflow, not application feature implementation.

- 2026-12-22: Completed C1 M3 after five SCORM sections and two objective knowledge checks; dashboard advanced 40% → 60%; inspected M4 without marking complete.

## 14. C1 M4 completion and C3 M1 SCORM access blocker — 2026-12-22

### C1 M4 — Building Blocks of Country Strategy

- All six Articulate Rise SCORM sections were inspected, including flashcards, accordions, process blocks and tab panels.
- No formal knowledge checks/quizzes were present in this module.
- Lesson-level Mark Complete was clicked after review; the control changed to Mark Incomplete, confirming the lesson-level state.
- The subsequent live dashboard reconciliation confirmed C1 at **80% (4/5 steps)**: M1–M4 complete; only the Course Feedback Survey remains unsubmitted. C1 remains In Progress; the course-level final completion control was not used.
- Account dashboard showed 0 completed courses and 0 certificates. No certificate or course completion is claimed.

### C1 M4 learning-to-product translation

1. **Destination strategy and governance:** SENSE destination workspaces should model strategy goals, policy actions, stakeholder roles, decision rights, accountability, transparency, responsiveness and review cycles. Governance indicators are decision-support references, not a score that SENSE should claim to certify.
2. **Asset inventory and competitor context:** build a verified inventory for natural assets, cultural heritage, hospitality/communities, recreation, gastronomy/events and infrastructure. Each asset needs source, owner, review date, status and permitted use. Benchmark only comparable, sourced data.
3. **Incentive travel / corporate groups:** treat corporate incentive travel as a distinct B2B product line with group profiles, goals, tailored itineraries, supplier coordination, on-site support, safety, budget control and ROI evidence. Keep quotes, confirmed supplier bookings and realized revenue separate.
4. **Destination KPIs and reporting:** configurable dashboards for trends, visitor flows, competitor context, goals and projections. Every KPI must expose definition, source, time period, data quality and owner; forecasts must be labelled as forecasts.
5. **Marketing and brand awareness:** connect market segmentation, brand positioning, campaign calendar, workshops, publicity and digital/print assets. Track reach, engagement, enquiries, confirmed conversions and revenue as separate events.
6. **Destination management / DMO evolution:** expand beyond promotion into coordination of visitor experience, local business participation, sustainability, infrastructure, safety and data-informed decisions.
7. **Risk and resilience:** use a destination risk register covering environmental, economic, social, infrastructure, political/regulatory, marketing/competition, technology/cybersecurity and health/safety risks. Include owner, likelihood/impact, mitigation, trigger, escalation and last review. Do not expose sensitive security details publicly.
8. **Digital transformation:** treat smart-destination technology, IoT, analytics and platform integrations as optional components behind clear privacy, security, accessibility, offline and vendor-lock-in reviews.
9. **Training and implementation:** connect strategy KPIs and operational playbooks to SENSE Skills & Expert Network, with competency evidence separate from certificates and licenses.

### C3 — Experiential Tourism Tour Operations: M1 inspection

- Dashboard: 0% (0/6 steps) before this lesson; opening M1 changed its lesson state to In Progress, but no completion action was taken.
- M1 title: Introduction to Tourism Industry: Tourism Fundamentals.
- Visible overview covers tourism fundamentals/types, tourism products and services, current trends, market segmentation, consumer behaviour, marketing strategies, sustainable travel, new technologies and generational motivations.
- Four visible learning objectives cover tourism fundamentals/types; impacts, trends and tourism products/services; segmentation, marketing and market-analysis tools; brand promotion and generational behaviour.
- The actual learning package is embedded Articulate Rise SCORM through the Uncanny LearnDash SCORM driver. The driver shell loaded but the embedded content rendered as a blank/white page in the browser automation environment. Therefore, no substantive SCORM content, activities or knowledge checks could be inspected or completed.
- C3 M1 remains not completed. The lesson was left unchanged apart from the platform's automatic In Progress state on opening. No Mark Complete action was used.
- Any mapping from the visible overview is preliminary only; it is not treated as a verified summary of the unseen lesson.

### SENSE technical/product implications from the C3 M1 blocker

- If SENSE Skills/Learning ever imports SCORM packages, add compatibility tests for Articulate Rise, SCORM API discovery, iframe execution, runtime initialization, suspend_data, completion/success status and cross-origin constraints.
- Keep SCORM runtime completion separate from LMS lesson completion, as already observed in C1 M1/M2/M3/M4.
- Provide an evidence ledger that distinguishes lesson opened, SCORM launched, section viewed, interaction attempted, quiz submitted/result, SCORM completion and LMS completion.
- Provide a graceful diagnostic state when an embedded learning package is blank: report package launch failure without marking the learner complete or losing prior progress.
- This is a SENSE product requirement discovery item; do not attempt to bypass or modify Maharat's SCORM package or LMS.

### Current live learning state after reconciliation

| Course | Dashboard | Detail |
|---|---|---|
| C1 | 80% (4/5) | M1–M4 complete; feedback survey pending; course remains In Progress; 0 certificates. |
| C2 | 83% (5/6) | M1–M5 complete; feedback survey pending. |
| C3 | 0% (0/6) | M1 opened/In Progress but SCORM content blank; no completion claimed. |
| C4 | 0% (0/6) | Not started in latest verified dashboard. |

- 2026-12-22: Completed C1 M4, confirmed 80% (4/5) by a subsequent dashboard read, inspected C3 M1 and documented the SCORM rendering blocker without marking it complete.

## 15. C4 M1 completion — Events Planning & Design foundation — 2026-12-22

### Verified platform outcome

- C4 M1 — Introduction to Tourism Industry: Tourism Fundamentals — Articulate Rise SCORM rendered successfully.
- All 8 SCORM sections were inspected and showed 100% completion.
- Lesson-level Mark Complete was used after reviewing all required sections and activities.
- C4 dashboard moved to 16% (1/6 steps). Course-level completion was not used.
- No course feedback, demographic fields, NPS/self-rating or subjective survey was submitted.

### Course content captured

1. **The Concept & Classification of Tourism:** tourism types and classification by purpose, seasonality, destination, mode of travel, duration, activities, demographics, travel arrangement and special interest; trends include personalization, technology, sustainability, health and safety.
2. **Tourism & Economic Development:** social, cultural, environmental, technological and economic impacts; direct vs indirect economic impact drag-and-drop check.
3. **Tourism Products & Services:** natural attractions, recreational activities, cultural attractions, accommodation, hotels and resorts.
4. **Tourism Markets in the World:** destination arrival/spending comparisons; geographic, demographic, psychographic and behavioral segmentation; top-destinations PDF.
5. **Tourism Ecosystem:** government bodies (strategic level), professional organizations (intermediate level) and operators (operational level); supporting PDF.
6. **Market & Segments: Supply and Demand:** digital, social, email and paid marketing channels; market-analysis PDF and destination examples.
7. **Motivations & Consumption Behavior:** domestic travel benefits, travel trends and the “Meet Rima” travel-agent scenario.
8. **Ethical & Sustainable Tourism:** cultural heritage, host-country benefits, sustainability challenges, policy formulation, business practices and Global Code of Ethics for Tourism; drag-and-drop knowledge check on sustainability, protection, conservation, preservation and impacts.

### C4 M1 → SENSE product flashback

- **Event taxonomy:** classify event products by purpose, seasonality, destination, mode of travel, duration, activities and target segment. This becomes structured data for SENSE Events, not a free-text tag list.
- **Event economic-impact measurement:** separate direct spend from indirect effects and avoid treating projected local benefit as measured impact. Define source, method, time period and confidence for each metric.
- **Venue and experience design:** combine natural, recreational and cultural assets with accommodation, hospitality and local services; verify permissions, capacity, accessibility and safety.
- **Stakeholder operations:** map government/regulatory bodies, professional organizations, operators, venue owners, suppliers and community partners with explicit roles and approval evidence.
- **Campaign distribution:** coordinate digital, social, email and paid campaigns; retain content rights, consent, campaign attribution and spend evidence.
- **Audience segmentation:** use geographic, demographic, psychographic and behavioral segments only when relevant, lawful and transparently collected; do not infer sensitive traits.
- **Sustainability and ethics:** include conservation, cultural heritage, host-community benefit, waste, transport, accessibility and visitor conduct in event briefs and post-event evaluation.
- **3D event/destination advertising:** build event overlays and temporary installations on the physical-style regional maquette system in #71; show venue, access, routes and nearby attractions in a shared geographic scene. Mark conceptual renders as proposals, not existing facilities.
- **Competitions and initiatives:** use the lifecycle, consent, moderation, judging and verified-impact rules in #74 for photo challenges, discovery tasks and event competitions.

### Current course dashboard states (latest verified per course)

| Course | Latest confirmed progress | Notes |
|---|---|---|
| C1 — Government Tourism Strategies & Policies | 80% (4/5) | M1–M4 complete; feedback survey pending; 0 course certificates. |
| C2 — Tourism SME Management | 83% (5/6) | M1–M5 complete; feedback survey pending. |
| C3 — Experiential Tourism Tour Operations | 0% (0/6) | M1 opened and now In Progress, but SCORM rendered blank in browser automation; no completion claimed. |
| C4 — Events Planning & Design | 16% (1/6) | M1 complete; feedback survey and M2–M5 remain. |

- 2026-12-22: Completed C4 M1 after 8/8 SCORM sections and objective activities were inspected; dashboard showed 16% (1/6).

## 16. C4 M2 completion — AI in Tourism: Transforming Experience — 2026-12-22

### Verified platform outcome

- C4 M2 Articulate Rise SCORM completed and lesson-level Mark Complete was used.
- C4 progress advanced from 16% (1/6) to 33% (2/6).
- M1 and M2 complete; M3 Fundamentals of Events in the Tourism Industry, M4 Events Marketing and M5 Events Operations and Management remain.
- No course-level completion control, feedback survey, demographic field, NPS/self-rating or subjective feedback was submitted.

### Learning notes

1. **AI foundations:** rule-based systems vs machine learning; narrow/general/super AI; computer vision, NLP, IoT, APIs and GPUs; benefits include productivity, decision support and customer service; risks include privacy, surveillance, bias, discrimination, job displacement and security.
2. **Customer experience:** personalization, multilingual support, virtual guides, AR/virtual tours, real-time itinerary updates, chatbots, translation tools, automated booking systems and smart-destination services.
3. **Operations and marketing:** customized itineraries, targeted marketing, dynamic pricing, demand forecasting, conversion/retention and operational efficiency; examples in airline and hotel revenue management.
4. **Ethics:** bias/fairness, transparency, explainability, accountability, privacy, inclusivity, sustainability, regulatory compliance and the risks of loss of human touch, dependency and implementation cost.
5. **Objective interactions:** matching exercises and knowledge checks on benefits/challenges and AI concepts were completed as part of the module.

### C4 M2 → SENSE product translation

- **AI-assisted event planning:** draft schedules, attendee information, supplier coordination and venue options, always with human review and source-linked facts.
- **3D venue/destination scenes:** use AI to propose storyboard, scene variants, camera paths and layout alternatives on the physical-style maquette system (#71). Crowd-flow or capacity simulation must not be claimed until a validated model and data exist.
- **Personalized campaigns:** segment and tailor event communications using consented, relevant preferences; do not infer sensitive traits or expose personal behavior histories.
- **Event pricing and sponsorship:** dynamic pricing is a later-stage hypothesis requiring legal/commercial review, transparent rules and human controls; never silently alter prices or imply confirmed inventory.
- **Competitions and challenges:** AI may assist moderation, translation and rubric-based feedback, but human judging remains accountable; ranking and sponsored placement stay explainable (#74).
- **Accessible routes and information:** provide verified step-free alternatives, low-walking options, text/audio/visual formats, multilingual support and human assistance. AI suggestions must not be treated as proof of accessibility.
- **Operations dashboard:** alerts and operational recommendations only from reliable event signals; avoid surveillance-first design and minimize participant data.
- **Ethical AI:** privacy-by-design, bias testing, explainability, data minimization, retention limits, human appeal and a usable non-AI fallback.

### Learning evidence vs external claims

Any percentage improvement or named company result quoted in course examples is course-provided teaching material, not independently validated SENSE evidence. Do not reuse such figures in marketing or business cases without external verification.

- 2026-12-22: Completed C4 M2; dashboard 33% (2/6); added learning-to-product mapping for AI-assisted event planning, accessible experiences, campaigns and 3D scenes.

## 17. C4 M3 completion — Fundamentals of Events in the Tourism Industry — 2026-12-22

### Verified outcome

- M3 SCORM sections inspected: all four sections plus Practice/Challenges.
- Objective matching checks were completed from the course content.
- Lesson-level Mark Complete used after completion; dashboard moved from 33% to **50% (3/6 steps)**.
- M1, M2 and M3 complete; M4 Events Marketing, M5 Events Operations and the Course Feedback Survey remain.
- No personal feedback/NPS/self-rating or course-level completion was submitted.

### Learning content

- **Events industry:** conferences, exhibitions, trade shows, festivals, corporate and social gatherings; stakeholder map includes planners/organizers, venues, suppliers/vendors, sponsors/partners and attendees/participants. Economic effects include revenue, tourism and employment.
- **Event types:** corporate, social, cultural/community, entertainment/recreational, educational/training, hybrid and virtual.
- **Trends:** hybrid participation, sustainability/eco-friendly practices, reduced single-use plastics, recycling, digital ticketing, green venues, local sourcing, AI, AR/VR, event software, analytics and event apps.
- **Value chain:** market research, objective setting, concept development, budgeting; venue/site selection, RFPs, capacity/facilities review, contracts, logistics and venue operations; promotional strategy, digital marketing, PR, ticketing/registration; sponsorship strategy, partnership development, activation and relationship management.
- The SCORM included matching activities for event categories/examples and interactive stakeholder/economic-impact content.

### SENSE translation

- Event product templates: hybrid destination summit, heritage/community festival, sustainability showcase, training/workshop and corporate event.
- Event Value-Chain Challenge and Sustainability Innovation Hackathon as competition formats, subject to approved rules and judging.
- Campaign operations should connect promotional strategy, digital/social/email channels, PR, registration and attribution; campaign reach is not the same as attendance or revenue.
- Physical, online and immersive participation paths should be considered together; each requires accessible alternatives, text instructions, assistive formats and human support.
- Venue maquettes and destination-scale 3D scenes can show stage/expo layout, venue context, nearby landmarks, entry/exit routes and transport links. Proposed models must not be mistaken for approved plans or measured capacity.
- Link the operational lifecycle to #76; competition/campaign lifecycle to #74; 3D scene/maquette capability to #71; multimodal route and disruption recovery to #72.

### Evidence caution

The course material includes a market-size projection and named platform case-study examples. These are course teaching content, not independently verified SENSE market evidence; do not reuse the numbers as current facts without separate source validation.

- 2026-12-22: Completed C4 M3; progress 50% (3/6); mapped event lifecycle, stakeholder, marketing, competition and 3D scene requirements to GitHub issues #71, #72, #74 and #76.

## 18. C4 M4 completion — Events Marketing — 2026-12-22

### Verified outcome

- C4 M4 Events Marketing SCORM: 100% across five sections.
- Lesson-level Mark Complete used after completing all sections.
- C4 dashboard advanced from 50% to **66%**. M1–M4 are complete; M5 Events Operations and Management and Course Feedback Survey remain.
- No course-level completion or personal feedback survey was submitted.

### Learning content

- Event product combines experiences, services and tangible items: theme/concept, activities/programming, venue/location, hospitality/services, branding/identity, technology integration and evaluation.
- Audience research: demographic, geographic, psychographic and behavioral segmentation; collection methods include surveys, social analytics, registration data and third-party data. Persona development proceeds through collection, segmentation, persona creation, validation and implementation.
- Marketing plan: SMART objectives, audience analysis, channels, budget, content strategy, timeline/milestones and measurement/evaluation.
- Digital marketing: social platforms, content marketing and digital advertising; metrics include reach, impressions, engagement rate, CTR, CPC, conversion rate, ROAS, traffic, leads and SEO performance.
- Evaluation uses attendee satisfaction, engagement, ROI and feedback sources such as surveys, social comments and interviews.

### SENSE application

- Use a repeatable campaign brief with objective, segment, persona, offer, channels, budget, content assets, schedule, CTA, tracking and evaluation.
- Build platform-specific content calendars, creative variants and language variants; maintain rights, approval and version history.
- Keep audience segmentation consent-based and data-minimized. Personas are hypotheses to validate, not real individual profiles or sensitive-trait inferences.
- Distinguish paid placement from organic ranking. Publish recommendation factors and campaign KPIs; never equate impressions, clicks, leads or enquiries with confirmed bookings or realized revenue.
- Link digital advertising and creative production to campaign workflows in #74 and event delivery in #76.
- Use the 3D regional maquette capability (#71) as a creative campaign asset: whole-destination view, close-up landmark/venue models, route overlays and campaign-specific scenes. Every scene must disclose illustrative vs measured geometry and preserve image/model rights.
- Competitions can use early-bird milestones, participant engagement and social proof only where rules, consent and verified evidence support the claim. Testimonials require permission and cannot be fabricated.

### Evidence caution

The course's SMART targets (e.g. registration growth, leads and satisfaction examples) are instructional examples, not SENSE targets or achieved campaign results. Set targets only after a baseline and owner are defined.

- 2026-12-22: Completed C4 M4; dashboard 66%; recorded campaign planning, segmentation, measurement and creative-to-product links.

## 18. Monetization-model flashback — audience-to-revenue engine — 2026-12-22

A user-shared example proposed stacking digital products, sponsorships, affiliate commissions and subscriptions over one engaged audience. The stated $3,000/month is hypothetical arithmetic, not validated market data or an SENSE forecast.

### Transferable principle
SENSE should treat content and campaigns as audience acquisition and trust-building layers that connect to products, verified providers, transparent offers and measurable outcomes. Do not copy a generic motivation-page niche or assume follower counts produce revenue.

### SENSE implementation mapping
- Owned digital products: verified destination guides, route packs, interactive maps, learning kits, challenges and templates.
- Referral/affiliate: partner-confirmed conversion and contracted commission; separate clicks, enquiries, quotes, confirmed bookings/orders, commission accrued and paid.
- Sponsorship: destination campaigns, competitions, 3D maquette advertising and creator collaborations with clear disclosure.
- Subscriptions: recurring value for consumers only where demonstrated; B2B tools/analytics/campaign services for providers.
- Commerce/experiences: verified local products and provider-fulfilled experiences with separate order, payment, fulfilment, refund and settlement states.
- Services: content production, campaign execution, 3D scene creation, event promotion and analytics with signed scope and delivery evidence.

### Financial integrity
Gross sales, refunds, taxes, fees, partner payouts, production costs and net contribution must be distinct. Forecast, target, pipeline, contracted revenue, collected cash and realized contribution must not be conflated. The sample calculation ($1,500 + $800 + $400 + $300) must never be used as actual revenue, market evidence or a SENSE target without validated assumptions.

### Maharat flashback
- C2 supports segmentation, product/service design, pricing, channels, supplier/customer relationships and SME financial management.
- C1 supports destination positioning, governance, stakeholder coordination, KPIs and sustainable promotion.
- C3 supports visitor journey, experience packaging and fulfilment contingencies; full course SCORM remains blocked in the browser environment.
- C4 supports event sponsorship, stakeholder value chain, campaigns and event-linked commerce.

### GitHub tracking
- #77 — SENSE audience-to-revenue engine with evidence-led stacked monetization.
- #74 — campaigns, competitions, initiatives and explainable recommendation ranking.
- #76 — event planning, registration, operations and 3D venue overlays.
- #71 — 3D destination maquettes and regional miniature-map advertising.
- #72 — multimodal journeys and disruption recovery.

- 2026-12-22: Added this flashback and linked the model to issue #77. No revenue or market size is claimed.

## 19. C4 M4 completion — Events Marketing — 2026-12-22

### Verified outcome
- C4 dashboard advanced from 50% to **66%** after M4 completion.
- M4 Events Marketing SCORM: 100%, all five sections completed.
- Lesson-level Mark Complete was used; course-level completion was not used.
- M5 Events Operations and Management is now In Progress.
- Course Feedback Survey remains unsubmitted; no demographic, NPS/self-rating or subjective survey data was submitted.

### Learning notes
- Event product has seven components: theme/concept; activities/programming; venue/location; hospitality/services; branding/identity; technology integration; evaluation.
- Audience analysis: demographic, psychographic and behavioral; segmentation adds geographic.
- Data sources include surveys, social analytics, registration data and third-party data; personas follow collection → segmentation → development → validation → implementation.
- Marketing plan: SMART objectives, audience analysis, channels, budget, content, timeline/milestones, measurement/evaluation.
- Digital marketing: social media, content marketing and paid advertising; metrics include reach, impressions, engagement, CTR, CPC, conversion rate and ROAS.
- Campaign promotion can use time-bound milestones, early-bird incentives and social proof, but all offers and claims must be accurate and terms disclosed.

### SENSE application
- Create a reusable event campaign planner with SMART objectives, segments, persona evidence, budget, channel plan, content calendar and attribution.
- Use the same campaign engine for destination discovery, local commerce, events, competitions and SENSE 3D maquette advertising.
- Keep reach/impressions/clicks/enquiries/registrations/attendance/confirmed orders/paid revenue as separate funnel events.
- Audience personas are hypotheses until validated; do not invent demographic data or infer sensitive traits.
- Ranking and recommendations must disclose paid placements and explain organic ranking factors (#74).
- 3D destination/event scenes should show a whole-area overview, then zoom to venues/landmarks, and connect verified transport/access routes (#71, #72, #76).
- Evaluate accessibility, language, mobile performance and non-digital alternatives in every campaign.

### Maharat traceability
C4 M4 reinforces C2 SME marketing, C1 destination positioning and KPI governance, C4 M1 event product structure, C4 M2 ethical AI assistance and C4 M3 event value chain. It also supplies operational inputs for the audience-to-revenue engine #77.

- 2026-12-22: Completed C4 M4; dashboard 66%; M5 now In Progress; recorded marketing and campaign product mapping.

## 20. C4 M5 completion — Events Operations and Management — 2026-12-22

### Verified outcome
- M5 SCORM: all seven sections navigated; SCORM reported 100%.
- Lesson-level Mark Complete used after review; course dashboard advanced from 66% to **83% (5/6)**.
- M1–M5 all show Complete. The remaining sixth step is the Course Feedback Survey, deliberately not submitted because it contains subjective/personal responses.
- No course-level final completion control was used. No demographic, NPS/self-rating or subjective open-text data submitted.
- C4 therefore has all five instructional modules complete but the overall course remains In Progress pending the learner's own feedback submission.

### Learning notes
- Event design: SMART primary and secondary objectives; audience needs, communication preferences, behavioral insights and technology proficiency.
- Venue/city selection: transport/access, accommodation, infrastructure, local amenities, safety, cultural context, suppliers and cost.
- Site selection: location, capacity, layout, facilities, technology, safety, ambiance, budget, accessibility and permits/regulations.
- RFP: event overview, venue requirements, dates/schedule, room blocks, meeting space, F&B, parking/accessibility/security/sustainability, budget and evaluation criteria.
- Budget: venue, catering, entertainment, decor/production, marketing, staffing, transport/logistics and contingency; estimate revenue and costs, track actuals and variances, review and approve.
- Legal/regulatory: contracts, permits/licenses, insurance and accessibility compliance.
- Risk/emergency planning: risk assessment, emergency plans, staff/volunteer training, drills, communication/coordination and post-incident review.
- Technology: planning software, virtual platforms, registration/ticketing, payment processing, digital displays, kiosks, live polling/Q&A, gamification, AR/VR and post-event follow-up.
- Sustainability: reduce, reuse, recycle; venue/logistics, materials, energy, water, catering and community impact.

### SENSE operational product translation
1. **Event operations workspace (#76):** event brief, SMART objectives, run-of-show, venue/site evaluation, RFP, suppliers, budget, approvals, registration, check-in, incident log and post-event report.
2. **Supplier procurement:** structured venue/supplier criteria, evidence-backed ratings, quote comparison, contract and permit status, accessibility evidence, backup suppliers and review history.
3. **Budget control:** planned vs committed vs invoiced vs paid vs actual spend; ticket/sponsorship/donation/merchandise income separated from forecasts and collected funds; contingency and variance reporting.
4. **Accessibility-first venue and transport:** verified step-free paths, accessible parking/drop-off, public transport/shuttle details, seating, toilets, sensory information, assistance contact and non-digital alternatives. Never infer compliance from a venue's marketing copy.
5. **Ticket and registration recovery:** order lookup, identity verification proportional to risk, duplicate/cancelled ticket controls, QR regeneration, access logs and human escalation. A missing ticket is not proof that no purchase exists; check provider-confirmed records before reissuing.
6. **Disruption management:** venue change, weather, supplier failure, schedule delay, transport interruption, connectivity loss and medical incident each need clear state, owner, communications, fallback and refund/credit policy authority.
7. **3D physical-maquette overlays (#71):** combine venue and nearby landmarks on a regional base; zoom to room/site scale; overlay approved vs proposed stages, registration, access routes, shuttle stops, accessible facilities, service points and sustainability stations. Conceptual renderings must not be presented as surveyed emergency plans.
8. **Journey orchestration (#72):** connect venue entry to multimodal transport and event itinerary; preserve planned/estimated/provider-confirmed/live states and safe human recovery.
9. **Campaign and sponsorship (#74/#77):** connect event offers, sponsor placements, registration conversions and post-event results while keeping paid placement disclosed and actual revenue separate from reach/clicks/leads.

### Safety and legal boundaries
The course's emergency examples inform planning categories only. SENSE must not publish tactical security response details or claim to replace licensed safety professionals, venue authorities, emergency services, legal counsel or regulators. Any permits, insurance, capacity and accessibility compliance require competent documentary verification.

- 2026-12-22: Completed C4 M5; dashboard 83% (5/6), all five modules complete; course feedback remains pending. Added operations, venue, accessibility, ticket recovery, disruption and 3D overlay mapping.

## 21. Latest course snapshot after C4 M5

| Course | Latest verified status | Remaining |
|---|---|---|
| C1 — Government Tourism Strategies & Policies | 80% (4/5) | Course Feedback Survey |
| C2 — Tourism SME Management | 83% (5/6) | Course Feedback Survey |
| C3 — Experiential Tourism Tour Operations | 0% (0/6) | M1 SCORM rendering blocker; remaining learning not completed |
| C4 — Events Planning & Design | 83% (5/6) | Course Feedback Survey; M1–M5 complete |

The 83% C4 dashboard is consistent with all five instructional modules complete and one feedback step pending. It is not a certificate or a claim of full course completion.
