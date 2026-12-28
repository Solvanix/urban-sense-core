# SENSE Experience UX Current-State Audit

Audit date: 2026-12-21
Branch: `feat/sense-destination-ops-dashboard`
Scope: source-level inspection of the current SENSE Experience app entry point, stylesheets, package manifest and README. This is not a rendered browser usability test.

## 1. Existing foundations found

The application already has meaningful accessibility and responsive foundations. Preserve and test them before introducing replacements.

| Area | Evidence in repository | Current assessment |
|---|---|---|
| App composition | `src/main.tsx` imports global, accessibility and inclusive-tourism styles; routes to multiple product surfaces | Multiple experience surfaces already coexist in one app; avoid broad CSS regressions |
| Accessibility controls | `src/ui/AccessibilityControls.tsx` is imported globally | User-facing accessibility controls exist; inspect implementation and test all settings |
| Skip navigation | `accessibility.css` defines a visible-on-focus skip link | Positive baseline; verify target IDs on every route |
| Keyboard focus | `:focus-visible` has a prominent outline | Positive baseline; verify contrast and no clipping |
| Reduced motion | `data-sense-motion="reduced"` and `prefers-reduced-motion: reduce` disable animation/transition | Preserve; verify no content depends on animation |
| Text scaling | CSS supports large and extra-large font scale attributes | Verify layout at both settings and 200% browser zoom |
| High contrast | CSS includes a high-contrast mode | Audit all component states, charts, borders and images; current rules may not cover every surface |
| Simple reading | CSS supports a simple-reading mode with increased line height and constrained paragraph width | Verify Arabic and mixed RTL/LTR text |
| Responsive layout | Existing styles include breakpoints around 900px and 600px | These are stylesheet-specific; test real route layouts at narrow widths |
| RTL | Product copy and CSS are Arabic-first with RTL assumptions in places | Verify direction per component; avoid relying on global direction for mixed English/data tables |
| UI composition | Multiple page-specific styles and class systems in `styles.css` and `accessibility.css` | No evidence yet of a formally extracted, typed shared component library |

## 2. Important architecture observation

The app currently imports a large global stylesheet (`src/styles.css`) and a separate accessibility stylesheet (`src/accessibility.css`). There are repeated class names such as `.studio-form`, `.studio-actions`, and `.studio-preview` across distinct page compositions. This can cause unintended style coupling as new products are added.

Do not globally rename or consolidate these classes without a route-by-route visual regression plan. Prefer namespaced component styles or CSS Modules for new shared components.

## 3. Product routes already present

The router in `src/main.tsx` composes:
- Tourism public site
- Destination operations dashboard
- Market test workbench
- Marketing plan workbench
- Provider onboarding and reviewer queue
- Experience studio
- Access planner
- Claim registry
- Tourism readiness, launchpad and campaign lab
- Ecosystem atlas

This means the design system must support multiple task densities: visitor discovery, partner onboarding, evidence review, planning forms, analytics and administrative tables. A single visual density or navigation pattern will not fit every route.

## 4. Immediate design-system implementation rules

1. Keep current accessibility controls and treat them as a regression baseline.
2. Inspect the existing logo, colors, font loading, global direction and component styles before defining final tokens.
3. Avoid a new dependency unless an existing package cannot meet the need.
4. Build new primitives in isolation and test them before migrating existing screens.
5. Scope styles by component or CSS module; avoid broad global selectors.
6. Ensure cards, galleries, tabs, accordions and nested-scroll panels work with touch, keyboard and screen readers.
7. Make reduced-motion behavior first-class; never delay essential information for timed reveals.
8. Provide text alternatives and captions for visual storytelling.
9. Keep product-specific composition separate for Tourism, Store, AI Agent and Admin.
10. Treat all screenshots and third-party images as references unless rights are documented.

## 5. Next source inspections

- [ ] Read `AccessibilityControls.tsx` and test each setting.
- [ ] Inspect font declarations and brand/logo assets.
- [ ] Inventory repeated buttons, cards, dialogs, tabs and form controls.
- [ ] Inspect Store repository/app separately; do not assume its UI or data architecture matches SENSE Experience.
- [ ] Run route-level browser tests at mobile and desktop widths.
- [ ] Add automated accessibility checks to CI where compatible with the current stack.
- [ ] Define tokens only after confirming the authoritative SENSE brand assets.

## 6. Audit boundary

This file documents source-level evidence only. It does not certify WCAG conformance, usability, production readiness, or cross-device behavior. Those require automated checks and real rendered/manual tests.
