# SENSE Rural Passport — implementation inventory and migration blockers

**Status:** source inspection completed against `main` at the time of this audit; no runtime data or production database was accessed. This document is an engineering inventory, not a claim that durable Passport persistence has shipped.

## 1. SENSE Experience database inventory

The dedicated application is `apps/sense-experience`. Its Drizzle schema currently defines eight `sx_*` tables:

- `sx_provider_interest`
- `sx_interest_review_decision`
- `sx_provider_claim`
- `sx_claim_evidence`
- `sx_claim_review_decision`
- `sx_audit_event`
- `sx_reviewer_identity`
- `sx_reviewer_role_assignment`

The migration journal contains four generated MySQL migrations (`0000` through `0003`). They create the interest, reviewer identity/role, and claim/evidence/review/audit foundations. The repository documentation says the claim/evidence migration is generated but has not been applied to a live database. No live database state was inspected, so the applied migration level remains unknown.

The DB adapter requires `SENSE_EXPERIENCE_DATABASE_URL` and explicitly refuses to fall back to Urban-Sense database settings. Keep that boundary.

## 2. Existing Passport behavior

The current `/جواز-المشروع` / `/tourism-readiness` page is `apps/sense-experience/src/ui/TourismReadinessPage.tsx`.

- It loads and saves one browser-local profile under `sense-tourism-profile-v1`.
- It auto-saves after a 700 ms debounce.
- It exports Markdown outputs and a JSON snapshot.
- It does not call the SENSE Experience API, identify a provider owner, persist questionnaire versions, or retain assessment history.
- Its current score formula uses five 0–4 inputs (quality, sustainability, innovation, digital, finance) plus two derived 0-or-3 proxies (evidence present; description and audience present), divided by 28. This is **not equivalent** to the documented seven equal-weight 0–4 readiness lenses.
- The reference `TOURISM-PROJECT-PROFILE-REFERENCE.md` and saved questionnaire `مرجع-الاستبيان-السياحي-للهاتف.txt` explicitly define the seven lens names and 0–4 scale. The source mapping is recoverable without inventing categories.

**Resolved methodology mapping:**

| Canonical lens | Existing UI field / source mapping | Score |
|---|---|---|
| `visitor_quality` — الجودة ورضا الزوار | `quality`; operating quality and visitor feedback | 0–4 |
| `sustainability` — الاستدامة وتقليل الأثر | `sustainability`; energy, water, waste, local sourcing and protection practices | 0–4 |
| `innovation` — الابتكار | `innovation`; new experience/product, problem solved, feasibility evidence and expected impact | 0–4 |
| `digital_marketing` — الوصول الرقمي والتسويق | `digital`; website, social channels, tourism portals and digital contact/booking information | 0–4 |
| `financial_model` — النموذج المالي | `finance`; demand evidence, revenue sources, costs, sustainability/break-even and risks | 0–4 |
| `reviewable_evidence` — الأدلة القابلة للمراجعة | `evidence`; evidence quality and inspectable sources, records, procedures and permissions | 0–4 |
| `experience_audience_clarity` — وضوح التجربة والجمهور | description + audience + services + visitor journey; assessed as one 0–4 lens, not a binary completeness proxy | 0–4 |

The questionnaire defines 0 = absent/unknown, 1 = idea or initial description, 2 = partial practice/limited evidence, 3 = clear explainable and demonstrable practice, 4 = documented, repeatable and improvable practice. The seven scores are equally weighted: `round(sum(scores) / 28 * 100)`. Source bands: 0–34%, 35–59%, 60–79%, and 80–100%; the highest band means strong readiness for review, not automatic publication.

**Implementation correction:** replace five ratings plus two binary 0/3 proxies with seven explicit 0–4 fields. Preserve legacy fields during import; never translate the old percentage into the new score. `experience_audience_clarity` needs an assessor rubric and cannot be inferred only from two non-empty text fields. Safety, permissions, accessibility facts, privacy consent and media rights remain critical gates separate from the score.

## 3. Reusable backend capabilities

The existing SENSE Experience backend already provides:

- provider interest submission and access-code-based status lookup;
- provider claim submission, evidence references, and reviewer decisions;
- server-side `reviewerProcedure` and `administratorProcedure` checks;
- a reviewer identity/role store and audit events;
- MySQL adapters for interest, claim/evidence, and reviewer identity.

Important gaps and boundaries:

- The generic context factory defaults the claim store to an in-memory adapter; production wiring must be verified before treating claim evidence as durable.
- The reviewer resolver is deliberately rejecting by default until an independent OIDC identity provider is configured.
- The runtime readiness gate requires the dedicated database, explicit real-data approval, independent reviewer OIDC, and an active reviewer.
- Provider interest is not the full Passport profile. It is a short intake record and access-code workflow.

## 4. Existing destination and content identifiers

The repository already has stable string IDs in JSON content, for example:

- Routes: `route-al-eizariya-crafts`, `route-al-eizariya-memory`.
- Destination reference: `destination-al-eizariya`.
- Story references: `story-hands-that-remember`, `story-al-eizariya-main`, and `story-olive-to-cave`.
- Experience: `al-eizariya-listening-walk`.

The route JSON links to story/product IDs. The story and experience examples are explicitly drafts/prototypes or need review; IDs must be preserved, not reissued, and their publication state must not be inferred from their presence in the repository.

## 5. SENSE Market / sense-hub boundary

The separate `Solvanix/sense-hub` repository currently has a Drizzle schema with `users` and `providerDrafts`. `providerDrafts` stores an owner ID, consent flags, and JSON draft content. The inspected schema does not define a canonical product catalogue, order lifecycle, or payment tables.

The urban-sense-core portable entity contract defines product/merchant/artisan shapes and stable string IDs, but that contract is not proof of a live commerce API or production catalogue. Keep the databases separate; map actual product records and API behavior before linking them to providers or experiences.

## 6. Safe first implementation sequence

1. Freeze the current browser-local profile format as an importable legacy draft; do not overwrite it during rollout.
2. Agree and version the exact seven-lens questionnaire, question mapping, consent wording, and critical gates. Keep raw answers distinct from assessor scores.
3. Define a provider ownership mechanism for the Passport (independent authenticated account or a securely issued, scoped access credential); do not treat a public reference alone as authorization.
4. Add dedicated SENSE Experience tables for questionnaire version, profile draft, immutable assessment history, gap actions, and consent/publication decisions only after schema and privacy review.
5. Add owner-scoped server procedures and reviewer procedures with server-side authorization, audit events, and privacy tests.
6. Add an explicit migration/import path from `sense-tourism-profile-v1` with preview, validation, and user confirmation.
7. Run generated migration and integration tests against an isolated disposable MySQL database. Do not apply to production in this task.
8. Only then connect the Passport UI and build the Data Studio queue/progress views.

## 7. Verification boundary

Inspected repository source and migration files only. No production credentials, database, provider records, external publishing, payment, booking, or deployment were accessed or changed. This audit does not assert that any migration has run in a deployed environment.


## 8. First durable Passport backend slice (implemented on this branch)

A first server-side persistence foundation has now been added on this feature branch:

- `sx_project_passport`: one draft per existing provider-interest record, linked by FK, with questionnaire version, JSON answers and an explicit `consent_data_processing='granted'` value.
- `sx_passport_assessment`: append-only assessment snapshots with the seven individual scores, questionnaire version, server-calculated integer score and timestamp.
- Migration: `0004_durable_rural_passport.sql`, registered in Drizzle's migration journal. It is generated/committed as source only; it has **not** been applied to any database.
- Owner access: API calls require the existing provider-interest reference plus its one-time secret access code. The server verifies the access code against the stored hash before reading or writing a Passport.
- API: `projectPassport.getMine`, `saveDraft`, and `recordAssessment`. Score validation is server-side and requires seven integer scores from 0 through 4. The score is calculated server-side as `round(sum / 28 * 100)`.
- Tests added for owner credential enforcement, private contact-field exclusion, seven-lens validation and append-only assessment history.

## 9. Remaining integration and safety gates

- The current browser page is **not yet connected** to these API procedures. It continues to use `localStorage`; no user profile has been uploaded.
- The existing provider-interest receipt/access-code flow is the initial owner credential. A production rollout still needs a considered credential recovery/rotation policy and clear UI consent before transmitting draft data.
- Gap actions, critical gates, reviewer-assigned assessments, publication consent, evidence uploads and Data Studio screens are not implemented by this backend slice.
- The migration and tests have not been executed in this environment; CI results must be checked before treating the code as validated.
- Do not enable real-data intake or apply migration `0004` until isolated MySQL migration/integration tests, backup/rollback review, OIDC reviewer readiness and explicit consent UX are verified.
