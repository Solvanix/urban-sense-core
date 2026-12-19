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
- The reference `TOURISM-PROJECT-PROFILE-REFERENCE.md` states seven equal-weight lenses, but does not define the exact seven lens identifiers and question-to-lens mapping in the code inspected here.

**Blocker:** do not silently convert the existing five ratings and two binary proxies into seven scored lenses, or preserve the current percentage as if it were the documented method. First reconcile the questionnaire source, the seven lens definitions, and the existing UI fields with the product owner and field evidence. Until then, persist raw answers/version separately from any recalculated assessment.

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
