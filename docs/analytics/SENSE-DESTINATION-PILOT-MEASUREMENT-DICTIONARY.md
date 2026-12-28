# SENSE Destination Pilot — Outcome and Event Measurement Dictionary

**Status:** Measurement specification template for the Al-Eizariya pilot. No live analytics, visitor counts, conversion rates or impact results are asserted by this document.

## 1. Measurement principles
- Separate activity metrics (views, clicks, enquiries) from outcomes (completed visits, provider revenue, resolved service issues).
- Define every metric before collecting it.
- Record baseline, target rationale, source, owner, period, limitations and privacy basis.
- Do not infer causality from correlation or attribute an outcome to SENSE without a defensible method.
- Use aggregated reporting and data minimisation; do not collect sensitive attributes merely because they might be analytically interesting.
- Provide non-digital feedback and access paths.

## 2. Metric dictionary

| Metric ID | Metric | Definition / calculation | Event or evidence source | Owner | Baseline method | Reporting cadence | Limitations |
|---|---|---|---|---|---|---|---|
| DST-01 | Qualified destination profile views | Count of valid destination-profile views excluding known bots/internal testing | Privacy-reviewed analytics event | Product analytics owner | Pre-pilot or first measurement window | Weekly | A view is not a physical visit |
| DST-02 | Itinerary starts | Count of users who begin an itinerary flow | Itinerary-start event | Product owner | First stable release period | Weekly | Does not prove route completion |
| DST-03 | Route information use | Count of route detail views and accessibility-information interactions | Route/detail events | Product owner | First stable release period | Weekly | Does not prove safe or completed travel |
| DST-04 | Provider enquiries | Count of valid user enquiries delivered to a provider with consent/appropriate basis | Enquiry record and delivery log | Provider operations owner | Existing channel baseline if reliable | Monthly | Deduplicate; enquiry is not a sale |
| DST-05 | Attributable referrals | Referrals with a documented attribution method and provider confirmation | Referral token / provider confirmation | Commerce owner | Establish method before pilot | Monthly | Attribution may be incomplete |
| DST-06 | Feedback completion | Completed feedback submissions divided by feedback starts | Feedback workflow events | Experience quality owner | First measurement window | Monthly | Response bias; do not equate with satisfaction |
| DST-07 | Accessibility task success | Participants completing a defined task with their chosen assistive setup | Moderated usability test | Accessibility lead | Pre-release usability test | Per release | Small samples are diagnostic, not population estimates |
| DST-08 | Issue triage time | Median time from valid issue receipt to assigned owner | Issue workflow timestamps | Operations owner | Measure current process first | Monthly | Triage is not resolution |
| DST-09 | Issue resolution time | Median time from receipt to verified closure | Issue workflow timestamps and closure evidence | Operations owner | Measure current process first | Monthly | Segment by issue severity and dependency |
| DST-10 | Provider profile readiness | Profiles passing required completeness and verification checks | Provider review registry | Provider operations owner | Initial onboarding cohort | Monthly | Readiness is not public publication |
| DST-11 | Repeat engagement | Returning consenting users within a defined period | Privacy-reviewed pseudonymous analytics | Product analytics owner | Define cohort and window first | Monthly | Device/browser changes can distort |
| DST-12 | Merchant-reported conversion | Confirmed transactions attributable to a documented referral | Provider-confirmed transaction evidence | Commerce owner | Establish trustworthy reporting channel | Monthly | Do not infer sales from clicks or enquiries |

## 3. Event specification
For every event define:
- Event name and version.
- Trigger and exact semantics.
- Required properties and allowed values.
- Data classification and purpose.
- Consent/legal basis where applicable.
- Data minimisation rationale.
- Retention period and deletion path.
- Authoritative system and owner.
- Deduplication and bot/internal-traffic handling.
- QA cases and expected event payload.

## 4. Baseline and target plan
For each metric:
1. Choose a baseline period representative of the operating context.
2. Document disruptions, seasonality and data gaps.
3. Confirm data completeness and comparability.
4. Set a target with explicit rationale and capacity assumptions.
5. Define a review window and stop/change threshold.
6. Report actuals alongside denominator, sample size and limitations.

Do not populate a baseline or target with invented numbers. If no trustworthy baseline exists, record "not yet measured" and design the measurement period.

## 5. Al-Eizariya pilot boundary
- The initial destination pilot is Al-Eizariya; do not imply a national deployment.
- Institutional interest or meetings do not equal municipal authorization or partnership.
- A route page view does not prove a visitor completed a route.
- An enquiry does not prove a booking, payment or sale.
- Visitor estimates and economic-impact claims require reliable external or field evidence and transparent methodology.

## 6. Accessibility and inclusion
- Offer feedback through accessible digital and non-digital channels where feasible.
- Do not require a map, drag-and-drop, audio-only or visual-only interaction to complete a core task.
- Test with keyboard, screen reader, zoom/reflow, captions/transcripts and users with varied disabilities.
- Report accessibility task success with task definition, assistive setup and sample limitations; never infer disability from behavior.

## 7. Release acceptance
- [ ] Event taxonomy reviewed by product, privacy and security owners.
- [ ] Consent/legal basis and retention approved.
- [ ] Data quality and deduplication tested.
- [ ] Dashboards distinguish activity from outcomes.
- [ ] Claims have evidence links and limitations.
- [ ] Accessibility tests completed.
- [ ] Data export/deletion and incident processes tested.
