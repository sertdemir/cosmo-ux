# Knowledgebase Rules (for Claude)

When you are reading or writing files in `knowledge/`, follow these rules.

## Ground truth

- Files in this folder are the **single source of truth** for brand, tokens,
  component mapping, and conventions.
- They **override** any default shadcn/Tailwind/Next.js assumption.
- If a knowledge file conflicts with code, **the knowledge file is right** —
  update the code, not the knowledge file (unless the user explicitly asks
  you to revise the knowledge).

## Reading protocol

Before any component task you MUST read, in this order:

1. `knowledge/brand/colors.md`
2. `knowledge/brand/typography.md`
3. `knowledge/brand/spacing.md` and `knowledge/brand/radii-shadows.md` if
   the task touches layout or elevation
4. `knowledge/brand/voice.md` when writing user-facing copy
5. `knowledge/figma/registry.md` if the task references a Figma file
6. `knowledge/figma/components.md` if the task references an existing
   Figma component

Only after those are in context should you call the Figma MCP or touch code.

## Writing protocol

When the user asks you to "update the brand", "add a new color", "note this
decision", or similar:

1. Locate the correct file (brand → `knowledge/brand/`, figma mapping →
   `knowledge/figma/`, etc.).
2. Make the edit in the markdown file **first**.
3. Then sync any dependent code (e.g. `src/styles/tokens.css`,
   `src/lib/tokens.ts`, `tailwind.config`, etc.).
4. Run `pnpm check` to make sure the sync is consistent.
5. Report which knowledge file you updated and which code files followed.

## Reference updates

When the user shares a URL ("look at this site, here's an idea"):

1. Decide the category: inspiration, article, competitor.
2. Append a row to the corresponding `knowledge/references/*.md` file with
   date, URL, one-line description, and why it's relevant.
3. Do not auto-fetch the URL content unless explicitly asked.

## Asset drops

When the user drops a file into `knowledge/assets/`:

- SVG icons → offer to optimize and move them to `public/icons/`.
- Fonts → offer to self-host via `next/font/local` and wire them into
  `src/app/layout.tsx` and `src/styles/tokens.css`.
- Logos → keep originals here, export web-optimized versions to
  `public/images/`.

## Decisions

Every non-trivial technical or design choice goes into
`knowledge/decisions/NNNN-short-slug.md` using the ADR-lite template:

```
# NNNN. Short title

- **Date:** YYYY-MM-DD
- **Status:** Accepted | Superseded | Proposed

## Context
One paragraph: what problem are we solving?

## Decision
What we chose and why (1–3 bullets).

## Consequences
What this enables or constrains.
```
