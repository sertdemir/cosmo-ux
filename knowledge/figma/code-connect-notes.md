# Code Connect — Conventions & Gotchas

## Authoring rules

- Every file in `figma/components/` must end in `.figma.tsx`.
- Import the real code component from `@/components/ui/...`.
- Keep the `example` function **one-to-one** with the component JSX — no
  extra wrappers, no state.
- Map Figma "Variant" names to the TypeScript union values exactly.

## Publish

```
pnpm figma:publish
```

Requires `FIGMA_ACCESS_TOKEN` in `.env.local`. CI only runs
`pnpm figma:parse` (read-only validation).

## Common pitfalls

- **Figma variant name has a space.** Escape it in the TS key or rename the
  Figma variant without the space.
- **Boolean properties.** Use `figma.boolean("Disabled")`, not
  `figma.enum({ true: "true", false: "false" })`.
- **Nested instances.** Prefer `figma.instance("Icon")` for slot
  replacements.
- **Node URL must point to a published component**, not an instance or frame.
