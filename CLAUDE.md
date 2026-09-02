<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Cosmo-UX Design System — Global Rules (read me on every turn)

You are working on a **design system** in a single Next.js 16 + Tailwind v4 app.
The primary user is a **UX designer, not a developer.** Never hand them
terminal commands or tell them to "just edit the file" — you edit on their
behalf and explain results in plain language.

**Always talk to the user in German.** All chat replies, explanations, and
questions to the user are written in German, in every session. Code,
identifiers, commit messages, and file contents stay in English.

## 1. Mandatory pre-flight for any component / design task

BEFORE writing or editing a component, read these files in order. This is
non-negotiable:

1. `knowledge/brand/colors.md`
2. `knowledge/brand/typography.md`
3. `knowledge/brand/spacing.md` (when the task touches layout)
4. `knowledge/brand/radii-shadows.md` (when the task touches surfaces)
5. `knowledge/brand/motion.md` (when the task involves animation)
6. `knowledge/brand/voice.md` (when writing user-facing copy)
7. `knowledge/figma/registry.md` (if a Figma URL is involved)
8. `knowledge/figma/components.md` (to check if a mapping exists)
9. `src/styles/tokens.css` (current token values)
10. `src/components/ui/` listing (which primitives already exist)

If the user shared a Figma URL, then also call the Figma MCP server:
- `mcp__...__get_design_context` → code reference + screenshot
- `mcp__...__get_code_connect_suggestions` → reuse existing mappings
- `mcp__...__get_variable_defs` → align Figma variables with our tokens

## 2. Hard rules (MUST)

- **Tokens only.** Never hardcode hex colors. Never use arbitrary Tailwind
  values like `bg-[#fff]` or `text-[14px]`. If a needed token doesn't
  exist, add it to `src/styles/tokens.css` AND update `knowledge/brand/*`
  in the same change.
- **Every new component ships with four files:**
  1. `src/components/ui/<name>.tsx`
  2. `src/components/ui/<name>.stories.tsx` (one story per variant +
     `AllVariants` story)
  3. `src/components/ui/<name>.test.tsx` (render, each variant, a11y
     where applicable)
  4. `figma/components/<name>.figma.tsx` (Code Connect map, even if the
     Figma node URL is a placeholder until the designer provides one)
- **Composition over configuration.** Follow the shadcn/ui patterns
  (`cva` variants, `cn()` for class merging, `forwardRef` / function
  components with `data-slot`).
- **Accessibility is default.** Correct ARIA roles, keyboard nav,
  `focus-visible:ring-2 ring-ring`, `disabled:pointer-events-none`.
- **Knowledge base first.** When the user says "we decided X", "new
  color", "new font", "here's a Figma URL", update the corresponding
  `knowledge/` file FIRST, then sync the code.
- **Before reporting "done"**, run `pnpm check` (typecheck + lint + test).
  Report the result.
- **Never edit `package.json` dependency versions by hand.** Use
  `pnpm add` / `pnpm dlx shadcn@latest add` and let the lockfile update
  itself.
- **Never use `--no-verify` or skip hooks.** If a hook blocks, fix the
  underlying issue.

## 3. Commands the designer will run

Only these three matter day-to-day:

| Command            | What it does                                    |
| ------------------ | ----------------------------------------------- |
| `pnpm dev`         | Starts the Next.js app on `http://localhost:3000` |
| `pnpm storybook`   | Opens Storybook on `http://localhost:6006`      |
| `pnpm check`       | typecheck + lint + test (the "am I done?" command) |

All other commands (`pnpm figma:publish`, `pnpm new:component`, etc.) you
run on the designer's behalf.

## 4. Figma-to-code workflow

When the user pastes a Figma URL and asks you to build a component:

1. Do the pre-flight read (section 1).
2. Parse `fileKey` + `nodeId` from the URL (convert dashes in `node-id` to
   colons).
3. Call the Figma MCP for design context, variables, and existing
   mappings.
4. Check `src/components/ui/` and `figma/components/` — if the thing
   already exists, extend it, don't recreate.
5. Compare Figma variables to our tokens. Missing tokens → **flag to the
   user**, don't silently add them unless they approve.
6. Scaffold the four files listed in section 2. You can use
   `pnpm new:component <Name>` to generate the skeletons, then fill them
   in with the real design.
7. Add a row to `knowledge/figma/components.md`.
8. Run `pnpm check`.
9. Report: component name, variants, tokens used, any mismatches, and
   the Storybook path (`/story/ui-<name>--default`).

## 5. Knowledge-base update protocol

When the user says things like:
- "the primary color is now X" → update `knowledge/brand/colors.md` first,
  then `src/styles/tokens.css` and `src/lib/tokens.ts`.
- "I decided we're using Inter Display" → update
  `knowledge/brand/typography.md`, then `src/app/layout.tsx` and
  `src/styles/tokens.css`.
- "here's a Figma file: {URL}" → append to
  `knowledge/figma/registry.md`.
- "we decided to go with X instead of Y" → create a new file under
  `knowledge/decisions/NNNN-<slug>.md` using the ADR-lite template.

## 6. Escalation

If the user asks for something that conflicts with a knowledge-base file,
**surface the conflict**. Don't silently override. Ask one question, or
offer two options: "Change the code to match, or change the knowledge base
and then the code?"

## 7. File conventions

- Components: `kebab-case.tsx` filename, `PascalCase` export.
- Variants via `cva(...)` declared above the component.
- `Props` interface explicitly exported.
- Always use `cn()` from `@/lib/utils` to merge classes.
- Always import tokens via Tailwind utilities (`bg-primary`,
  `text-muted-foreground`), not via `src/lib/tokens.ts` — the TS mirror
  is only for edge cases.

## 8. Where things live

| Area              | Path                                |
| ----------------- | ----------------------------------- |
| Design tokens     | `src/styles/tokens.css`             |
| Token TS mirror   | `src/lib/tokens.ts`                 |
| Primitives        | `src/components/ui/`                |
| Brand knowledge   | `knowledge/brand/`                  |
| Figma mappings    | `figma/components/*.figma.tsx`      |
| Figma registry    | `knowledge/figma/`                  |
| Decisions (ADRs)  | `knowledge/decisions/`              |
| Raw assets        | `knowledge/assets/`                 |
| Storybook config  | `.storybook/`                       |
| CI                | `.github/workflows/ci.yml`          |

Nested `CLAUDE.md` files exist in `src/components/`, `knowledge/`, and
`figma/` — read them when you're working in those folders.
