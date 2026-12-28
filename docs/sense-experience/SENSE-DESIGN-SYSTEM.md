# SENSE Workspace Design System · v0.1

## Operational product surfaces

This original SENSE implementation applies to Business Management, Marketing 360°, Market Test, Destination Operations and the provider readiness panel. Public tourism discovery interfaces retain their own visual narrative. No claim of completed storefront or marketplace integration is made.

- Semantic palette: neutral paper, white surfaces, deep SENSE green, amber only for genuine cautions; contrast mode remains available.
- Thin borders, purposeful 6px corners, no decoration-only shadows; shadows are reserved for floating accessibility controls or actual overlays.
- Typography by purpose: substantive title, compact supporting text, readable 44px controls, explicit scope. A shared RTL metric group prioritizes one decision-relevant figure, followed by fewer secondary figures; distinct numeric glyph widths are normalized with tabular numerals and bidi isolation. No synthetic dashboard counts.
- Use the real period when known. The Marketing tool allows an optional start/end date, validates their order, and labels an incomplete period explicitly. Other indicators describe the actual local data scope instead of inventing dates. Values from entry forms are not audited financial facts or analytics.
- Do not rely on color for a status; maintain the descriptive wording, keyboard focus, reduced motion and small-screen handling. Keep the official SENSE brand and public product visuals separate from operation-specific typography.

## File handling pattern

ProviderFileWorkspace offers **local-only file reading** for non-sensitive test materials, not uploading or validation. Drag feedback and keyboard-native file selection, explicit allowed formats and size/count, real per-file browser progress, ETA only when measured sufficiently, name/type/size and local image thumbnail, independent errors, removal, cancellation and retry from the beginning. Reading does not change the provider plan or review packet and is not a malware scan, rights check, or endorsement. The file stays in browser memory only until removal/reset/navigation. No remote requests, persistent file storage or claims of server acknowledgement.

If remote upload is later implemented: use transport-reported bytes and confirmed server completion (including separate processing state); use real server-supported resumable upload tokens before saying resume; show independent cancel/retry per file, distinguish rejected from paused, and validate MIME, size, rights, access, malware, storage retention, and publication permissions. Never show invented percent/ETA or success.

## Reference and attribution

Design inspirations reviewed from Hamza Jilani / Plexable on Facebook: [dashboard design principles](https://www.facebook.com/reel/2226766971526613/) and [file interaction principles](https://www.facebook.com/reel/1203591608905939/). General principles adapted into an original SENSE implementation, not a copy of example interfaces, video or assets.

## Verification

CI runs original provider browser tests, unit tests, TypeScript build, and a dedicated isolated preview browser check covering hierarchy, tabular digits, live values, period, local file success and independent rejection, mobile width, and the four included workspaces. Public release still requires accessibility and operational review, field evidence for tourism records, authorization and backend security.

## Motion and feedback across products

[Motion UI Interface, small interaction examples](https://www.facebook.com/reel/1458912596365958/) is a third design reference. The SENSE Routes guide and passport use original short transition curves keyed to real add/remove actions, a visible confirmation with exact count and destination, and reduced-motion alternatives in draft PR #94. Prefer this pattern for later commerce carts and submissions; use it only after confirmed local or server state, not just button press. Gesture actions must retain a button equivalent; do not animate every list or notification by default.
