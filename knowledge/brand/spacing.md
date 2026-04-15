# Spacing

Tailwind v4's default spacing scale drives layout. We don't override it —
instead, we **use it consistently**.

| Token        | Value  | Common usage                        |
| ------------ | ------ | ----------------------------------- |
| `space-0.5`  | 2px    | Hairline separators                 |
| `space-1`    | 4px    | Icon padding                        |
| `space-2`    | 8px    | Tight inline groups                 |
| `space-3`    | 12px   | Default inline gap                  |
| `space-4`    | 16px   | Card padding (mobile)               |
| `space-6`    | 24px   | Card padding (desktop), form rows   |
| `space-8`    | 32px   | Section gaps within a card          |
| `space-12`   | 48px   | Page section spacing                |
| `space-16`   | 64px   | Marketing section padding           |
| `space-24`   | 96px   | Hero vertical rhythm                |

## Layout rules

- **Base unit:** 4px. Nothing smaller than 4px (except hairline 1px/2px).
- **Cards:** padding `p-6`, gap between title + description `gap-1.5`.
- **Forms:** label → input gap `gap-2`, input → helper gap `gap-1`,
  field → field gap `gap-4`.
- **Grids:** prefer `grid gap-6` on desktop, `gap-4` on mobile.
- **Max container width:** `max-w-6xl` (1152px) for marketing and dashboard.
