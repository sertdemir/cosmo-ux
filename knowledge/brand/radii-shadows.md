# Radii & Shadows

## Corner radius scale

Driven by the CSS variable `--radius` (default `0.625rem` / 10px) and the
derived `radius-sm`, `radius-md`, `radius-lg`, `radius-xl` tokens.

| Token       | Value          | Usage                               |
| ----------- | -------------- | ----------------------------------- |
| `radius-sm` | `calc(--radius − 4px)` | Inputs, compact controls    |
| `radius-md` | `calc(--radius − 2px)` | Buttons, small cards        |
| `radius-lg` | `var(--radius)`        | Cards, dialogs              |
| `radius-xl` | `calc(--radius + 4px)` | Hero cards, illustrations   |

Rule of thumb: the larger the surface, the larger the radius. Don't mix
multiple radii on neighboring elements.

## Elevation / shadow scale

Tailwind's default shadow utilities, used sparingly.

| Utility       | Usage                                      |
| ------------- | ------------------------------------------ |
| `shadow-xs`   | Inputs on focus                            |
| `shadow-sm`   | Default cards, buttons                     |
| `shadow-md`   | Raised cards, modals                       |
| `shadow-lg`   | Popovers, dropdowns                        |
| `shadow-xl`   | Hero imagery, marketing features           |
| `shadow-none` | Inside dark surfaces (rely on borders)     |

## Principles

- **Borders first, shadows second.** Prefer `border-border` for structure.
- **Shadows never carry color** — keep them neutral.
- **Dark mode:** reduce shadow intensity, lean on borders with white/10.
