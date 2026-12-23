# Urban Symbolic City — repository lineage and reuse assessment

**Review date:** 2026-12-23  
**Method:** read-only GitHub metadata, recursive Git trees, selected source/document/license files.  
**Execution boundary:** no local install, build, tests, deployment, production access, or repository mutation outside this documentation branch.

## Executive decision

Do not merge, rename, archive, or treat the two similarly named repositories as interchangeable. The inspected repositories have different GitHub repository IDs, different default-branch tips, different sizes and structures, and different licenses. Their shared naming and overlapping urban/civic language do not establish shared Git ancestry, common ownership, or permission to copy code.

- Urbantana/-symbolic-city is a small, mostly static HTML prototype/presentation repository (32 tree entries at inspected main tip 0c0c29b276a52a3b176804f7ffe71e10b170e9c9, dated 2026-06-01).
- Solvanix/urban_symbolic_city is a larger repository (304 tree entries at inspected main tip b97e7e3255dbd24c003d3c192bdba53c7faffa47, dated 2026-08-15) containing the apps/sense-platform/ React/Express application and related schema, tests, and documentation.

The latter is the stronger technical candidate for further SENSE application review, but this assessment does not certify it as production-ready.

## Evidence and discrepancies

### 1. Urbantana/-symbolic-city

Observed:
- Repository ID 1252089828; default branch main; inspected tree has 32 entries.
- The tree is predominantly index.html, styles.css, script.js, dashboard HTML pages, image assets, and two JSON data files.
- data/config.json points to api.urbantana.com endpoints and enables dev_mode: true, with local JSON fallbacks.
- data/metrics.json contains values such as visitors, bookings, funding, followers, satisfaction, and partner counts. The file contains no visible source, measurement period, collection method, or verification metadata. Treat these as unverified sample/demo values, not operational KPIs or evidence of real activity.
- README.md describes a broader PWA/API/IoT/municipal architecture and says anonymization, encryption, consent, and CI/CD are part of the project. The inspected tree does not substantiate that full architecture; treat the README as intended scope, not proof of implementation.
- The README says to add a LICENSE and recommends MIT/Apache, while a root LICENSE file is present and contains Eclipse Public License 2.0. The repository metadata also reports EPL-2.0. This is a documentation inconsistency that must be corrected by the maintainers; do not assume MIT/Apache terms.

### 2. Solvanix/urban_symbolic_city

Observed:
- Repository ID 1023913715; default branch main; inspected tree has 304 entries.
- Root LICENSE is MIT and identifies copyright 2025 Ali Khateb.
- SENSE_INTEGRATION.md describes apps/sense-platform/ as a separate React/Express application while retaining the original Urban Symbolic City landing site.
- apps/sense-platform/package.json identifies a React 19, Vite 7, Express 4, tRPC 11, Drizzle ORM, and MySQL-oriented application. Scripts include check, test, build, dev, and database migration commands.
- The inspected server entrypoint mounts OAuth, storage proxy, and tRPC routes. This is a source-structure observation, not a security or runtime approval.
- SENSE_INTEGRATION.md records a prior successful install/check/test/build run (4 test files, 10 passing, 1 skipped). This review did not reproduce those commands; the result remains a repository-authored historical claim until independently rerun against the current commit.
- The integration note explicitly says several capabilities (including complaints, municipal roles, notifications, map, AI assistant, KPI, financial system, and mobile app) must not be treated as complete until built, tested, and documented. Preserve this limitation.

## Lineage and licensing boundary

The two repositories have distinct GitHub IDs, distinct branch-tip commit SHAs, and different license declarations (EPL-2.0 versus MIT). This review did not establish a common Git ancestor or a code-copy relationship. Therefore:
- do not infer that one is a fork, successor, or canonical copy of the other;
- do not copy files between them based only on similar names or README claims;
- retain attribution and license notices for any later approved reuse;
- resolve the EPL-2.0 README/license inconsistency with the relevant maintainers before reuse of that repository's files.

## SENSE product architecture recommendation

Keep one canonical SENSE application candidate under active technical review rather than creating a third parallel city platform.

Potentially reusable bounded capabilities from Solvanix/urban_symbolic_city/apps/sense-platform/ should be assessed independently:
1. destination/provider and public discovery workflows;
2. accessibility preferences and inclusive interface patterns;
3. commerce/cart/checkout handoff, subject to payment and order-integrity review;
4. civic reporting and municipal case management, subject to authorization and privacy review;
5. shared bilingual RTL/LTR UI and responsive design patterns.

Do not combine tourism, municipal case management, commerce, and loyalty into one undifferentiated data model. Keep bounded contexts and explicit ownership of each data domain. Do not claim booking, payment, provider availability, or municipal adoption without live evidence.

## Required gates before adoption or deployment

- Confirm repository and contribution ownership/permissions for every reused component.
- Reconcile README, license, deployment, and feature-status claims with current code.
- Re-run frozen-lockfile install, typecheck, tests, and production build on a clean environment.
- Review authentication, role checks, object-level authorization, CSRF/CORS, session handling, upload/storage access, and secrets.
- Verify transaction integrity, server-side price calculation, idempotency, and payment-provider confirmation before any commerce release.
- Test accessibility with keyboard, screen readers, contrast, zoom/reflow, touch targets, and mobile layouts in Arabic RTL and English LTR.
- Define consent, data minimization, retention, deletion, audit logs, backups, and incident response before collecting real citizen/provider data.
- Validate all KPI values against dated sources and a documented measurement method.

## Evidence limits

This is a bounded source and metadata review. It does not establish runtime availability, deployment status, production usage, partner agreements, real user counts, revenue, municipal approval, security exploitability, or legal ownership beyond the repository-visible metadata and license files.
