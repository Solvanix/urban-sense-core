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


## 10. Mandatory responsive, inclusion and disability-first design gates

These are release gates, not optional enhancements. Apply them to every product surface and every new component.

### Responsive: phone and desktop are first-class
- Design and test narrow phones first for visitor-facing Tourism and Store journeys, then validate tablet and desktop layouts; operator dashboards must also be efficient on desktop and remain usable on phones.
- Do not merely shrink a desktop layout. Reconsider information hierarchy, navigation, tables, filters, galleries, forms, and primary actions at each viewport.
- Test at minimum 320px, 360px, 390px, 768px, 1024px and 1440px widths, plus portrait/landscape where relevant. Include 200% zoom and text enlargement.
- Avoid horizontal page scrolling. Where wide tables are unavoidable, provide a clearly labelled responsive alternative or deliberate contained scrolling with an accessible way to inspect all columns.
- Test real Arabic RTL, mixed Arabic/English, numerals, currency, dates, long names, validation errors, and translated/expanded text.
- Record screenshots and test outcomes per route and viewport. A component is not responsive merely because its CSS contains a media query.

### Disability inclusion and accessibility
- Treat people with disabilities as primary users and co-design partners, not as an edge case. Include users with visual, hearing, mobility/dexterity, cognitive, learning, and communication disabilities in research and usability testing where possible.
- Target WCAG 2.2 AA as a baseline, while recognizing that automated checks alone cannot certify accessibility.
- Support keyboard-only operation, visible focus, screen readers, semantic headings/landmarks, accessible names, logical focus order, and no keyboard traps.
- Provide captions and transcripts for meaningful video/audio; do not rely on sound, color, animation, or images alone to convey meaning.
- Provide meaningful alt text for informative images and empty alt text for decorative images. Provide text equivalents for maps, charts, diagrams, and route information.
- Ensure sufficient contrast, scalable text, reflow, generous touch targets, clear error recovery, plain language, and predictable navigation.
- Respect reduced-motion preferences. Essential information must never depend on timed reveals, hover-only interactions, drag-only activities, or gestures without an equivalent control.
- Offer alternatives to drag-and-drop (keyboard-operable select/move controls or equivalent buttons), and alternatives to complex maps (step-by-step text directions and accessible place lists).
- Do not assume a disability, diagnosis, assistive device, or support need. Allow users to choose preferences without forcing disclosure of sensitive information.
- Tourism-specific: surface step-free access, gradients/steps, accessible toilets, seating/rest points, sensory considerations, transport accessibility and contact/verification status only when supported by reliable evidence. Never label a place "accessible" based on assumption.
- Store-specific: make product selection, cart, checkout, delivery and returns operable without precision gestures; clearly expose variant names, prices and errors to assistive technologies.

### Competitor and market differentiation — mandatory for every product
Before approving a product concept, feature set, or major redesign, prepare a dated competitor landscape with three distinct comparison groups:
1. Global competitors and global category leaders.
2. Regional competitors serving the relevant Middle East / Arab / neighboring markets.
3. Local competitors serving Palestine and the actual target locality/segment.

Do not collapse these groups into one list. Competitors differ by geography, purchasing power, regulation, language, logistics, accessibility, trust, payment methods, and operating context.

For each competitor, record:
- Product/company and exact product category (platform, destination app, OTA, marketplace, store, SaaS/admin tool, AI planner, etc.).
- Market served, target users, platforms/devices, languages and accessibility claims/evidence.
- Core user journeys and features; pricing/revenue model where public.
- Strengths, weaknesses, user feedback and evidence links with access dates.
- Distribution, partnerships, integrations, content supply and operational model where verifiable.
- What is a common category convention, what is a differentiator, and what is absent or underserved.
- Whether the evidence is observed, company-claimed, independently reviewed, or inferred.

Then create a SENSE comparison matrix:
- **Category baseline:** capabilities users reasonably expect from competent products in this category.
- **Parity requirements:** baseline capabilities SENSE must meet before launch.
- **Differentiation:** capabilities grounded in SENSE's actual assets, local context, verified data, partnerships or original workflow.
- **Deliberate exclusions:** features not worth building now, with rationale.
- **Evidence gaps:** assumptions requiring interviews, tests or market validation.

Do not claim SENSE is unique, better, first, or market-leading without comparative evidence. Do not copy competitor interfaces, text, code, branding or protected assets. Use competitor research to understand user expectations and unmet needs, not to imitate.

### Required product-specific comparison
- Tourism platform / destination app: compare global destination discovery and itinerary products, regional destination platforms and tour operators, and Palestinian/local tourism discovery, guide, booking and information services. Include accessibility and on-the-ground accuracy.
- Store / marketplace: compare global ecommerce and craft marketplaces, regional commerce and delivery/payment models, and Palestinian stores/marketplaces. Evaluate trust, product provenance, payment, fulfillment, returns and mobile checkout.
- AI tourism agent: compare global AI trip planners and travel assistants, regional language-aware services, and local information/guide channels. Evaluate source quality, Arabic support, controllability, privacy and safe action boundaries.
- Admin / SaaS / internal tools: compare global workflow and destination-management products, regional business/municipal systems, and locally used tools. Evaluate roles, auditability, localization, integration, cost and maintainability.

### Design review record required for each major release
- Product and user journey.
- Phone, tablet and desktop evidence.
- Disability/accessibility scenarios and test evidence.
- Global / regional / local competitor comparison.
- Category baseline, parity, SENSE differentiation, exclusions and evidence gaps.
- Known limitations and remediation owner.
- Explicit approval status; do not treat a design review as a production release approval.
