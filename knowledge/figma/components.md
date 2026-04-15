# Figma ↔ Code Component Map

One row per Figma component that has a code counterpart. Updated automatically
whenever Claude creates a new component via the design-to-code workflow.

| Figma component | Figma file | Node ID | Code path | Code Connect file | Status |
| --------------- | ---------- | ------- | --------- | ----------------- | ------ |
| Button          | _placeholder_ | _placeholder_ | `src/components/ui/button.tsx` | `figma/components/button.figma.tsx` | Scaffolded, awaiting real Figma node |
| Input           | _TODO_ | _TODO_ | `src/components/ui/input.tsx` | _TODO_ | Scaffolded |
| Card            | _TODO_ | _TODO_ | `src/components/ui/card.tsx` | _TODO_ | Scaffolded |
| Badge           | _TODO_ | _TODO_ | `src/components/ui/badge.tsx` | _TODO_ | Scaffolded |

## Update protocol

1. When building a new component from a Figma URL, Claude creates:
   - the `.tsx` file at `src/components/ui/`
   - the `.stories.tsx` file
   - the `.test.tsx` file
   - the `.figma.tsx` Code Connect mapping
2. Claude then appends a row here with the real Figma file name, node ID,
   and paths.
3. Run `pnpm figma:publish` to push the mapping to Figma (requires
   `FIGMA_ACCESS_TOKEN`).
