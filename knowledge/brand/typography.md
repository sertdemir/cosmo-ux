# Typography

> **Source of truth.** Update this file first, then ask Claude to sync
> `src/styles/tokens.css` (font variables + `--text-*` scale).

## Families

| Role     | CSS var         | Current default | Notes                            |
| -------- | --------------- | --------------- | -------------------------------- |
| Display  | `--font-display`| Geist Sans      | Headings, marketing titles       |
| Body     | `--font-sans`   | Geist Sans      | All UI copy, paragraph text      |
| Mono     | `--font-mono`   | Geist Mono      | Code, tabular numerals           |

> **TODO:** decide whether to keep Geist or self-host a brand face.
> If self-hosting: drop font files into `knowledge/assets/fonts/` and ask
> Claude to wire them via `next/font/local`.

## Type scale

Default Tailwind v4 scale, re-exposed as `text-xs` → `text-6xl`. Mapping:

| Class       | Size   | Line height | Use for                 |
| ----------- | ------ | ----------- | ----------------------- |
| `text-xs`   | 12px   | 16px        | Captions, metadata      |
| `text-sm`   | 14px   | 20px        | Body (dense UI)         |
| `text-base` | 16px   | 24px        | Body (comfortable)      |
| `text-lg`   | 18px   | 28px        | Large body, lead copy   |
| `text-xl`   | 20px   | 28px        | Sub-headings            |
| `text-2xl`  | 24px   | 32px        | Section titles          |
| `text-3xl`  | 30px   | 36px        | Page titles (app)       |
| `text-4xl`  | 36px   | 40px        | Marketing H1            |
| `text-5xl`  | 48px   | 48px        | Hero display            |
| `text-6xl`  | 60px   | 60px        | Marketing landing hero  |

## Weight usage

| Weight     | When                                 |
| ---------- | ------------------------------------ |
| 400 (normal)| Body copy                           |
| 500 (medium)| Button labels, subtle emphasis      |
| 600 (semibold)| Titles, card headers              |
| 700 (bold) | Only for hero moments / large display|

## Rules

- Headings use `font-display` + `font-semibold` + `tracking-tight`.
- Body copy uses `font-sans` + `font-normal`.
- Tabular numbers in data tables and dashboards use `font-mono` or
  `font-variant-numeric: tabular-nums`.
- Minimum font size in production UI: **12px**.
- Line length target: 60–75 characters per line for long-form copy.
