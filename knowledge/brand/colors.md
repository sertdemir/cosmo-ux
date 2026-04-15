# Brand Colors

> **Source of truth.** When you change this file, ask Claude to sync
> `src/styles/tokens.css` and `src/lib/tokens.ts`.

## Brand palette

| Token name       | CSS variable        | Usage                                 |
| ---------------- | ------------------- | ------------------------------------- |
| `brand-50`       | `--cosmo-brand-50`  | Tinted backgrounds, hover washes      |
| `brand-100`      | `--cosmo-brand-100` | Subtle containers                     |
| `brand-200`      | `--cosmo-brand-200` | Dividers, disabled states             |
| `brand-300`      | `--cosmo-brand-300` | Accents on dark surfaces              |
| `brand-400`      | `--cosmo-brand-400` | Secondary fills                       |
| `brand-500`      | `--cosmo-brand-500` | Focus rings, hover highlights         |
| `brand-600`      | `--cosmo-brand-600` | **Primary actions** (default)         |
| `brand-700`      | `--cosmo-brand-700` | Primary hover / pressed               |
| `brand-800`      | `--cosmo-brand-800` | Dark-mode primary                     |
| `brand-900`      | `--cosmo-brand-900` | High-emphasis surfaces                |
| `brand-950`      | `--cosmo-brand-950` | Deepest shade, dark-mode backgrounds  |

> **TODO (you):** pick the final brand hue and ask Claude to update the OKLCH
> values in `src/styles/tokens.css`. The current palette is a neutral-blue
> placeholder at `hue 260`.

## Neutrals

Generated as 12 OKLCH lightness steps from `0` to `0.985`. Use
`--cosmo-neutral-*` for brand-neutral surfaces, or the semantic tokens below
for anything that has dark-mode counterparts.

## Semantic tokens

| Semantic token            | Light mode            | Dark mode             | When to use                     |
| ------------------------- | --------------------- | --------------------- | ------------------------------- |
| `background`              | `neutral-0`           | `neutral-950`         | Page background                 |
| `foreground`              | `neutral-950`         | `neutral-50`          | Body text                       |
| `card`                    | `neutral-0`           | `neutral-900`         | Raised surfaces                 |
| `primary`                 | `brand-600`           | `brand-400`           | CTA buttons, important links    |
| `secondary`               | `neutral-100`         | `neutral-800`         | Secondary surfaces              |
| `muted`                   | `neutral-100`         | `neutral-800`         | Muted fills                     |
| `muted-foreground`        | `neutral-500`         | `neutral-400`         | Secondary text                  |
| `accent`                  | `neutral-100`         | `neutral-800`         | Hover states                    |
| `destructive`             | `danger-500`          | `danger-500` (mod)    | Destructive actions             |
| `success` / `warning` / `info` | status tokens    | status tokens         | Feedback surfaces               |
| `border`                  | `neutral-200`         | white/10              | All borders                     |
| `ring`                    | `brand-500`           | `brand-400`           | Focus rings                     |

## Status hues

Placeholder OKLCH values. Revise once brand is finalized.

| Status   | Hue  | Usage                         |
| -------- | ---- | ----------------------------- |
| Success  | 150  | Positive feedback, completion |
| Warning  | 85   | Caution, non-blocking alerts  |
| Danger   | 27   | Errors, destructive actions   |
| Info     | 230  | Neutral informational states  |

## Accessibility

- `primary` on `primary-foreground` must hit WCAG AA for normal text (≥4.5:1).
- `muted-foreground` on `background` must hit ≥4.5:1 for body copy.
- Focus rings use `ring` with a 2px ring and 2px offset against `background`.
- Document any exception in `knowledge/decisions/`.
