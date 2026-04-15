# Cosmo-UX Knowledgebase

This folder is **your** workspace as a designer. Claude reads the files here
before building or editing any component, so anything you drop in here
automatically becomes context for every future task.

## How to use it

1. **Add information** by editing the markdown files in the subfolders below.
2. **Drop assets** (SVGs, fonts, logos, reference images) into the appropriate
   subfolder under `assets/`.
3. **Link URLs** (articles, inspiration, competitor teardowns) in
   `references/*.md`.
4. **Tell Claude** something like *"Bitte die neue Farbpalette aus
   `knowledge/brand/colors.md` ins Code übernehmen"* — Claude will read the
   file and sync `src/styles/tokens.css`.

## Structure

```
knowledge/
├── brand/           # Brand guidelines (colors, typography, logo, voice…)
├── figma/           # Figma file registry + component mapping
├── references/      # External inspiration, articles, competitor analysis
├── decisions/       # Architecture/design decisions (why we chose X)
└── assets/          # Raw design assets (icons, logos, fonts) before import
```

## Rules for editing

- **Plain markdown only.** No HTML, no code unless inside fenced blocks.
- **Describe intent, not implementation.** Say "primary actions use the
  brand-600 color", not "`bg-[#4a4aff]`".
- **Version control is your friend.** Every edit is a git change Claude can
  review.
- **Never paste secrets** (tokens, API keys). Use `.env.local` for those.

## When something feels off

If Claude builds a component that contradicts a file in here, the **knowledge
file wins**. Ask Claude to re-read it and redo the component.
