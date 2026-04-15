# Component Authoring Rules

Applies to every file under `src/components/`. Read the root `CLAUDE.md`
first.

## File layout

```
src/components/
├── ui/            # shadcn primitives (Button, Input, Card, …)
├── patterns/      # Composed, brand-specific patterns (PricingCard, HeroBlock)
└── marketing/     # Marketing-only blocks (Nav, Footer, CTA)
```

- **Primitives** go in `ui/`. They accept data via props, have no side
  effects, and do not reach into context for business state.
- **Patterns** compose primitives. They may own local state.
- **Marketing blocks** are allowed to reach into marketing data (content,
  CMS entries) but not app state.

## The four-file rule

Every new component MUST ship with, in the same commit:

1. `name.tsx`            — the component itself
2. `name.stories.tsx`    — Storybook story per variant + `AllVariants`
3. `name.test.tsx`       — Vitest + Testing Library tests
4. `figma/components/name.figma.tsx` — Figma Code Connect mapping

If the Figma URL is not known yet, use a placeholder URL and leave a
`TODO` comment — **but do not skip the file**.

## Naming

- Filename: `kebab-case.tsx`
- Export: `PascalCase`
- Test file: `name.test.tsx`
- Story file: `name.stories.tsx`
- Props interface: `export interface NameProps extends ... { ... }`

## cva pattern

```tsx
const nameVariants = cva(
  "base classes here",
  {
    variants: {
      variant: { default: "...", ghost: "..." },
      size: { sm: "...", md: "...", lg: "..." },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
);

export interface NameProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof nameVariants> { /* ... */ }

function Name({ className, variant, size, ...props }: NameProps) {
  return (
    <div
      data-slot="name"
      className={cn(nameVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Name, nameVariants };
```

## Styling rules (hard)

- Use **only** classes that reference semantic tokens (`bg-primary`,
  `text-muted-foreground`, `border-border`, `ring-ring`).
- **Never** write raw hex or arbitrary values. If you need a value that
  doesn't exist, stop and add it to `src/styles/tokens.css` first.
- Always include `focus-visible:` styles on interactive elements.
- Always include `disabled:` styles on form elements.

## Testing coverage

At minimum, each primitive test file should cover:

- [x] Renders with default props
- [x] Renders each variant (often via `it.each`)
- [x] Renders disabled / invalid state (form primitives)
- [x] Fires the relevant event (click, change, submit) at least once

Skip snapshot tests. They're noise and block refactors.

## Imports

Order (enforced by Biome assist `organizeImports`):

1. External packages
2. Blank line
3. `@/` aliases
4. Blank line
5. Relative imports
