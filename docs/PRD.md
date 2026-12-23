# Product Requirements — Exo Knight

Status: APPROVED DIRECTION; implementation remains PROPOSED
Owner of canon and final product decisions: project creator

## Purpose
Create a maintainable roleplay project where narrative play stays coherent across sessions and established lore remains under creator control.

## Goals
- Preserve continuity between sessions using explicit session checkpoints.
- Support multiple sessions and multiple immutable checkpoints per session.
- Keep the Checkpoint MVP local-first, recoverable, exportable, and usable on
  mobile/touch devices.
- Distinguish approved canon from proposals, provisional interpretations, and unknown facts.
- Preserve player agency.
- Keep project specifications and tests versioned.
- Make it easy to expand characters, world lore, and narrative mechanics without silently rewriting existing facts.

## Non-goals for the initial foundation
- Inventing missing character biographies or world history.
- Treating every roleplay improvisation as permanent canon.
- Cloud sync, Moment Illustration, or production deployment before the
  Checkpoint MVP and its gates are verified.
- Claiming Markdown skill files execute automatically; a runtime must load and implement them.

## Core requirements
1. Lore entries must identify their canon status.
2. The creator is the final authority for canon approval.
3. The narrator must not choose the player's actions, dialogue, decisions, or private thoughts.
4. Contradictions with established facts must be surfaced rather than silently retconned.
5. Unknown facts must remain unknown until established.
6. Session state must distinguish confirmed events, open threads, character knowledge, and unresolved questions.
7. Specs and schemas must be version-controlled.
8. New lore imported from project sources must retain its source or provenance where practical.
9. Checkpoint MVP uses browser IndexedDB as its primary persistence and supports
   many sessions, autosaved drafts, and many immutable checkpoints per session.
10. Planned routes are `/sessions`, `/sessions/new`, and `/sessions/[id]`.
11. The MVP supports export/import, recovery after refresh/restart, confirmed
    destructive actions, a light default theme plus persistent dark theme, and
    mobile/touch-friendly interaction.
12. A checkpoint records state without silently promoting session events to
    canon; later edits occur in a draft and require a new checkpoint.

## Delivery stages

### Stage 1 — Checkpoint MVP

- Local-first IndexedDB storage.
- Multiple sessions and immutable checkpoints.
- Dedicated session routes, autosave, export/import, recovery, and themes.
- Planned framework baseline: Next.js 16.5.x, Node.js >=22.12, and npm. This is
  a migration target, not the current implementation state.
- Planned PR gates: lint, typecheck, unit test, build, Playwright smoke test,
  dependency audit, and a verified Vercel Preview before production.

### Stage 2 — Moment Illustration

- Owner-only access through Clerk allowlist.
- The user marks a moment/checkpoint, reviews the generated prompt, may select a
  style preset and add scene notes, then explicitly presses Generate.
- One 16:9 image per request. Every result is `PROPOSED`, never automatic canon.
- Local IndexedDB gallery and download, with complete ZIP backup containing a
  manifest and images.
- Server endpoint `POST /api/images/generate`; provider secrets never enter the
  browser. Use Vercel AI SDK and AI Gateway, with an image-capable model chosen
  from the live list during implementation and configured by environment
  variable.
- Require request confirmation, cooldown/rate limiting, and Gateway budget
  controls. A prompt must not invent player action, thought, dialogue, or facts
  whose lore status is `UNKNOWN`.
- Production remains blocked until environment configuration, Clerk allowlist,
  budget controls, CI, and Vercel Preview are verified.

## Success criteria
- A new contributor can understand the repository purpose and canon rules from the README.
- Core roleplay rules have a written specification.
- Character and session state have machine-readable schema drafts.
- Continuity behavior has test cases.
- No unverified character or setting details are presented as canon.

## Open decisions
- Canon approval workflow and preferred labels in Notion.
- Required character fields after reviewing existing character datasheets.
- Exact session/checkpoint schema, schema migrations, import atomicity, deletion
  semantics, and export manifest versioning.
- Unit-test runner, Playwright scenarios, dependency-audit policy, and exact
  production promotion procedure.
- Stage 2 provider/model selection after live capability and price verification.
