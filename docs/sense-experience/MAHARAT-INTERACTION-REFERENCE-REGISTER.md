# Maharat Interaction Reference Register

Status: **partial observation log; not an exhaustive course audit**.
Purpose: preserve useful UI/UX and visual-learning patterns for SENSE product design.
Important: screenshots and observed platform assets are reference material only. Their copyright/license status is unknown; do not copy or publish them in SENSE without permission.

## Evidence labels

- **Observed in supplied screenshots:** directly visible in user-provided screenshots.
- **Reported from browser interaction:** described in the prior interaction report; retain as provisional until repeatable browser evidence or capture is attached.
- **Not verified:** do not design against this as a confirmed behavior until tested.

## Observed patterns

| Pattern | Evidence | Design lesson | Candidate SENSE use | Risks / acceptance checks |
|---|---|---|---|---|
| Category tabs beside a content panel and image | Observed in supplied screenshots | A selected category can coordinate explanatory copy with a visual | Tourism impact explainer; sustainability and technology content | Selected state must be obvious; test all tabs and RTL order |
| Content panel with its own scrollbar | Observed in supplied screenshots | A card can contain more information than fits in its visible area | Place detail, maker story, evidence panel | Do not hide important content; show scroll affordance; test nested scrolling on mobile |
| Image and text paired in a wide panel | Observed in supplied screenshots | Visual and explanatory content should be treated as one information unit | Destination story, product origin/story | Responsive layout must stack without losing the relationship |
| Video thumbnail with play control | Observed in supplied screenshots | Video should be an intentional user action with clear playback affordance | Short destination story or product demonstration | Captions, transcript, controls, loading/error state |
| Multiple category panels | Observed in supplied screenshots | Complex concepts can be decomposed into named views | Destination impact dashboard and visitor education | Avoid overwhelming navigation; keep labels concise |

## Additional patterns reported during prior browser review

These were described in the previous inspection report, but the underlying run did not produce a complete verified capture set. Re-test before treating the behavior or item count as final.

| Reported item | Potential design value | Verification still required |
|---|---|---|
| Image selection opens a text card | Image-led discovery | Confirm all images, text completion, and panel state |
| Synchronized image and text changes | Cohesive storytelling | Verify timing, transition, and whether content loads progressively |
| Multi-slide image gallery | Guided visual sequence | Visit every slide and capture its caption/source |
| Flip/reveal learning cards | Short fact reveal | Verify keyboard/touch alternatives and full text |
| Tabs, accordions, nested scroll areas | Progressive disclosure | Open every item and scroll each independent panel to bottom |
| Drag-and-drop learning exercise | Active learning | Perform actual drag/drop; never infer success from reading labels |
| Timed/progressive text appearance | Narrative pacing | Measure actual behavior and ensure skip/reduced-motion access |

## Capture protocol for future course review

For every section and interactive object, record:
1. Module, section, page title, and stable item label.
2. Initial state and selected state.
3. Every image subject, caption, visible source, and sequence position.
4. Exact text revealed, including lower content reached by scrolling inside the panel.
5. Whether text appears progressively, whether images change in sync, and approximate timing only when measured.
6. Controls: next/previous, close, expand/collapse, play/pause, scroll, drag/drop.
7. Mobile behavior, orientation, focus, and whether the interaction is usable without animation.
8. Completion state separately from learning-content review.
9. Evidence reference (screenshot, URL/page, or browser observation note).
10. SENSE adaptation idea and rights/licensing status.

Do not record an interaction as complete if only its title or first viewport was seen. Mark inaccessible items as blocked and retain the reason.

## SENSE adaptation backlog

- [ ] Build a reusable image-to-detail pattern with a clear selected state and mobile drawer alternative.
- [ ] Build an accessible gallery with visible position and captions.
- [ ] Define nested-scroll rules and test on narrow Android screens.
- [ ] Define optional storytelling motion with skip and reduced-motion behavior.
- [ ] Build a source/evidence panel with source, review date, confidence/status, and reviewer visibility rules.
- [ ] Test the same pattern separately in Tourism Experience, Store, and Admin before promoting it to a shared component.
- [ ] Create original/licensed visual assets; do not reuse Maharat images without documented permission.

## Product-specific application

### SENSE Tourism Experience
Use image-led cards for discovery, but make practical facts (location, access, opening status, accessibility, source) immediately reachable. A visual story must not obscure navigation or safety information.

### SENSE Store
Use galleries for product angles and details, with maker/story information as a secondary panel. Purchase controls and material/size/delivery facts must remain visible and easy to reach; do not use a flip-card for essential buying information.

### Admin and internal tools
Use tabs and expandable evidence panels for dense records, but keep status, owner, next action, and audit history visible. Do not bury approval or destructive controls inside an animation.

### AI Tourism Agent
Use image cards as optional recommendations connected to editable itinerary items. Keep the conversational explanation, factual sources, and user controls synchronized; no automatic booking or purchase.

## Current boundary

This register records design hypotheses and partial observations. It does not certify the Maharat course as exhaustively reviewed, and it does not state that any SENSE component has been implemented from these patterns. Implementation requires a separate issue/PR, tests, and review.
