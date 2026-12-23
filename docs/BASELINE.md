# Application Baseline — 2026-12-10

Status: `PROVISIONAL WORKING TREE INVENTORY`

This file distinguishes the state observed before P0/P1 from implementation
changes. It does not approve, revert, or claim authorship of pre-existing local
changes.

## Repository identity

- Checkout: `D:\roleplay_exo_knight_codex_kit\exo-knight`
- Branch: `main`
- Local HEAD: `3e7d75168f22fc357b87453bcdd2ad9a3dcd9be1`
- Observed `origin/main`: `3e7d75168f22fc357b87453bcdd2ad9a3dcd9be1`
- Root workspace outside `exo-knight/` is a handoff/documentation kit, not this
  Git checkout.

## Pre-existing local changes preserved

Observed before P0 implementation:

- Modified: `package.json`, `package-lock.json`.
- Untracked: `.env.example`, `.github/workflows/quality.yml`, `.gitignore`,
  `docs/VERCEL_DEPLOYMENT.md`, `eslint.config.mjs`, `next-env.d.ts`.

P0 does not modify these files. Their ownership and eventual commit grouping
remain an owner decision.

## Current implementation versus approved target

| Area | Observed current state | Approved planning target | P0 action |
| --- | --- | --- | --- |
| Framework | Next.js `15.5.29` | Next.js `16.5.x` | Record only; migrate in separate approved spec |
| Node | CI uses Node `20`; no root version pin observed | Node.js `>=22.12` | Record only |
| Package manager | npm lockfile and npm commands | npm | Preserve |
| Quality scripts | `lint`, `typecheck`, `build`; no `test` script | lint, typecheck, unit test, build, Playwright smoke, dependency audit | Record gap only |
| CI triggers | Existing untracked workflow runs on PR and `main` push | PR gates plus verified Vercel Preview | Record gap only |
| Persistence | No Checkpoint MVP implementation established (pre-P2 baseline) | Local-first IndexedDB | Superseded by P2 implementation below |
| Session UI | Dedicated session routes not established | `/sessions`, `/sessions/new`, `/sessions/[id]` | P3 implemented; unit and Playwright smoke coverage added |
| Auth/images | Not implemented in the observed baseline | Clerk allowlist and server-side Moment Illustration in Stage 2 | Deferred |

The target version and dependency compatibility must be verified from current
official sources when P1 begins. This inventory must not be read as proof that a
planned feature or target version is already available or implemented.

## P1 implementation result

- Next.js and `eslint-config-next` are exact `16.5.1`; React remains `19.1.1`.
- `.nvmrc` pins local guidance to Node `22.12.0`; package engines require
  Node `>=22.12.0` and npm remains the package manager.
- ESLint uses native Next.js 16 flat config; the unused homepage state was
  removed without changing visible behavior.
- Vitest unit coverage and Playwright Chromium smoke coverage are available as
  `npm run test:unit` and `npm run test:e2e`.
- CI runs lint, typecheck, unit test, build, e2e, and audit with pinned actions.
- Local lint, typecheck, unit test, build, and Playwright e2e smoke passed.
  Dependency audit is `FAIL` because ESLint's transitive
  `cross-spawn@7.0.6` is reported critical; no force-fix was run.
- Vercel Preview/Deployment Checks: `NOT VERIFIED` (external owner action).

## P2 implementation result

- Added the local-first IndexedDB repository under `lib/checkpoint/` with v1
  stores, transaction boundaries, stale-write protection, immutable checkpoints,
  strict export/import validation, collision rejection, and a newer-database
  version guard.
- Added `fake-indexeddb` unit coverage: 7 tests pass. `npm ci`, unit tests,
  typecheck, lint, and build passed. Device/offline and forced storage failure
  rollback testing are `NOT CHECKED` and remain P4 work.
- `npm ci` reports one existing critical audit finding; no force-fix was run and
  release remains blocked by the P1 audit policy.

## P0 documentation changes

- Root audit docs identify the completed lore/Notion plan as history.
- `docs/PRD.md` and `docs/ARCHITECTURE.md` record approved application direction.
- `docs/ROADMAP.md` is the active staged application roadmap.
- This file records baseline evidence and implementation mismatches.

P2 changes are limited to the approved checkpoint library, tests, and
`fake-indexeddb` dependency. No route/UI/auth/image/Notion/lore/deployment was
changed.

## Validation record

- Document reread: PASS for all P0-owned documents.
- Status contradiction search: PASS; the old blocked cleanup is explicitly
  `SUPERSEDED`, and planned work is not described as implemented.
- `npm run lint`: PASS with two existing warnings in `app/page.tsx` line 13:
  `message` and `setMessage` are assigned but never used.
- `npm run typecheck`: PASS.
- `npm run build`: PASS on the current Next.js `15.5.29` baseline; it reports
  the same two non-blocking ESLint warnings.
- Unit tests and Playwright smoke: NOT CHECKED; no established scripts in the
  observed baseline.
- Dependency audit: NOT CHECKED in P0; planned policy is not yet specified.
