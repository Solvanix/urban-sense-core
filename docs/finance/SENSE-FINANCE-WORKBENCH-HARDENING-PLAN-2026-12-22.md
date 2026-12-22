# SENSE Finance Workbench — Hardening Plan

**Date:** 2026-12-22  
**Status:** Engineering proposal based on the existing BusinessManagementWorkbench and businessManagement calculation module.  
**Scope:** Planning and operational finance for SENSE internal use. This document does not claim accounting, invoicing, tax, banking, payment, or production functionality.

## 1. Verified starting point

The inspected implementation on `feat/sense-destination-ops-dashboard` contains:

- `apps/sense-experience/src/ui/BusinessManagementWorkbench.tsx`: a React planning workspace for business plans, governance, outsourcing, funding lines, budgets, cash position, monthly income/costs, and digital transformation entries.
- `apps/sense-experience/src/businessManagement.ts`: pure calculations for planned/actual costs, budget variance, requested/approved/received funding, monthly operating result, monthly burn, and estimated cash runway.
- `apps/sense-experience/src/ui/BusinessManagementWorkbench.tsx` persists plans through `safeJsonStorage` to browser local storage and exports JSON.
- The UI explicitly describes itself as local planning only; it is not an accounting system, funding application, contract, or live integration.
- The inspected `apps/sense-experience/drizzle/schema.ts` contains provider-interest, provider-claim, reviewer, and audit tables. It does not show finance tables in the inspected file.

These are the verified boundaries of the current implementation. No production database, accounting integration, or multi-user finance workflow was verified.

## 2. Product boundary

SENSE Finance should initially be an internal planning and control module, not a general ledger.

### In scope for the first reliable release

1. Product/project budgets with named currency and reporting period.
2. Budget lines linked to a project, work package, owner role, purpose, and approval state.
3. Separate financial states: planned, committed, invoiced, paid, and forecast.
4. Funding pipeline with distinct statuses: idea, requested, approved, received, declined, and closed.
5. Actual income and expense records supported by a source reference and evidence attachment/reference.
6. Monthly cash-flow forecast with opening balance, dated inflows/outflows, and closing balance.
7. Variance reporting and a traceable change history.
8. Exportable reports that identify period, currency, data completeness, and whether figures are actual or forecast.

### Explicitly out of scope until separately designed and validated

- Double-entry bookkeeping or statutory accounting.
- Tax/VAT calculation or filing.
- Invoice issuance, payroll, bank feeds, card processing, or payment execution.
- Loan, grant, or investment applications submitted automatically.
- Automatic recognition of grants or approved funding as cash received.
- AI approval of transactions, budgets, or financial reports.

## 3. Required financial distinctions

Do not collapse these values into one amount:

| Concept | Meaning |
|---|---|
| Planned | Approved or proposed budget allocation for a defined period; show its approval state. |
| Committed | Purchase/order/contract obligation not necessarily invoiced or paid. |
| Invoiced | Amount supported by an invoice or supplier claim. |
| Paid | Amount with payment evidence and payment date. |
| Forecast | Expected future amount with assumption, owner, confidence, and review date. |
| Funding requested | Application or request submitted; not cash. |
| Funding approved | Formal approval; not cash until received. |
| Funding received | Cash actually received, supported by receipt/bank evidence. |
| Revenue earned | Recognized business income under an explicitly chosen policy; not automatically equal to cash received. |

The current calculator has only planned and actual budget amounts. Before extending its formulas, define whether existing `actual` means paid, incurred, or entered actual. Do not silently reinterpret historical local JSON.

## 4. Proposed domain model (design only; no migration created)

Prefer explicit, auditable records with stable IDs and organization/product/project scope.

- `finance_period`: organization, period start/end, reporting currency, status.
- `finance_budget`: project/product, period, owner role, approval state, version.
- `finance_budget_line`: category, work package, purpose, planned amount, currency.
- `finance_commitment`: supplier/reference, date, amount, currency, status, source.
- `finance_document_reference`: document type, storage reference, checksum, uploaded-by, timestamp, access policy.
- `finance_transaction`: income/expense, amount, currency, occurred-at, due-at, paid-at, status, counterparty reference, project and budget-line links.
- `finance_funding`: funder/source, requested/approved/received amounts, dates, status, restrictions, evidence references.
- `finance_forecast_item`: period, inflow/outflow, amount, assumptions, confidence, owner, review date.
- `finance_approval`: target record, requested action, actor, decision, reason, timestamp.
- `finance_audit_event`: actor, action, target, timestamp, before/after reference, correlation ID.

This model is a proposal only. Reuse existing platform identity and audit conventions only after verifying the runtime and authorization model. Do not create finance tables until schema ownership, migration history, and deployment process are reviewed.

## 5. Workflow and controls

### Budget lifecycle

`draft -> submitted_for_review -> approved | changes_requested | rejected -> active -> closed`

- Editing an approved budget creates a new version or a controlled change request.
- The creator cannot approve their own budget when separation of duties is required.
- Every approval records actor, role, decision, reason, and timestamp.
- Budget revisions preserve the previous approved version.

### Expense lifecycle

`draft -> submitted -> reviewed -> approved -> committed -> invoiced -> partially_paid | paid -> reconciled`

The implementation may use a simpler subset initially, but must not imply that a draft or approved expense has been paid.

### Funding lifecycle

`idea -> requested -> approved -> partially_received -> received`, with `declined` and `closed` terminal alternatives.

Approved funding remains separate from received cash.

## 6. Data quality and calculation rules

- Every monetary record has an ISO currency code; do not sum unlike currencies.
- Define exchange-rate source, rate date, and conversion policy before consolidated multi-currency reporting.
- Store decimal monetary values with fixed precision; avoid floating-point arithmetic for persisted financial amounts.
- Validate finite, non-negative amounts where the domain requires them; support explicit credits/refunds through typed transaction direction rather than negative-value ambiguity.
- Define period boundaries and timezone.
- Calculate cash runway only when cash balance and monthly net burn use the same currency and compatible periods.
- If net burn is zero or positive cash generation exists, show “not burning cash” rather than an infinite or misleading runway.
- Reconcile opening balance + actual inflows - actual outflows = closing balance.
- Forecast and actual figures must be visually and semantically distinct.
- Missing evidence remains missing; do not fabricate supplier, grant, invoice, or bank references.

## 7. Security, privacy, and accessibility

- Enforce organization/project/role authorization on the server for every read and write.
- Never rely on hidden UI controls as authorization.
- Keep financial documents private; use short-lived authorized access and audit downloads.
- Do not place bank details, personal identifiers, or secrets in analytics or application logs.
- Record who created, changed, approved, exported, or deleted a financial record.
- Provide keyboard operation, visible focus, semantic labels, screen-reader status announcements, responsive mobile layouts, RTL/LTR support, adequate contrast, and reduced-motion support.
- Provide accessible alternatives to charts and color-only status indicators.
- Do not claim WCAG conformance without a documented test process and results.

## 8. Migration from the current local planner

1. Keep the existing local planner usable while the server-backed workflow is designed.
2. Add an explicit export/import version check; validate JSON shape and reject malformed or unsupported versions.
3. Show a preview before importing, including record counts, currency gaps, duplicate IDs, and unmapped fields.
4. Never silently upload local plans or treat them as approved financial records.
5. Require an authenticated user to choose the destination organization/project and confirm the import.
6. Preserve the original export as an immutable source reference where policy permits.
7. Mark imported values as user-entered/unverified until reviewed.
8. Provide rollback or a compensating action for failed imports.

## 9. Implementation sequence and acceptance criteria

### Slice A — Correct semantics in the current local module

- Rename or annotate the current `actual` field so its meaning is explicit.
- Add currency and reporting-period fields to new plans.
- Show planned, entered-actual, requested, approved, and received amounts separately.
- Add calculation tests for zero burn, negative inputs, invalid numbers, and funding-state separation.
- Preserve backward compatibility for existing local JSON or provide a tested migration path.
- Keep every save/export message explicit that data is local.

### Slice B — Server-side foundation

- Confirm production runtime, database injection, migration journal, and role middleware.
- Define organization/project ownership and permission matrix.
- Add schema only after migration review and tests.
- Add server procedures with validation, authorization, audit events, and idempotency where needed.
- Test unauthorized access, cross-organization access, duplicate submissions, and concurrent budget edits.

### Slice C — Cash-flow and reporting

- Add dated actual and forecast cash events.
- Add opening/closing balance reconciliation.
- Add monthly variance report and CSV/JSON export.
- Add accessible tabular alternatives for every visualization.
- Test multi-currency rejection/conversion policy and date boundaries.

### Slice D — Integrations

- Integrate external accounting or ERP systems only through documented adapters and explicit data contracts.
- Keep SENSE as owner of product/project identity and approval policy.
- Do not make Odoo, Shopify, or any vendor the mandatory source of truth by assumption.
- Test retries, duplicate webhooks, partial failures, reconciliation, and disconnection.

## 10. Immediate engineering tasks

- [ ] Inspect all callers/routes that expose BusinessManagementWorkbench and confirm the correct product boundary.
- [ ] Inspect safeJsonStorage behavior, quota/error handling, and existing tests.
- [ ] Add unit tests for calculateBusinessMetrics before changing its semantics.
- [ ] Define currency and period behavior with explicit examples.
- [ ] Inspect server identity, organization membership, database context, migration journal, and audit conventions.
- [ ] Prepare a separate schema proposal after the above checks.
- [ ] Do not run production migrations or import personal financial records during this work.

## 11. Evidence and limitations

This plan is based on inspection of the existing workbench, calculation module, package scripts, and the inspected Experience schema on the referenced feature branch. It is a design and implementation plan, not evidence that server-side finance, multi-user permissions, accounting, integrations, or production deployment exist.
