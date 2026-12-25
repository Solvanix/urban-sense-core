# SENSE Tourism Story Journey — Product & Implementation Record

**Status:** Implemented prototype on a feature branch; not deployed and not a verified public destination guide.
**Product area:** SENSE Experience / visitor journey.
**Pilot lens:** Al-Eizariya, with a reusable destination-content model for Palestine-wide expansion.
**Date:** 2026-12-23

## 1. Product intent

Translate the content-design methods observed in digital learning products into tourism experiences, not courses. SENSE does not issue course certificates or test visitors' knowledge. It turns destination knowledge into a visitor journey that helps people discover, interpret, navigate, participate, and connect with local experiences.

The core principle is: **every media, narrative, or interactive element must serve a stage of the tourism process.**

## 2. Learning-product pattern → tourism alternative

| Reference pattern | SENSE tourism alternative | Visitor value |
|---|---|---|
| Course/program structure | Destination journey with chapters/stops | A coherent visit rather than disconnected content |
| Learning modules | Place-based story chapters | Context tied to a real place |
| Slides/visual lessons | Interactive maps, archival imagery, timelines and scene cards | Visual interpretation |
| Recorded lesson | Documentary episode, visual podcast, audio story or short film | Immersive, accessible storytelling |
| Knowledge quiz | Optional observation prompt, treasure hunt, place-based challenge | Participation without classroom testing |
| Final exam | Journey completion, reflection, or visit feedback | Personal memory and useful feedback |
| Course PDF guide | Interactive itinerary and downloadable/offline visitor guide | Practical preparation |
| Course progression | Journey progress and visited-place memory | Orientation, not academic assessment |
| Certificate | Optional digital memory, badge or shareable journey card | Recognition without implying qualification |

## 3. Visitor journey lifecycle

1. **Inspiration:** editorial story, short film, creator content and destination campaign.
2. **Discovery:** places, stories, experiences, local people and visitor interests.
3. **Planning:** time-aware itinerary, travel constraints, language, group needs and verified access details.
4. **Arrival:** orientation, wayfinding, parking/transport information and offline fallback.
5. **Exploration:** story chapters, media, observation prompts, route context and optional challenges.
6. **Participation:** local hosts, workshops, crafts, food, events and responsible commerce, subject to provider consent and verified availability.
7. **After-visit:** feedback, personal memory, recommendations, referrals and return-visit inspiration.

## 4. Experience content model

A reusable story chapter should support:
- Chapter identity, title, short editorial hook and destination/place references.
- Visitor intent and the tourism lifecycle stage it serves.
- Narrative text with source/provenance and editorial review status.
- Media slots: documentary video, visual-podcast episode, audio narration, photo essay, 360/VR/AR scene, archival material.
- Captions, transcript, audio description, alt text and language variants.
- Interactive prompt or optional challenge (never a compulsory academic quiz).
- Place/route links, estimated duration, access details and offline content package.
- Local provider/host call-to-action with consent, commercial terms and availability state.
- Content rights, contributor credits, review date, correction and takedown workflow.

## 5. Prototype implemented

The current feature branch adds an interactive Al-Eizariya story-journey prototype:
- Four chapters: pre-arrival, Saint Lazarus story stop, connected heritage layers, and local people/experiences.
- Three visitor modes: story-led (narrative first), interactive discovery (mission first), and calm-paced exploration (flexible, no-pressure progress).
- Chapter navigation, progress, optional reflection and previous/next actions.
- No user account, no backend writes, no analytics, no personal-data collection and no server persistence.
- Arabic RTL content, responsive layouts, visible focus states and reduced-motion support.
- Explicit warnings that destination descriptions, access, operating hours, prices, route feasibility and provider availability need field verification.

## 6. Product boundaries and truthfulness

- This is not a course, LMS, certification or assessment product.
- A challenge is an invitation to observe or participate; it is not a scored exam.
- A chapter progress indicator is not proof that a person visited a physical place.
- No booking, payment, ticketing, directions, live location or provider availability is implemented in this prototype.
- No claim of verified accessibility or WCAG conformance is made. Continue manual keyboard, screen-reader, contrast, zoom and disability-led usability testing.
- All story facts require source attribution and local review. Community stories, images, audio and video require consent and rights clearance.
- Illustrative media must not be mistaken for actual documentary evidence of a specific site.

## 7. Accessibility and inclusion requirements

- Mobile-first and desktop-responsive.
- Arabic RTL; future language variants must use correct LTR/RTL layout per language.
- Keyboard-operable navigation and visible focus.
- Announced progress and chapter changes; no color-only status.
- Captions/transcripts and audio description for media; text alternative for audio-only storytelling.
- Adjustable text, sufficient contrast, reduced-motion support and non-visual alternatives to visual challenges.
- Access information is structured by feature and evidence, never a single unsupported “accessible” label.
- Offer low-walking, quiet, sensory-aware and companion-friendly alternatives where evidence supports them.

## 8. Next implementation gates

1. Replace illustrative media with rights-cleared destination assets and actual documentary episodes.
2. Build structured editorial CMS fields for story chapters, media, provenance, rights, languages and review state.
3. Connect chapter place references to the verified destination place registry and route engine.
4. Add offline content bundles and low-bandwidth media delivery.
5. Add consent-based local experiences, provider enquiry and confirmed booking integrations only after legal and commercial readiness.
6. Add privacy-preserving measurement for content engagement, journey progression and conversion, with clear event definitions.
7. Run mobile/desktop, keyboard, screen-reader, reduced-motion and disability-led usability tests.

## 9. Evidence and provenance

The initial product insight was derived from the user's review of DS21/DSMM21 product presentation and their explicit clarification that SENSE's goal is a creative tourism alternative to every relevant part of the learning-product process. This document records the transfer principle, not a claim about the Academy's independently verified educational quality or accreditation.

## 10. Change log

- 2026-12-23: First interactive prototype and product record added. Four chapters and visitor modes are illustrative; field verification, production media, provider consent and deployment remain pending.
