# 0003. Pinned critical versions

- **Date:** 2026-04-15
- **Status:** Accepted

## Context

Tailwind v4, Next.js 16, shadcn/ui new-york, and Storybook 10 together are
a recent combination. Silent upgrades risk breaking the token pipeline or
the Storybook Next.js adapter.

## Decision

Pin these packages at their current working versions. Dependabot groups
them under "critical-stack" and only proposes upgrades when we explicitly
revisit.

| Package                       | Version  |
| ----------------------------- | -------- |
| next                          | 16.2.3   |
| react / react-dom             | 19.2.4   |
| tailwindcss                   | ^4       |
| @tailwindcss/postcss          | ^4       |
| storybook / @storybook/nextjs-vite | ^10.3.5 |
| @biomejs/biome                | ^2.4.12  |
| vitest                        | ^4.1.4   |

## Consequences

- Fewer "mysterious CI failures" from drive-by upgrades.
- Quarterly manual review catches security patches.
