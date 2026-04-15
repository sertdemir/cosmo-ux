# Cosmo-UX Design System

Living component library, brand knowledgebase, and Figma bridge — all in one
Next.js 16 + Tailwind v4 repo. Designed so a UX designer (not a developer)
can collaborate with Claude Code to build, document, and publish components.

## What's inside

```
cosmo-ux/
├── CLAUDE.md                 # Rules Claude reads on every task
├── knowledge/                # Your knowledgebase (RAG)
│   ├── brand/                #   - colors, typography, voice, spacing…
│   ├── figma/                #   - Figma file registry + component map
│   ├── references/           #   - inspiration, articles, competitors
│   ├── decisions/            #   - ADR-lite for every choice
│   └── assets/               #   - raw icons, logos, fonts before import
├── src/
│   ├── app/                  # Next.js App Router
│   │   ├── (marketing)/      #   Marketing site route group
│   │   └── (app)/            #   SaaS dashboard route group
│   ├── components/ui/        # shadcn primitives (Button, Card, Input, Badge)
│   ├── lib/                  # cn(), token TS mirror
│   └── styles/tokens.css     # Single source of truth for all design tokens
├── figma/components/         # Figma Code Connect mappings
├── .storybook/               # Storybook config
└── .github/workflows/ci.yml  # CI pipeline
```

## The three commands you need

| Command          | What it does                                         |
| ---------------- | ---------------------------------------------------- |
| `pnpm dev`       | Runs the Next.js app on http://localhost:3000        |
| `pnpm storybook` | Runs Storybook on http://localhost:6006 (your visual library) |
| `pnpm check`     | Runs typecheck + lint + tests — the "am I done?" command |

Everything else you ask Claude to run for you.

## Live Storybook

A static Storybook build is automatically deployed to **GitHub Pages** on
every push to `main`:

- URL: **https://sertdemir.github.io/cosmo-ux/** (available after the first
  `main` deploy + GitHub Pages is enabled under `Settings → Pages → Source:
  GitHub Actions`)
- Workflow: `.github/workflows/deploy-storybook.yml`

You can share this URL with colleagues who want to browse the components
without installing anything.

## First-time setup

```bash
pnpm install
cp .env.example .env.local   # fill in FIGMA_ACCESS_TOKEN when ready
pnpm check                    # should be all green
pnpm storybook                # open http://localhost:6006
```

## How to work with Claude

Claude reads `CLAUDE.md` and the `knowledge/` folder on every task. To get
good results:

1. **Tell Claude what you want in plain language.**
   *"Bau mir einen Tooltip basierend auf dieser Figma-URL: {URL}"*
2. **Feed the knowledgebase as you go.**
   *"Unsere Primary-Farbe ist ab jetzt #4A4AFF — bitte übernehmen."*
   Claude updates `knowledge/brand/colors.md` first, then syncs the code.
3. **Read the root `CLAUDE.md`** once to understand the rules Claude
   enforces. You don't need to memorize them.

## Design tokens

All design tokens live in `src/styles/tokens.css` and are exposed as both
CSS variables (for components) and Tailwind utilities (for layout).
Never hand-edit the CSS values directly — update the corresponding
markdown file in `knowledge/brand/` first, then ask Claude to sync.

## Figma workflow

1. Paste a Figma URL at Claude.
2. Claude reads the design, checks existing components, and scaffolds a
   new `.tsx` + story + test + Code Connect mapping.
3. Run `pnpm figma:publish` (Claude does this) to publish the mapping so
   designers see real code in Figma Dev Mode.

## When something breaks

1. **`pnpm check` is red.** Ask Claude: *"Fix `pnpm check`."*
2. **Storybook won't open.** Ask Claude: *"Storybook startet nicht, bitte
   schauen."*
3. **Dev server won't start.** Ask Claude: *"Dev server startet nicht,
   bitte prüfen."*
4. **Dependencies look stale.** Ask Claude: *"Bitte `pnpm install`
   ausführen und `pnpm check`."*

Never delete `node_modules` or `.next` by hand — Claude handles it.

## Conventions

- Branch naming: `claude/<slug>` for Claude-assisted work, `feat/<slug>`
  for manual work.
- Commits: Conventional Commits (enforced by commitlint + lefthook).
- Every primitive ships with 4 files: component, story, test, Figma map.
- Tokens only — no raw hex, no arbitrary Tailwind values.

## Stack

- Next.js 16 (App Router, Turbopack)
- React 19
- TypeScript 5 (strict + `noUncheckedIndexedAccess`)
- Tailwind CSS v4 (`@theme` directive, CSS-variable tokens)
- shadcn/ui (copied, not a dependency)
- Storybook 10 (`@storybook/nextjs-vite`)
- Vitest + Testing Library
- Biome (primary lint/format) + `eslint-config-next` (Next-specific checks)
- lefthook + commitlint (git hooks)
- `@figma/code-connect` (Figma ↔ code mapping)

See `knowledge/decisions/` for the rationale behind every choice.
