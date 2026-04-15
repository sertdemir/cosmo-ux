# Figma Code Connect Rules

Applies to every file under `figma/`. Read the root `CLAUDE.md` first.

## What lives here

- `figma/components/*.figma.tsx` — one file per code-connected component.
- Each file maps a Figma component (by file + node URL) to the real
  React component at `src/components/ui/*`.

## Authoring template

```tsx
import figma from "@figma/code-connect";

import { Button } from "@/components/ui/button";

figma.connect(
  Button,
  "https://www.figma.com/file/FILE_KEY/Cosmo?node-id=NODE_ID",
  {
    props: {
      variant: figma.enum("Variant", { Default: "default", Ghost: "ghost" }),
      size: figma.enum("Size", { Small: "sm", Medium: "md" }),
      disabled: figma.boolean("Disabled"),
      children: figma.string("Label"),
    },
    example: ({ variant, size, disabled, children }) => (
      <Button variant={variant} size={size} disabled={disabled}>
        {children}
      </Button>
    ),
  },
);
```

## Rules

- **One file per code component.** Multiple Figma instances that map to
  the same code component go into the same file with multiple
  `figma.connect(...)` calls.
- **Always import the real component** from `@/components/ui/...`. Never
  duplicate JSX.
- **`example` must be 1:1 with real usage** — no wrapping divs, no extra
  state.
- **Figma Variant names → TS union values** must match exactly (casing,
  hyphens, spaces).
- **Booleans** use `figma.boolean("PropName")`, not enums.
- **Slotted children** use `figma.instance("Slot Name")`.
- The Figma URL must point to a **published component**, not a frame
  instance or detached copy.

## Publishing

```
pnpm figma:publish
```

Requires `FIGMA_ACCESS_TOKEN` in `.env.local`. CI validates files with
`pnpm figma:parse` but does not publish automatically.

## Updating mappings

When a Figma component changes (new variant, renamed prop):

1. Update the `.figma.tsx` file.
2. Update the real code component to match.
3. Update `knowledge/figma/components.md` row.
4. Run `pnpm figma:publish`.
