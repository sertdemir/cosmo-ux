# 0002. Biome replaces ESLint + Prettier as the primary lint/format tool

- **Date:** 2026-04-15
- **Status:** Accepted

## Context

Next.js 16 dropped the built-in `next lint` command. Teams now choose their
own tooling. A non-developer user means "one tool, one command" is more
important than maximum configurability.

## Decision

- **Biome** is the primary lint + format engine (one binary, one config,
  fast).
- **`eslint-config-next`** runs as a narrow supplement for Next.js-specific
  rules (`no-img-element`, server/client boundary checks), exposed via
  `pnpm lint:next`.

## Consequences

- **Pro:** `pnpm lint` is ~10–100× faster than ESLint.
- **Pro:** formatter and linter share one config — no Prettier vs. ESLint
  fights.
- **Con:** Biome doesn't know about Next.js specifics → we keep ESLint for
  those, but only for those.
- **Revisit:** if/when Biome ships Next.js plugins, drop the ESLint
  supplement.
