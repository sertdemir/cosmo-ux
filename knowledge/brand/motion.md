# Motion

Subtle, purposeful, brief.

## Durations

| Token | Value | Usage                                  |
| ----- | ----- | -------------------------------------- |
| `75`  | 75ms  | Hover tints                            |
| `150` | 150ms | Button state transitions (default)     |
| `200` | 200ms | Popover/tooltip entrances              |
| `300` | 300ms | Modal entrances                        |
| `500` | 500ms | Page-level transitions                 |
| `700` | 700ms | Hero illustrations, micro-interactions |

Map to Tailwind's `duration-*` utilities.

## Easings

| CSS var              | Curve                         | Usage                  |
| -------------------- | ----------------------------- | ---------------------- |
| `--ease-out-soft`    | `cubic-bezier(0.22, 1, 0.36, 1)` | Entrances / reveals   |
| `--ease-in-out-soft` | `cubic-bezier(0.65, 0, 0.35, 1)` | Two-way transitions   |
| (default Tailwind)   | `ease-in-out`                 | Safe fallback          |

## Rules

- **Never animate layout** (width, height, top). Animate `transform` and
  `opacity` instead.
- **Respect `prefers-reduced-motion`.** Wrap any non-essential animation in
  `motion-safe:` or a media query.
- **No bouncing, no parallax** in the dashboard. Marketing can use subtle
  reveals.
- **No auto-playing full-screen animations.**
