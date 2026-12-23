# Application Roadmap — Exo Knight

Status: `ACTIVE PLANNING`  
Scope: website application only. Lore and live Notion work are paused.

This roadmap records approved direction, not completed implementation. Every
feature still requires a short approved `docs/spec-<feature>.md` followed by the
`explorer_proyek`, `implementer`, `auditor_aturan`, and `tester` workflow.

## P0 — Baseline reconciliation

Status: `DONE` (documentation only)

- Separate completed lore/Notion audit history from active application planning.
- Record the dirty working tree without reverting or claiming existing changes.
- Align PRD and architecture with the staged product direction.
- Record current-versus-target mismatches in `docs/BASELINE.md`.

## P1 — Framework and quality baseline

Status: `DONE` (framework and local quality tooling implemented; external gates pending)

- Migrated to Next.js 16.5.1 with Node.js >=22.12 and npm.
- Added local lint, typecheck, Vitest unit test, production build, Playwright
  smoke test, and dependency audit commands.
- CI runs the quality sequence on Node.js 22.12.0 with pinned GitHub Actions.
- Vercel Preview and branch protection remain external owner gates and are
  `NOT VERIFIED` in this workspace.
- No IndexedDB, auth, image generation, or lore changes were included.

## P2 — Checkpoint domain and IndexedDB

Status: `DONE (local implementation and automated verification)`

- Specify ownership and schema for many sessions, mutable autosaved drafts, and
  many immutable checkpoints per session.
- Add versioned IndexedDB persistence, transaction boundaries, migrations,
  recovery after refresh/restart, and atomic import behavior.
- Export/import format, strict runtime validation, collision rejection, and
  unsupported newer-database guard are implemented and tested.
- Device/offline verification and Vercel Preview remain deferred to P4 and are
  `NOT CHECKED`.

## P3 — Session UI

Status: `IMPLEMENTED — P3 SESSION UI`

- Implement `/sessions`, `/sessions/new`, and `/sessions/[id]`.
- Provide autosave state, explicit checkpoint creation, copy-forward/restore
  semantics, and confirmation for risky actions.
- Use a custom high-contrast, mobile/touch-friendly dark UI; the light theme is
  deferred beyond P3.

## P4 — Backup, offline, and release verification

Status: `IMPLEMENTED — VERIFIED WITH LIMITATIONS`

- Added `/sessions` backup panel with JSON export, validate-first import preview,
  confirmation gate, collision protection, and browser ONLINE/OFFLINE awareness.
- Automated coverage verifies multi-session/multi-checkpoint round-trip,
  reload/reopen persistence, malformed/incompatible/broken-reference imports,
  no-mutation on failed import, collision protection, and browser import/export.
- `NOT CHECKED`: real storage-quota exhaustion, low-level transaction fault
  injection/rollback, physical touch-device behavior, and Vercel Preview.

## P5 — Moment Illustration (Stage 2)

Status: `PLANNED AFTER CHECKPOINT MVP`

- Gate access with Clerk owner allowlist.
- Let the user mark a moment/checkpoint, review the prompt, choose a style preset
  and optional scene notes, then explicitly request one 16:9 image.
- Keep every generated asset `PROPOSED`; prompts must not invent player actions,
  thoughts, dialogue, or `UNKNOWN` lore.
- Store a local IndexedDB gallery, support download, and provide complete ZIP
  backup with manifest and image files.
- Generate through server-only `POST /api/images/generate` using Vercel AI SDK
  and AI Gateway. Select an image-capable model from the live list during
  implementation and configure it via environment variable.
- Add confirmation, cooldown/rate limit, and Gateway budget controls.
- Do not deploy production until environment settings, auth allowlist, budget,
  CI, and Vercel Preview are verified.

## Explicitly deferred

- Live lore/Notion changes and unresolved canon decisions.
- Cloud sync or shared multi-user session storage.
- Automatic canon promotion from checkpoints or generated images.
- Production deployment until all stated gates are satisfied.
