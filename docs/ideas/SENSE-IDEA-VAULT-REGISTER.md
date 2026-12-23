# SENSE Idea Vault — Initial Idea & Concept Register

**Status:** Initial capture / not a prioritised delivery backlog
**Capture date:** 2026-12-23
**Canonical portfolio:** GitHub account `Solvanix`
**Purpose:** Preserve the origin, intent, evolution, relationships and future options of ideas across SENSE conversations, repositories, prototypes and research.

> This register is deliberately broader than the current codebase. An idea is not discarded because it has no repository, no budget, no implementation, or because a related prototype was paused. Entries below are first-pass captures from the project context and inspected repository documentation. Exact ChatGPT conversation links and full provenance are pending the ChatGPT browser connection and a conversation-by-conversation review.

## 1. Non-negotiable preservation rules

1. **Never equate a repository with the idea.** Code can be replaced; the idea, problem framing, design decisions and evidence must remain traceable.
2. **Do not silently merge similar concepts.** Record their relationship first; decide whether they are variants, components, integrations or genuinely separate products.
3. **Do not mark an idea as failed because implementation stopped.** Record the blocker, what was learned and whether it remains viable.
4. **Do not invent provenance, metrics, partners, users, revenue or operational status.** Unknown means unknown.
5. **Keep sensitive, educational, partner and customer information private.** Reusable product insight may be abstracted without copying personal records.
6. **Every idea has a stable ID.** Repository renames, product renames and implementation rewrites must not erase its history.
7. **Preserve rejected options and decision history.** Record why a direction changed; do not overwrite the earlier concept.
8. **The idea vault is not a public catalogue by default.** Publish only reviewed, approved and rights-cleared descriptions.

## 2. Idea lifecycle

Use separate fields for concept maturity and implementation evidence.

- **Captured:** the idea is recorded; not yet validated.
- **Exploring:** research or stakeholder discovery is underway.
- **Specified:** users, problem, scope, boundaries and acceptance criteria are documented.
- **Prototype:** a demonstrable concept exists, possibly with synthetic/local data.
- **Validated:** evidence from intended users or a verified field test supports the problem/solution.
- **Building:** implementation is active.
- **Operating:** an owner, support process, monitoring and real operating evidence exist.
- **Paused:** temporarily inactive; reason and restart condition are recorded.
- **Retired:** explicitly discontinued with rationale and retained history.

Implementation evidence is tracked independently: idea / docs / prototype / code / locally tested / externally verified / deployed / operating. Never infer a later state from an earlier one.

## 3. Initial idea register

The entries below are seeds for deeper extraction, not final product decisions. IDs are stable within this vault.

| ID | Idea / concept | Problem or opportunity | Product relationship | Current evidence / known state | Next research or action |
|---|---|---|---|---|---|
| IDEA-001 | SENSE unified digital ecosystem | Disconnected ideas, services, tools and products need a coherent operating structure | Umbrella portfolio; not one monolithic app | Repeated project direction; Operations Home proposal exists | Define product families, shared services, ownership and operating model |
| IDEA-002 | SENSE Operations Home | No single place to understand products, repositories, evidence, integrations and next actions | Cross-product control plane | Architecture and initial registry in this repository; UI not yet verified | Compare `sense-hub` with a new read-only portal; choose based on code evidence |
| IDEA-003 | SENSE Idea Vault | Ideas can be lost when conversations or repositories are reorganised | Knowledge and innovation layer | This register is the first capture | Connect each idea to exact conversations, docs, commits, PRs and decisions |
| IDEA-004 | SENSE Tourism Platform | Destination information needs to connect to discovery, planning, services and measurable visitor outcomes | Tourism product family | Product foundation in `apps/sense-experience`; separate specification repo exists | Reconcile implementations and validate end-to-end journeys |
| IDEA-005 | Al-Eizariya destination pilot | Heritage assets and visitor interest need a coordinated, accessible visitor experience and local economic connection | First destination model, not the limit of the platform | Destination model and source/verification rules in `sense-experience-platform`; field observations and planning discussions exist | Verify every site, route, access condition, source, partner and baseline |
| IDEA-006 | AI Tourism Agent / Agentic Planner | Visitors need help turning interests, time and access needs into a practical itinerary | Assistant inside the tourism journey | Requirements/backlog and accessible MVP specification work exist; live booking not established | Define grounded data, permissions, human escalation, accessibility preferences and test journeys |
| IDEA-007 | Destination Operations Dashboard | Destinations need to maintain verified content, providers, tasks and performance | Tourism back-office capability | Draft PR #33 noted in repository history | Review draft, acceptance criteria, data model and operator workflow |
| IDEA-008 | Tourism Operations & Data Studio | Tourism teams need structured operational data and insight, not only a public website | Back-office / analytics capability | Contract proposal/PR #24 referenced in backlog | Clarify operator roles, measures, data sources and privacy boundaries |
| IDEA-009 | Local provider and experience network | Local guides, craftspeople, businesses and experience providers need a trusted path to discovery and participation | Tourism marketplace / partner layer | Partner workflow and business model documentation exist | Validate onboarding, consent, claims, availability and fulfilment |
| IDEA-010 | Visitor feedback and place-review workflow | Destination teams need safe, accountable feedback and local verification | Trust and intelligence layer | Draft PR #49 and related issues referenced | Validate identity, moderation, abuse controls, appeals and retention |
| IDEA-011 | SENSE Go mobile companion | Visitors need mobile-first discovery, saved plans and place stories | Companion to tourism web | Expo app exists; README describes local saved plans | Test on real devices, offline behaviour, assistive technology and data sync boundaries |
| IDEA-012 | SENSE Pass / Trust / provenance | Visitors and providers may need portable, verifiable records and trusted claims | Cross-product trust capability | Architecture proposal/PR #57 referenced; no production blockchain claim | Evaluate non-blockchain options first; define real trust problem and governance |
| IDEA-013 | Rural Passport / project readiness passport | Small destinations and initiatives need a structured way to present readiness and gaps | Tourism/SME enablement workflow | Existing readiness feature and persistence proposal referenced | Test with intended users; distinguish local draft from durable records |
| IDEA-014 | Tourism storytelling and place knowledge base | Local stories, heritage, media and sources need structured preservation and responsible reuse | Content/data foundation for tourism | Data model proposed in tourism platform specification | Define provenance, rights, multilingual review and oral-history consent |
| IDEA-015 | Interactive tourism gateways and kiosks | Visitors need accessible on-site discovery and wayfinding | Physical-digital visitor touchpoint | Kiosk/gateway concept in project discussions | Field-test location, power/connectivity, accessibility, maintenance and value |
| IDEA-016 | VR / AR destination experiences | Heritage and place interpretation can be extended through immersive media | Optional tourism experience module | Concept discussed; no deployment evidence recorded here | Test one focused use case and device/accessibility constraints |
| IDEA-017 | Educational tourism games and tasks | Visitors and learners can engage with place through guided challenges | Tourism engagement and learning module | Game/task concepts discussed; no verified active release | Prototype one activity with learning outcomes, safeguarding and accessibility |
| IDEA-018 | Local crafts and Palestinian products store | Local producers need a route from discovery to product presentation and commerce | Commerce connected to tourism, but separate checkout domain | Store concepts and e-commerce migration repository exist; production checkout unverified | Audit `Product_Store`, `sense-ecommerce-migration` and related implementations |
| IDEA-019 | SENSE commerce platform / store infrastructure | Multiple product catalogues may need reusable commerce foundations without mixing businesses | Shared commerce capability, separate tenant/data boundaries | Several repos and demos exist; no canonical choice yet | Compare catalog, inventory, checkout, payment, orders, tax and integrations |
| IDEA-020 | Pizza Hot digital business experience | A real food business needs a useful digital menu and ordering journey | Independent business product; possible reusable commerce case study | Demo in `apps/pizza-hot` and personal `pizza_hot`; business repos also exist | Verify the authoritative business repository and end-to-end order/payment before claims |
| IDEA-021 | Urban-Sense / Tibyan civic reporting | Residents need a structured channel to report civic issues and follow resolution | Separate civic product within wider portfolio | `apps/web` and README describe civic reporting; separate identity/data boundaries | Verify deployment, case lifecycle, municipal workflow and privacy controls |
| IDEA-022 | Smart / symbolic city models | Cities need ways to represent place, systems, identity and urban information | Urban innovation product family | `urban_symbolic_city` plus related organization repository; relationship unresolved | Compare code, concept, ownership, data and intended users before consolidation |
| IDEA-023 | Accessible wayfinding and mobility | People with disabilities need reliable route/access information, not generic accessibility claims | Cross-cutting capability; may become standalone service | Beacon-related initiative and accessibility requirements appear in portfolio | Model step-free access, surfaces, gradients, seating, toilets, sensory factors and verification |
| IDEA-024 | Green destination / environmental operations | Destinations need practical sustainability actions linked to visitor and municipal operations | Tourism + civic + environmental service family | Waste, volunteering and green-destination ideas discussed | Identify a measurable pilot and responsible local operator; do not invent impact |
| IDEA-025 | Agriculture, biogas and solar solutions | Communities and municipalities may benefit from integrated agriculture and renewable-energy solutions | Separate green-economy product/service family | Included in Abu Dis development solution families and earlier concepts | Recover original proposals and feasibility assumptions; assess separately from tourism |
| IDEA-026 | Municipal development and communications layer | Municipalities need connected planning, resident communication, projects and measurable services | Civic operations / municipal enablement | Al-Eizariya and Abu Dis development work discussed | Map municipal workflows and distinguish public-sector software from tourism products |
| IDEA-027 | Creator and media network for destinations | Local creators can contribute stories and promotion with attribution and rights clarity | Media/content supply network | Creator-network idea and SENSE media work discussed | Define contributor onboarding, rights, compensation, editorial review and safety |
| IDEA-028 | SENSE campaigns lab | Destination and product ideas need a structured path to campaign concepts and audience testing | Marketing operations capability | Campaign Lab referenced in core README | Verify working flows, source grounding, export and approval controls |
| IDEA-029 | Destination events and activity planning | Destinations need discoverable events, registration and venue information | Tourism operations extension | Event planning/registration/3D venue issues exist in backlog | Define organizer workflow, event verification, capacity, accessibility and cancellations |
| IDEA-030 | Multimodal travel planning and ticket vault | Travellers need a joined-up view of transport, tickets and disruptions | Future travel companion capability | Issues discuss multimodal travel and ticket vault; no live integrations established | Validate demand and providers; separate itinerary suggestions from ticket issuance |
| IDEA-031 | SENSE learning-to-product bridge | Learning outputs should become validated requirements and useful products rather than isolated exercises | Education / product discovery process | Maharat learning-to-SENSE docs and issues exist | Link each learning output to a user problem, test and product decision |
| IDEA-032 | STEAM / robotics / AI education | Learners need applied projects connecting AI, robotics, IoT and real-world problems | Education product family / reusable labs | `STEAM_Forge`, `Switchers_Lab`, `Switchers_Hub`, Civibot-related work | Audit datasets, licenses, hardware dependencies and educational outcomes |
| IDEA-033 | Digital media and animation storytelling | Palestinian stories and place narratives can be delivered through cinematic short-form media | SENSE media/storytelling product stream | Special animation episode “الدبور” and production workflow discussed | Preserve script, visual language, scene plan, credits and asset rights; assess repeatable format |
| IDEA-034 | “شعاع” product concept | A new digital product idea needs its own identity and discovery before being attached to another product | Unclassified / independent concept until clarified | Name and intent captured; domain and function intentionally unresolved | Recover the original conversation and ask only the essential scope question when needed |
| IDEA-035 | SENSE agency and digital services portfolio | SENSE needs a clear agency presence connecting services, portfolio, products and contact paths | Brand / distribution layer | Senseivo and social/profile assets discussed | Reconcile web presence, product links, brand architecture and lead-to-service journey |
| IDEA-036 | SENSE data and shared infrastructure | Products may reuse carefully governed components without sharing private business/customer data | Shared technical foundations | `Data_Core`, `Shared_Resources`, `System_Gate` repositories exist | Inspect code and security before deciding what is reusable or canonical |
| IDEA-037 | SolvaGrid symbolic agency and operational model | Connect multidisciplinary digital/urban/green services through modular operational cells and a coherent business model | Historical business-model concept; relationship to current SENSE portfolio remains to be decided | Public `Data_Core` contains SolvaGrid business-model, strategic-analysis and operational-map documents; claims in those documents are not verified operating results | Recover original conversations and evidence; separate reusable business-model logic from historical assumptions, partner claims and unverified impact statements |
| IDEA-038 | Fitra.OS cognitive operating system | Turn ideas into structured execution through a named operating-system concept | Historical product concept surfaced in the `Product_Store` portal; not assumed equivalent to SENSE Operations Home | Static portal describes Fitra.OS as an “operating system” for turning ideas into execution; no runtime or functional specification verified | Recover its original scope and architecture; compare with SENSE Operations Home only after preserving both concepts |
| IDEA-039 | ColorBloom flower image classifier | Explore visual AI classification beginning with flowers and extending to visual intelligence learning | STEAM/AI education experiment; related to but not automatically the same as IDEA-032 | ColorBloom README and two notebook paths in `STEAM_Forge` (the ColorBloom and Flower_Classifier notebook paths share the same blob); extended 127-cell notebook, matching helper-script blobs and 102-class label map in `Shared_Resources` | Trace notebook/model lineage, dataset source and license, model artefacts, reproducible environment and intended learner/user |
| IDEA-040 | SmartCrop saliency and vertical-focus tools | Help select meaningful image regions and adapt visuals for vertical/social formats | Reusable visual-media/AI tooling concept; possible component of media production workflows | The flower-classification notebook includes named saliency and vertical-focus crop experiments; no packaged product or deployment verified | Extract the actual algorithms and outputs, compare against standard crop libraries and accessibility needs, and validate quality on a rights-cleared image set |


## 3A. Legacy repository names preserved for reconciliation

The README in `Solvanix/Switchers_Hub` describes an earlier **STEAM Nexus Hub** ecosystem and links to these historical repository names:

- `Ali-Khateb-1/STEAM_Nexus_Hub`
- `Ali-Khateb-1/STEAM_Nexus_Switchers_Lab`
- `Ali-Khateb-1/STEAM-Forge`
- `Ali-Khateb-1/STEAM_Data_Manager`
- `Ali-Khateb-1/my-online-store`

The current account lookup found `Solvanix/STEAM_Forge`, `Solvanix/Switchers_Hub` and `Solvanix/Switchers_Lab`, but direct lookups of the other exact historical names returned 404. This is **unresolved**, not proof of deletion: they may have been renamed, archived, moved, or exist in another accessible account. Preserve these names as provenance clues and reconcile them after the broader account/conversation audit. Do not recreate, replace or discard them based only on a 404.


## 4. How to add or revise an idea

Use this template for every new entry:

```yaml
id: IDEA-###
title_ar:
title_en:
origin:
  conversation_refs: []
  documents: []
  repositories: []
problem:
target_users: []
proposed_value:
concept_summary:
related_ideas: []
related_products: []
evidence:
  facts: []
  assumptions: []
  unknowns: []
maturity: captured
implementation_evidence: idea
constraints:
  accessibility: []
  privacy: []
  rights_and_provenance: []
decisions: []
open_questions: []
next_validation_step:
owner:
last_reviewed:
```

### Provenance requirements

- Conversation reference: exact ChatGPT conversation title/URL and relevant date, once accessible.
- Repository reference: repository, branch, path, commit or PR; do not cite a repository generally when a precise source exists.
- Evidence classification: user-stated idea, retrieved document, code, test, field observation, third-party source or hypothesis.
- Change log: date, what changed, why, and source.

## 5. Relationship model — avoid accidental product mergers

Use explicit relationship types:

- `implements`: repository or component implements the idea.
- `specifies`: document defines scope or requirements.
- `prototype_of`: prototype explores the idea.
- `variant_of`: related but distinct expression of an idea.
- `depends_on`: technical or operational dependency.
- `integrates_with`: separate systems exchange defined data.
- `inspired_by`: related inspiration, not ownership or equivalence.
- `supersedes`: later decision replaces a previous direction while retaining history.
- `partnered_with`: external organization or initiative; not evidence of ownership.

Never infer that two repositories implement the same idea from their names alone.

## 6. Immediate recovery queue

1. Connect the ChatGPT account through the TinyFish browser session; then review conversations and Projects in chronological and thematic passes.
2. Extract every distinct idea, including rejected options, partial concepts, feature requests, business models, creative work and ideas with no code.
3. Link each idea to its originating conversation and the exact source passage or file where possible.
4. Compare the recovered ideas with this seed register; merge only after preserving both histories.
5. Add ideas discovered in GitHub READMEs, issues, PRs, branches, Replit, product documents and other accessible accounts.
6. Create an idea-to-product traceability matrix and prioritise by evidence, user value, feasibility, dependencies and strategic fit.
7. Keep a “not yet prioritised” lane so that low-priority does not mean forgotten.

## 7. What this vault does not decide

This register does not decide product ownership, legal rights, public disclosure, repository transfer, investment, pricing, launch, or product retirement. Those decisions need their own evidence and approval.

**Core principle:** Preserve the idea and its history first; decide what to build, combine, rewrite or pause second.
