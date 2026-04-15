# Raw Assets

Drop source files here before they're imported into the runtime app.

```
knowledge/assets/
├── icons/         # Raw SVGs from Figma (pre-optimization)
├── logos/         # Logo master files (SVG, AI, PNG)
└── fonts/         # Web font files (woff2, woff, ttf, otf)
```

## Workflow

1. **Icons.** Drop an SVG here and ask Claude: *"Optimize this icon and
   move it to `public/icons/`"*. Claude will SVGO-clean it, give it a
   kebab-case name, and update the icon registry if one exists.
2. **Fonts.** Drop a woff2 here and ask Claude to self-host via
   `next/font/local` and update `src/styles/tokens.css` with the
   `--font-*` variables.
3. **Logos.** Keep the masters here forever. Claude exports web versions
   to `public/images/` on demand.
