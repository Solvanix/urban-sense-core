# Repository Exposure Review — 2026-12-21

## Purpose

Record a read-only baseline of repository visibility and immediately observable exposure risks before any privacy or deployment changes. This document is an operational review, not a penetration test, secret scan, or authorization to change repository settings.

## Inventory snapshot

The connected GitHub account returned 15 repositories under `Solvanix`.

### Public repositories observed

- `Data_Core`
- `pizza_hot`
- `urban_symbolic_city`
- `urban-sense-core`
- `sense-experience-platform`
- `sense-hub`

### Private repositories observed

- `Product_Store`
- `Switchers_Lab`
- `STEAM_Forge`
- `Switchers_Hub`
- `Shared_Resources`
- `System_Gate`
- `switchers-urban-sense`
- `digital-media-capstone-review-2026`
- `sense-ecommerce-migration`

This is a point-in-time visibility snapshot from the connected account. It does not establish whether public visibility is intentional for any repository.

## Confirmed high-priority observations

### 1. urban-sense-core is public

The repository metadata reports `visibility: public`. Its repository metadata also reports GitHub Pages enabled (`has_pages: true`). The Pages site configuration, published content, custom domain, and deployment source have not yet been inspected.

### 2. PR #33 contains an explicit admin-route deployment warning

PR #33 (`feat(sense): add destination operations dashboard MVP`) remains open and unmerged at the time of review. Its description states that the new operations surfaces use browser localStorage only and that admin routes must not be deployed publicly before authentication and role protection exist.

The PR description also states that no shared database, booking, payment, campaign launch, CRM/analytics integration, or real-world demand validation is enabled. Financial inputs are planning inputs, not evidence of SENSE revenue.

### 3. Branch/PR SHA needs reconciliation

The branch endpoint reported `4d5a8f1450fefb97ec2f2d4ccff865d6af063b1c` for `feat/sense-destination-ops-dashboard`, while the PR metadata response reported a different head SHA (`853b7ecbf8d661de091df1c46ae339d7032663a0`). Do not assume these are interchangeable. Re-fetch the branch and PR metadata before any future update to PR #33 or merge decision.

## Risk interpretation

- Public visibility is not automatically a vulnerability; it is a disclosure decision that must be checked against intended ownership, licensing, data classification, and deployment needs.
- The combination of a public repository, Pages enabled, and admin-route warnings creates a release-control risk. The actual Pages content and deployment configuration still need inspection.
- No conclusion is made here that secrets, personal data, or exploitable vulnerabilities are present. Those require dedicated inspection and scanning.
- Repository privacy must not be changed in bulk until Pages, public consumers, integrations, forks, dependencies, and intended open-source assets have been assessed.

## Required review sequence

1. Inspect each public repository's README, directory tree, Pages state, deployment workflows, releases, and exposed sample/config files.
2. Run a careful secret and personal-data exposure review without copying secret values into reports or issues.
3. Identify public URLs, consumers, package dependencies, forks, badges, integrations, and external links that could break if visibility changes.
4. Classify each repository as intentionally public, candidate for private, or requires owner decision; document the reason.
5. For `urban-sense-core`, inspect the actual Pages deployment source and published routes. Keep admin routes blocked from public deployment until authentication and role authorization are implemented and tested.
6. Reconcile the PR #33 head SHA discrepancy and rerun CI against the actual current code head before considering merge.
7. Present a repository-by-repository change plan for owner approval. Do not change visibility, disable Pages, merge PRs, or deploy without explicit approval.

## Scope and evidence limits

- Snapshot date: 2026-12-21.
- Source: repository list and metadata returned by the connected GitHub account; PR #33 metadata and description; branch metadata for `feat/sense-destination-ops-dashboard`.
- This review did not inspect every repository file, scan Git history for secrets, test live Pages routes, or modify repository settings.
