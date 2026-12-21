# SENSE AI Tourism Agent — MVP Product Specification
## Learning application from Maharat C2 M2 (AI in Tourism) and M3 (Product Design & Management)

**Status:** Proposed MVP specification — not yet implemented or field-validated  
**Date:** 2026-12-21  
**Initial pilot context:** Al-Eizariya destination; scope must be validated with local stakeholders.

## 1. Product intent

Help a visitor discover and plan a realistic, accessible visit to a destination using verified place and service information. The agent should connect inspiration to an actionable itinerary while preserving local context, visitor choice, human support, and transparent limitations.

The MVP is not an autonomous booking or payment agent. It does not claim real-time availability, confirmed opening hours, safe access, or completed reservations unless those facts come from a trusted, current source and are explicitly confirmed.

## 2. Product layers (M3)

| Layer | SENSE interpretation | MVP boundary |
|---|---|---|
| Core product | A useful, trustworthy destination visit plan | Discover places and assemble a practical itinerary |
| Tangible product | Mobile-first web experience, destination cards, map, route and service details | Responsive web UI and structured destination records |
| Augmented product | Accessible alternatives, local stories, multilingual help, provider handoff, human assistance | Clearly labeled features backed by verified data; no unsupported booking claims |

## 3. Target users and primary jobs

- Independent visitor: understand what is nearby, what is open/accessible, and how to sequence a visit.
- Family or group: find an itinerary that fits time, interests, mobility and practical needs.
- Visitor with disability or access needs: identify verified step-free access, seating, toilets, sensory conditions, and alternative experiences.
- Local provider or guide: present accurate services and receive qualified visitor interest.
- Destination operator/municipality: maintain trusted destination data and identify service gaps without exposing private visitor data.

Do not infer disability, health, religion, nationality, or other sensitive traits. Ask only for preferences needed to shape the itinerary, make them optional, and avoid retaining them by default.

## 4. MVP user journey

1. Choose destination and visit duration.
2. Optionally select interests, language, group type, budget band, and access requirements.
3. Agent retrieves candidate places/services only from the approved destination catalogue.
4. Agent builds a proposed route with estimated durations and explicit uncertainty.
5. Visitor reviews, removes, reorders, or replaces stops.
6. Visitor opens source details, directions, or contacts a provider/human support.
7. Visitor may provide optional feedback; analytics are aggregated and privacy-conscious.

## 5. Functional requirements

### P0 — required for a safe pilot
- Search and filter verified destination records.
- Generate a route from available records; distinguish source facts from generated suggestions.
- Show source, last-verified date, and confidence/status for opening hours, access, facilities, prices, and service availability.
- Let the visitor edit the itinerary and provide a non-AI fallback browse path.
- Arabic RTL and English LTR, responsive mobile/desktop layouts.
- Accessibility fields are structured and granular; unknown values display as “not verified”, never as “accessible”.
- Clear error, low-bandwidth, empty-state, and human-contact paths.
- No booking/payment transaction unless separately implemented and end-to-end tested.

### P1 — after pilot evidence
- Personalization based on explicit session preferences.
- Multilingual conversational interface and translation support.
- Optional provider lead handoff with consent.
- Aggregated feedback/sentiment dashboard with moderation and privacy controls.
- Demand insights only after sufficient, consented, representative data exists.

### Explicitly out of scope for MVP
- Facial recognition, biometric identification, emotion inference, or surveillance.
- Dynamic pricing based on personal profiles.
- Automated safety guarantees or emergency dispatch.
- Unverified “live” availability or automatic reservation confirmation.
- Training models on visitor conversations by default.

## 6. Data model — minimum destination record

Each record should include:
- id, canonical_name, aliases, category, short_description, language variants
- location coordinates and address (with source and verification timestamp)
- opening_hours (value, source, last_verified_at, status)
- visit_duration_estimate and evidence/assumption label
- access_features: step_free_entry, steps_count_or_unknown, ramp, lift, accessible_toilet, seating, surface, gradient, sensory_notes, hearing/visual support, companion policy
- facilities and services with explicit yes/no/unknown states
- price information with currency, validity window, and source
- local_story and attribution/source references
- provider contact and handoff permissions
- safety/access notices, owner, review status, and audit history

Never collapse unknown accessibility data into a positive claim. Separate “not present”, “not applicable”, and “not verified”.

## 7. AI behavior and governance (M2)

### Grounding and explainability
- Retrieve only from approved, versioned destination records and approved public information sources.
- Display citations/source links and verification dates for factual claims.
- Label generated estimates and recommendations.
- If sources conflict or are stale, say so and ask the visitor to verify with the provider.
- Do not invent opening hours, prices, access features, travel times, or booking availability.

### Privacy and accountability
- Minimize personal data; prefer ephemeral session preferences.
- Explain what is collected and why before optional submission.
- Provide a human contact route and a way to report incorrect information.
- Log administrative changes to destination records; do not expose personal visitor histories to providers.
- Assign a named data/content owner and a review process before public pilot.

### Fairness and inclusion
- Test recommendations across different budgets, languages, group sizes, and access needs.
- Do not rank places based on protected traits or inferred sensitive profiles.
- Provide non-chat navigation and readable content for assistive technology.
- Monitor whether small/local providers are systematically excluded from recommendations.

## 8. Competitor and market validation (M3)

Compare SENSE against three levels before claiming differentiation:
- Global: destination management systems, map/search platforms, booking marketplaces, review platforms, and AI itinerary planners.
- Regional: Arabic-language travel discovery, regional booking/payment and messaging workflows, local supplier directories.
- Local: municipality information, local guides, social pages, maps listings, direct provider contacts, and informal visitor recommendations.

For each named competitor, record: user segment, core job, destination data coverage, accessibility detail, itinerary capability, provider workflow, language support, privacy, pricing, and evidence date.

Potential SENSE differentiation to test—not assume:
- A verified destination operations layer connected to accessible visitor planning.
- Community-sourced local stories with provenance and review.
- Transparent unknown/verified status for accessibility and service readiness.
- A municipal/provider workflow connected to visitor-facing discovery.

## 9. Market test plan — nine steps

1. Target segment: define one visitor segment and one destination area.
2. Objectives and metrics: set baseline and target before testing.
3. Test design: define duration, sample, consent, data collection, and exclusions.
4. Prototype: clickable itinerary flow using a small verified catalogue.
5. Test market: one bounded route/cluster; do not imply whole-destination coverage.
6. Execute: observe task completion and collect voluntary feedback.
7. Analyze: compare results to baseline and record limitations.
8. Iterate: fix highest-impact usability, data, and access issues.
9. Decide: continue, revise, or stop based on evidence.

### Suggested pilot metrics (targets must be set after baseline)
- Itinerary task completion rate
- Time to produce a usable plan
- Factual correction rate per 100 displayed facts
- Percentage of displayed access claims with current verification
- Successful keyboard-only completion of core journey
- Screen-reader task completion for core journey
- Provider handoff click-through (not a booking)
- Visitor-reported usefulness and confidence
- Distribution of recommendations across provider sizes/categories

Do not report visitor growth, conversion, revenue, or environmental impact until measured with an agreed method.

## 10. Acceptance criteria

- All core journey screens work at 320px width and desktop breakpoints without horizontal overflow.
- All actions are keyboard reachable with visible focus; forms have programmatic labels and understandable errors.
- Screen reader announces route changes, status, and validation messages.
- RTL/LTR layouts pass mixed-language, number, and punctuation checks.
- Every displayed factual claim has a source or is explicitly labeled as an estimate.
- Unknown accessibility attributes remain unknown in UI and API.
- Stale/unverified content is visibly flagged and can be reported.
- AI output cannot fabricate records outside the retrieved catalogue; unsupported questions trigger a transparent fallback.
- Protected editing and moderation actions require server-side authentication and authorization.
- Unit, integration, and end-to-end tests cover empty, stale, conflicting, and unavailable data.

## 11. Delivery sequence

1. Destination data contract and source/verification policy.
2. Accessible mobile-first catalogue and detail views.
3. Itinerary builder with deterministic route constraints.
4. Retrieval-grounded assistant with source display and refusal/fallback behavior.
5. Provider/human handoff.
6. Instrumented, consent-aware pilot and review.

Each phase should be a separate GitHub issue/PR with test evidence. This specification itself is not evidence that any phase is implemented.

## 12. Learning traceability

- M2: AI capabilities, personalization flow, chatbots, predictive analytics, sentiment analysis, sustainability, privacy, bias, explainability, transparency, accountability, inclusivity.
- M3: core/tangible/augmented product, visitor needs, competitor analysis, value proposition, local culture, accessibility, sustainability, partnerships, market research, prototyping, and nine-step market testing.
- Learning platform completion status and assessment results must remain separately recorded from implementation evidence.
