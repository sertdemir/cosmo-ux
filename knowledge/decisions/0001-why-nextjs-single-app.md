# 0001. Single Next.js app instead of a monorepo

- **Date:** 2026-04-15
- **Status:** Accepted

## Context

Cosmo-UX hosts both a marketing website and a SaaS dashboard. The obvious
"design system" shape is a pnpm monorepo with a `packages/ui` and two
separate apps, but the primary user is a UX designer (not a developer) and
Claude Code is the primary builder.

## Decision

One Next.js 16 app with two App Router route groups — `(marketing)` and
`(app)` — plus a colocated `src/components/ui` that holds the design system
primitives.

## Consequences

- **Pro:** one `pnpm install`, one `pnpm dev`, one deployment, one
  TypeScript project. Much simpler mental model for a non-developer.
- **Pro:** shared tokens and components are trivially importable.
- **Con:** marketing and app share a build. Mitigated by using route groups
  and `force-static` on marketing segments.
- **Reversible:** the folder structure (`src/components/ui`, `src/lib`,
  `src/styles/tokens.css`) is already package-ready. Extraction to
  `packages/ui` requires no file moves, only adding a `package.json`.
