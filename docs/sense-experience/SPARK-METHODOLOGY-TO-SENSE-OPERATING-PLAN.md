# SPARK Maharat Methodology Applied to SENSE Tourism Operations

**Purpose:** Convert the publicly visible curriculum outline of SPARK Maharat Course 2 into an actionable operating framework for SENSE. This is an internal adaptation, not a claim of endorsement, certification, or partnership with SPARK.

## Source and evidence boundary

- Learning space: https://maharat.spark.ngo/my-learning-space/
- Course 2: https://maharat.spark.ngo/ar/courses/%d8%a7%d9%84%d8%af%d9%88%d8%b1%d8%a9-2-%d8%a7%d8%af%d8%a7%d8%b1%d8%a9-%d8%a7%d9%84%d8%a3%d8%b9%d9%85%d8%a7%d9%84-%d9%88%d8%a7%d9%84%d8%b4%d8%b1%d9%83%d8%a7%d8%aa-%d8%a7%d9%84%d8%b5%d8%ba%d9%8a%d8%b1/
- The public course page describes five modules and states that course access requires login. This document maps the published module descriptions; it does not claim to have reviewed gated lesson videos, exercises, or the assessment.

## Operating decisions

1. Al-Eizariya remains the first pilot geography. Expansion to other Palestinian destinations is a later, evidence-led decision.
2. SENSE begins as a destination discovery and experience coordination platform. For the initial pilot, a booking request is a request for human follow-up, not an instant confirmed reservation.
3. The supplier and visitor remain the direct contracting parties unless a future legal and commercial structure explicitly changes this.
4. SENSE does not collect customer funds, issue airline tickets or visas, or claim live availability in this MVP.
5. Publish only services with a named provider, reviewed description, price provenance, operating conditions, and an accountable contact.
6. AI supports discovery, matching, itinerary drafting, translation, and staff productivity. A human verifies prices, availability, safety, accessibility, and final confirmations.

## Five-module translation into SENSE work

| SPARK Course 2 module | SENSE application | Required operational artifact | Evidence / KPI |
|---|---|---|---|
| 1. Tourism sector fundamentals | Define visitor segments, trip purposes, tourism types, impacts, ethical and sustainable principles. | Al-Eizariya destination and stakeholder map; visitor segment cards; local product taxonomy; responsible-tourism checklist. | Interviewed visitor/provider sample; verified destination records; share of listings with source and update date. |
| 2. AI in tourism | Use AI to improve visitor experience, operations, and marketing while controlling error, privacy, and bias. | AI use-case register; approved knowledge sources; human-review rules; privacy and escalation policy. | Answer accuracy sample; percentage of AI recommendations with source evidence; human correction rate; no fabricated availability or prices. |
| 3. Product design and management | Turn local assets into bookable or requestable experiences; test demand before scaling. | Service catalogue; experience one-pagers; provider onboarding and verification; booking-request contract; pilot feedback loop. | Number of reviewed services; provider response rate; request-to-quote conversion; visitor satisfaction; cancellation and complaint reasons. |
| 4. Tourism marketing | Build segment-specific discovery and conversion journeys rather than generic promotion. | Positioning and message map; content calendar; landing pages; channel attribution; partner/referral plan. | Qualified enquiries by channel; landing-to-request conversion; cost per qualified enquiry where spend exists; repeat/referral share. |
| 5. Business management | Govern the operation, plan capacity, budget, manage risks, and digitize workflows. | Operating model; role matrix; weekly dashboard; 6-month pilot budget; unit-economics sheet; risk register. | Service response SLA; operating cost per completed experience; gross contribution when revenue is evidenced; monthly cash runway. |

## Product and service portfolio for the first pilot

Start with a small, manually verifiable catalogue rather than a large unverified marketplace:

- Guided heritage and story walks.
- Local cultural or craft workshops.
- Small-group educational experiences.
- Food and local-product experiences only when the provider, food-safety responsibilities, price, and availability are verified.
- Visitor information and self-guided routes as free discovery products.

Each listing must record: provider, category, location/meeting point, duration, group size, language, accessibility evidence, safety notes, price and its source/date, availability method, cancellation terms, last verification date, and publication reviewer.

## Operating workflow

1. Discover and document a local asset or provider.
2. Interview the provider and record the offer, capacity, price, conditions, and evidence.
3. Review claims and approve or reject publication.
4. Publish a clearly labelled experience with its verification date.
5. Receive a visitor request and issue a reference; do not auto-confirm.
6. Operations staff contact the provider and visitor, obtain a current quote/availability response, and record it.
7. The visitor and provider agree directly for the pilot; SENSE records the outcome and learns from it.
8. After delivery, collect feedback and update the listing and performance dashboard.

## Six-month delivery sequence

- **Month 1 — Validate:** stakeholder interviews, visitor segments, legal/role boundaries, first provider cohort, baseline measures.
- **Month 2 — Package:** build and verify the first 5–10 experience records; prepare route/content assets and supplier terms.
- **Month 3 — Operate manually:** accept requests, coordinate responses, measure service times and failure reasons.
- **Month 4 — Digitize the proven workflow:** service catalogue, request persistence, operations queue, audit trail, status notifications.
- **Month 5 — Test acquisition:** segment-specific campaigns and partner referrals; measure qualified enquiries rather than impressions alone.
- **Month 6 — Review and decide:** unit economics, provider retention, visitor satisfaction, municipal value, operational risks, and go/no-go for expansion.

These are proposed targets and sequence, not achieved results. The initial 5–10 listings are a planning target, not existing verified inventory.

## Management dashboard

Track weekly:
- Providers contacted, onboarded, approved, and active.
- Published services and percentage re-verified within the chosen review window.
- Visitor requests by service and source.
- Median first-response time and provider response rate.
- Requests that reached quote, visitor-provider agreement, completion, cancellation, or expiry.
- Visitor feedback and complaints.
- Direct operating hours and cost per completed experience.
- Revenue only when a transaction is documented; do not forecast actual revenue from clicks or requests.

## Supporting Maharat courses

The learning space also lists complementary courses:
- C1: Government Tourism Strategies & Policies.
- C3: Experiential Tourism Tour Operations.
- C4: Events Planning & Design.

Use C1 to check municipal and policy context, C3 to deepen delivery and safety of experiences, and C4 when SENSE begins operating events. Course 2 remains the management backbone for this pilot.

## Immediate implementation backlog

1. Correct and pass the repository hygiene check on the current documentation PR.
2. Define the first Al-Eizariya provider cohort and the evidence required for each listing.
3. Implement the service catalogue and persistent booking-request backend against the existing MySQL/Drizzle and tRPC architecture.
4. Add role-protected operations review and auditable state transitions.
5. Add a minimal dashboard for response time, provider response, and request outcomes.
6. Test with synthetic data, then a small consented pilot cohort; do not run production migrations until environment, backup, migration state, and rollback are verified.

## Governance and claims

This framework is SENSE's own adaptation of the publicly described SPARK course structure. It must not be presented as SPARK-approved methodology or as proof that SENSE completed the course. Course participation and progress should be confirmed in the learner's account separately.
