# Architecture — Exo Knight

Status: PROVISIONAL architecture proposal

## System boundaries
- Notion: working knowledge, planning, discussion, and evolving project notes.
- GitHub: versioned approved specifications, schemas, tests, and canon snapshots.
- Browser application: local-first session drafts, checkpoints, preferences,
  imports/exports, and later the local illustration gallery.
- IndexedDB: primary Stage 1 persistence for multiple sessions, autosaved drafts,
  immutable checkpoints, and persistent theme preference.
- ChatGPT/runtime: narrative interaction and reasoning over the context made available to it.
- Creator/player: authority over canon approval and the player's own decisions.

## Conceptual flow
1. Retrieve relevant lore and the latest session checkpoint.
2. Identify the status and source of each relevant fact.
3. Generate the next scene while respecting character knowledge and player agency.
4. Check the draft for continuity risks and contradictions.
5. Present the scene and leave the player's choices open.
6. Autosave changes to the active draft.
7. On explicit user request, create an immutable checkpoint and continue future
   changes in a draft.
8. Keep session-specific events and Stage 2 illustrations separate from
   permanent canon until approved.

## Trust boundaries
- A retrieved note is not automatically canon.
- A proposed detail must not be upgraded to canon by repetition.
- A runtime should not claim it has loaded a document unless it actually has.
- A Markdown skill is a specification, not executable behavior by itself.
- Secrets, tokens, and private credentials must never be committed.
- IndexedDB is local browser storage, not an account-level cloud backup.
- Stage 2 provider secrets are server-only behind `POST /api/images/generate`.

## Data flow
Source material -> status/provenance check -> scene context -> narrative output -> continuity review -> autosaved draft -> immutable session checkpoint -> export/backup -> creator review -> approved canon (if accepted)

## Planned application layers

1. Route/UI layer: `/sessions`, `/sessions/new`, `/sessions/[id]`, responsive
   touch-friendly controls, and light-default/dark theme selection.
2. Domain layer: sessions, mutable drafts, immutable checkpoints, validation,
   and canon/player-agency guardrails.
3. Repository layer: versioned IndexedDB schema, transactions, migration, and
   import/export boundaries. UI code must not depend on IndexedDB internals.
4. Stage 2 server integration: Clerk allowlist, `POST /api/images/generate`,
   Vercel AI SDK + AI Gateway, an environment-selected live image model, and
   cost/rate/budget controls.

Exact types, database layout, migration rules, and API contracts require their
own approved feature specs before implementation.

## Failure handling
- Missing information: mark it unknown or ask a concise clarification.
- Conflicting sources: show the conflict and identify the sources; do not silently choose a retcon.
- Missing prior context: say what is unavailable and request a checkpoint/source.
- Tool or connector failure: report the failure plainly; do not claim an operation succeeded without verification.

## Initial implementation strategy
Proceed in isolated, verifiable phases: reconcile the baseline; migrate to the
planned Next.js 16.5.x / Node.js >=22.12 npm baseline; specify and implement the
domain plus IndexedDB repository; add session routes and UI; verify offline,
restart, export/import, and backup behavior; then plan Moment Illustration as a
separate Stage 2 feature. Planned architecture is not evidence of implementation.
