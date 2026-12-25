# SENSE Repository Baseline

Captured on **2026-12-20** from the connected GitHub account. These are the exact default-branch references used to begin the consolidation review; re-check them before every migration because branches may advance.

| Repository | Default branch | Baseline commit |
|---|---|---|
| `Solvanix/urban-sense-core` | `main` | `fabff29da20493e362e5c11f1ba86ce654090f13` |
| `Solvanix/sense-hub` | `main` | `5501c1304520958bf48dace8b35d7aaeb604e280` |
| `Solvanix/urban_symbolic_city` | `main` | `b97e7e3255dbd24c003d3c192bdba53c7faffa47` |

## Scope and limitations

- This baseline covers these three repositories only; it is not a claim that every SENSE-related account, organization, or repository has been inventoried.
- A commit SHA is a reproducibility anchor, not proof that code at that revision is deployed or operational.
- The baseline was read from GitHub's `main` refs. Capture fresh SHAs before comparing, branching, migrating, or releasing.
- No source branch was modified to create this manifest.

## Initial migration observations

- The three applications have separate MySQL/Drizzle migration journals.
- The standalone `sense-hub` and `urban_symbolic_city/apps/sense-platform` share some code foundations but have diverged in route/domain coverage.
- `urban-sense-core/apps/sense-experience` is the proposed tourism-domain foundation; it should not inherit municipal or commerce tables indiscriminately.
- Do not concatenate migration journals or reuse migration numbers across domains. Create a reviewed mapping and a new, ordered target migration sequence only after schema diffs and representative data fixtures exist.

## Required refresh procedure

Before each implementation PR:
1. Read the current default branch name and head SHA for all source repositories.
2. Record any SHA changes since this baseline.
3. Inspect the exact source commit being copied or adapted.
4. Link the source path and target path in the PR description.
5. Run the target repository's required checks and domain-specific tests.
