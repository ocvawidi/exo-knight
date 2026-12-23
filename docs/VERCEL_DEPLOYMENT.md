# Vercel Deployment

## Current project

- GitHub repository: `ocvawidi/exo-knight`
- Default branch: `main`
- Framework: Next.js App Router
- Package manager: npm (`package-lock.json`)
- Build command: `npm run build`
- Install command: `npm ci`
- Output: Next.js default output; do not set a static output directory.

## Connect manually

1. In Vercel, choose **Add New → Project**.
2. Import `ocvawidi/exo-knight` from GitHub.
3. Select `main` as the production branch.
4. Confirm Framework Preset is **Next.js** and the root directory is the repository root.
5. Use `npm run build`, or leave Vercel's Next.js detection if it resolves to the same command.
6. Add approved environment variables in Vercel Project Settings for each environment.
7. Enable preview deployments for pull requests and production deployment only from `main`.
8. Deploy a preview first and verify its URL before promoting any production release.

## Secrets

- Never commit `.env`, `.env.local`, tokens, private keys, or secret values.
- Keep variable names only in `.env.example`.
- Use Vercel Project Settings for Preview/Production values.
- For local work, use an untracked `.env.local`.

## Verification

The GitHub `Quality` workflow runs on pull requests and pushes to `main` using
Node.js `22.12.0`: `npm ci`, Chromium installation, lint, typecheck, unit test,
production build, Playwright smoke, and `npm audit --audit-level=high`.

Vercel Preview for the same commit/PR must be opened and verified before any
production promotion. The live Preview URL, branch rules, and Vercel
Deployment Checks are `NOT VERIFIED` from this workspace.

## Manual owner actions

- Confirm Vercel team/project scope and GitHub integration permissions.
- Confirm Node.js `22.12.0` (or newer compatible 22.x) for Vercel; CI uses
  `22.12.0` as the baseline.
- Add approved environment variables in Vercel.
- Configure branch protection so `Quality / quality` is required before merging.
- Confirm the production domain and rollback procedure.
