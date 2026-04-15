/**
 * TypeScript mirror of `src/styles/tokens.css`.
 *
 * Use these when tokens must be referenced in TS (Storybook themes, chart
 * libraries, inline styles). ALWAYS prefer Tailwind utility classes in JSX.
 *
 * Keeping this file in sync with `tokens.css` is a hard rule in CLAUDE.md —
 * any change to `tokens.css` must update this file in the same commit.
 */

export const colors = {
  // Semantic — use these 99% of the time
  background: "var(--color-background)",
  foreground: "var(--color-foreground)",
  card: "var(--color-card)",
  cardForeground: "var(--color-card-foreground)",
  popover: "var(--color-popover)",
  popoverForeground: "var(--color-popover-foreground)",
  primary: "var(--color-primary)",
  primaryForeground: "var(--color-primary-foreground)",
  secondary: "var(--color-secondary)",
  secondaryForeground: "var(--color-secondary-foreground)",
  muted: "var(--color-muted)",
  mutedForeground: "var(--color-muted-foreground)",
  accent: "var(--color-accent)",
  accentForeground: "var(--color-accent-foreground)",
  destructive: "var(--color-destructive)",
  destructiveForeground: "var(--color-destructive-foreground)",
  success: "var(--color-success)",
  warning: "var(--color-warning)",
  info: "var(--color-info)",
  border: "var(--color-border)",
  input: "var(--color-input)",
  ring: "var(--color-ring)",
} as const;

export const radii = {
  sm: "var(--radius-sm)",
  md: "var(--radius-md)",
  lg: "var(--radius-lg)",
  xl: "var(--radius-xl)",
} as const;

export const fonts = {
  sans: "var(--font-sans)",
  mono: "var(--font-mono)",
  display: "var(--font-display)",
} as const;

export const motion = {
  easeOutSoft: "var(--ease-out-soft)",
  easeInOutSoft: "var(--ease-in-out-soft)",
} as const;

export const tokens = { colors, radii, fonts, motion } as const;
export type Tokens = typeof tokens;
