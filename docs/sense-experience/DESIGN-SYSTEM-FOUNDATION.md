# SENSE Design System Foundation

Status: **proposed foundation; not yet implemented as a shared component library**.
Scope: SENSE Experience, Store, AI Tourism Agent, and internal operations tools.
Source: product constraints already recorded in this repository plus interaction patterns observed during the Maharat learning-platform review. Maharat is a reference for interaction patterns, not a source of reusable assets or a template to copy.

## 1. Governing principle

Use a coherent SENSE visual language, but do not force every product into one interface. Each product must optimize for its primary user, task, risk, and context of use.

- Reuse tokens and accessible primitives where they genuinely fit.
- Allow product-specific composition, navigation, density, and interaction.
- Prefer task completion and clarity over decorative animation.
- Mobile-first for visitor-facing experiences; responsive desktop workflows for operators.
- Respect reduced-motion preferences and provide non-animated alternatives.
- Never imply verification, availability, booking, payment, or impact without a real authoritative source.

## 2. Product experience profiles

| Product | Primary user and context | UX priorities | Appropriate patterns |
|---|---|---|---|
| SENSE Tourism Experience | Visitor discovering a destination, often on a phone while moving | Fast orientation, trust, accessibility, route clarity | Place cards, map/list toggle, story panels, route steps, source/update labels |
| SENSE Store | Buyer evaluating and purchasing a physical product | Product understanding, confidence, low-friction checkout | Image gallery, product facts, maker/story panel, variants, cart summary, clear delivery/returns |
| AI Tourism Agent | Visitor planning or changing an itinerary | Conversational clarity, controllability, explainability | Chat plus structured itinerary cards, editable constraints, source links, confirmation before external actions |
| Destination/Admin operations | Authorized operator reviewing destination information | Accuracy, traceability, safe changes | Searchable tables, filters, review states, evidence panels, audit history, explicit confirmations |
| Internal workbenches | SENSE team planning market tests, marketing, and operations | Efficient data entry, comparison, accountability | Structured forms, status views, exports, validation and decision logs |

## 3. Interaction patterns to evaluate

The Maharat review surfaced patterns worth evaluating, not copying wholesale:

- Image-to-information cards: selecting an image reveals the related detail panel.
- Synchronized media and copy: image and text change as one meaningful state.
- Nested-scroll panels: the panel has its own scroll region; users must still be able to discover that more content exists.
- Multi-image galleries and slideshows: visible position, explicit next/previous controls, keyboard/touch support.
- Flip/reveal cards: only for short supplementary facts, never for essential information hidden behind an undiscoverable gesture.
- Tabs and category selectors: clear selected state and accessible labels.
- Progressive disclosure: show the key fact first, with details available without losing context.

For every pattern, specify loading, empty, error, selected, disabled, and keyboard/focus states. Do not use timed text reveal when it delays access to essential information; if used for storytelling, provide a skip/reduced-motion path.

## 4. Foundation tokens to define

Before choosing final values, inventory the current app styles and existing brand assets. Do not invent a new brand palette in isolation.

- Color roles: canvas, surface, elevated surface, primary text, muted text, border, action, success, warning, danger, focus.
- Typography: Arabic and Latin font stacks, hierarchy, line height, numerals, long-form reading width.
- Spacing: consistent scale for compact, comfortable, and touch layouts.
- Shape and elevation: card radius, control radius, border and shadow levels.
- Motion: duration/easing tokens, reduced-motion behavior, no motion required for comprehension.
- Breakpoints: narrow phone, wide phone, tablet, desktop; validate actual content rather than targeting device names alone.

## 5. Accessibility and responsive acceptance

- All actions work with keyboard and touch; visible focus is mandatory.
- Images have meaningful alternative text when informative; decorative images are ignored by assistive technology.
- Text contrast meets WCAG 2.2 AA targets; do not encode status by color alone.
- Interactive targets should be comfortably touchable and not crowded.
- Arabic RTL and mixed Arabic/English content are tested, including numbers, prices, dates, and punctuation.
- Layout remains usable at 200% zoom and narrow mobile widths.
- Nested scrolling must not trap the user; provide visible scroll affordance and preserve page-level navigation.
- Respect prefers-reduced-motion; animations never block essential reading.
- Forms expose labels, instructions, validation errors, and recovery.

## 6. Product-specific safeguards

### Tourism
Every place card must distinguish confirmed facts, community-submitted claims, and unverified drafts. Show source and last-reviewed date where available. A route must not imply live access or safety unless verified.

### Store
Do not display unsupported stock, delivery dates, certifications, maker claims, or customer ratings. Product imagery must have documented usage rights. Keep price, variant, shipping, return, and order states explicit.

### AI agent
Separate suggestions from confirmed facts. Show sources for factual recommendations. Ask before booking, purchasing, messaging, or publishing. Allow the user to edit and reject itinerary suggestions.

### Admin
Do not equate local draft state with official verification. Destructive or externally visible actions require confirmation and an audit trail.

## 7. Component inventory and implementation sequence

1. Audit current styles, typography, routing, and existing components before adding duplicates.
2. Define tokens and RTL primitives.
3. Build and test Button, TextField, Select, Badge/Status, Card, Dialog/Drawer, Tabs, Accordion, Gallery, EmptyState, LoadingState, Alert, and DataTable only where current product needs justify them.
4. Add product compositions: PlaceCard/PlaceDetail, ProductCard/ProductGallery, ItineraryStop/ItineraryEditor, ReviewEvidencePanel.
5. Add visual regression, accessibility, responsive, and interaction tests.
6. Migrate one representative screen per product; do not rewrite all products in one unvalidated pass.

## 8. Definition of done

A component is not considered part of the shared system until it has:
- documented purpose and product applicability;
- typed API and examples;
- responsive and RTL behavior;
- keyboard/focus and reduced-motion behavior where relevant;
- loading/empty/error/disabled states as applicable;
- unit or interaction tests;
- visual review at phone and desktop widths;
- no unsupported business claims or unlicensed media.

## 9. Open decisions

- Confirm the authoritative SENSE brand palette, logo variants, and licensed fonts from existing brand assets.
- Identify whether the Store remains a separate application and source of truth; do not merge its database with SENSE Experience by assumption.
- Select the accessibility test participants and assistive technologies for a real usability review.
- Decide which shared primitives can be extracted without coupling product release cycles.

This document is a design and engineering baseline, not evidence that a design system has already been implemented or deployed.
