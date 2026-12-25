# SENSE Inclusive Provider Growth & Internationalization

Status: architecture proposal for implementation; this document does not claim that the features below are already implemented or deployed.

## Product intent

SENSE should help visitors discover trustworthy, accessible experiences while helping local providers improve products, services, and their ability to serve diverse visitors. Accessibility is a product-wide requirement, not a separate low-capability experience.

## Workstreams

### 1. Inclusive access (VIP means priority of dignity, access, and support)

- Treat people with disabilities as visitors, providers, creators, reviewers, and decision-making partners.
- Collect access facts per venue and experience: step-free route, surface, gradients where known, doorway constraints, accessible toilet details, seating/rest points, transport/parking, sensory conditions, and assistance options.
- Store each fact with provenance, last-verified date, verifier, and confidence/status: verified, provider-reported, visitor-reported, unknown, or needs re-check.
- Never infer that a venue is accessible from a generic badge. Explain the exact features and limitations.
- Provide keyboard operation, visible focus, semantic headings/landmarks, screen-reader labels, sufficient contrast, zoom/reflow, reduced-motion support, captions/transcripts, text alternatives, and plain-language instructions.
- Do not require disclosure of a diagnosis. Ask only for functional preferences needed to plan the experience; make sensitive details optional and minimize retention.
- Co-design and usability-test with people with different disabilities and compensate/credit contributors where appropriate.

### 2. Internationalization and localization

- Separate interface strings from code and content; use stable translation keys.
- Launch with Arabic and English, supporting RTL/LTR layout direction at component level rather than mirrored screenshots.
- Format dates, times, numbers, currencies, units, and addresses by locale; keep canonical stored values locale-neutral.
- Support translated provider descriptions and product content with explicit language metadata and fallback behavior.
- Preserve place names and locally meaningful terms; allow human review of AI-generated translations.
- Ensure language switching does not erase a visitor's plan or provider's draft.
- Add automated checks for missing keys, layout overflow, mixed-direction text, and locale-sensitive formatting.

### 3. Provider Growth

- Provider profile, products, services, and experiences should have separate lifecycle states: draft, submitted, needs_changes, approved, published, archived.
- Introduce improvement requests analogous to pull requests: a provider proposes a product/service change, supplies evidence, receives review feedback, and publishes only after approval.
- Keep an append-only audit history for important changes: actor, timestamp, field/change summary, decision, and evidence references.
- Growth missions should be optional and useful: improve product photos, add accessibility details, translate a listing, create an experience, or collaborate with another provider.
- Achievements must be evidence-based and must not reward spam or raw volume. A badge must explain its criteria, evidence, and verification date.
- Provider analytics must distinguish impressions, clicks, enquiries, confirmed bookings, and paid orders. Never label interest as revenue.

### 4. AI assistance and safeguards

- AI may suggest descriptions, translations, accessibility questions, product ideas, and experience bundles.
- AI must not certify accessibility, verify product origin, invent availability/prices, approve a provider, or publish a change autonomously.
- Every generated suggestion remains a draft until provider confirmation and any required human review.
- Expose uncertainty and source/provenance to the user.

## Proposed domain model (logical, not migration-ready)

- `provider_profiles`
- `provider_listings` (product, service, experience)
- `listing_localizations`
- `accessibility_facts` (feature, status, evidence, verified_at, verifier)
- `improvement_requests` and `improvement_reviews`
- `provider_missions` and `mission_evidence`
- `provider_achievements` (criteria_version, awarded_at, evidence_refs)
- `audit_events`

Do not create production tables until existing schemas, ownership boundaries, consent requirements, and migration ordering have been reviewed.

## Acceptance criteria

1. A visitor can switch Arabic/English without losing their current journey plan.
2. RTL and LTR are tested at narrow mobile widths and desktop widths.
3. Core visitor and provider flows are keyboard-usable and screen-reader understandable.
4. Listings expose access facts and clearly distinguish verified, reported, and unknown information.
5. A provider can save an improvement draft, submit it, receive a change request, revise it, and see the decision history.
6. A provider cannot approve or publish their own change when human review is required.
7. Achievement rules are versioned, explainable, and backed by evidence.
8. Analytics never conflate views, enquiries, bookings, and paid transactions.
9. No diagnosis is required to use accessible trip planning.
10. Automated tests cover locale switching, authorization, review lifecycle, audit history, and accessibility-critical components.

## Delivery sequence

1. Audit current SENSE Experience routes, UI primitives, schemas, tests, and existing localization/accessibility support.
2. Add a small i18n foundation (Arabic/English, RTL/LTR, locale persistence) and tests.
3. Run an accessibility audit on the highest-traffic visitor and provider journeys; fix structural issues before adding badges.
4. Define provider listing and improvement-request contracts; add authorization and audit tests.
5. Add evidence-backed accessibility facts and provider growth missions.
6. Add achievements only after the underlying workflows and verification rules exist.
7. Validate with disabled users and local providers before any production rollout.

## Safety and release gates

- No production database migration, real provider-data import, public badge claims, booking/payment activation, or automatic publishing is authorized by this proposal.
- Keep new work on a feature branch and open a reviewable pull request.
- Require typecheck, unit tests, build, and targeted accessibility/i18n tests before calling a change ready.


## Repository audit findings (2026-12-20)

The repository already contains an accessibility foundation; this proposal extends it rather than replacing it:

- `docs/shared/ACCESSIBILITY-BASELINE.md` sets WCAG 2.2 AA as the target and defines keyboard, semantic HTML, form, contrast, media, and human-testing expectations.
- `src/accessibility/preferences.ts`, `src/ui/AccessibilityControls.tsx`, and `src/accessibility.css` provide local display preferences (font scale, contrast, reduced motion, and simplified reading).
- `src/ui/AccessPlanner.tsx`, `src/inclusive-tourism.css`, and accessibility tests already exist.
- The public tourism experience currently declares `dir="rtl"` and Arabic UI text; the audited tree did not reveal a general localization/i18n resource system or language-switching implementation.
- The public experience model already distinguishes access status (`unverified`, `community_review`, `verified`) for experiences. The next step is to make access facts granular, evidence-backed, and consistently presented, not to add a second unverified accessibility badge.
- Provider onboarding and claim/review workflows already exist. Provider growth should build on their ownership, review, and audit boundaries rather than introduce a parallel provider identity system.

This audit is based on repository source inspection, not a live accessibility conformance audit. Existing code is not thereby certified WCAG-conformant.
