/**
 * Figma Code Connect — Button
 *
 * Replace the URL below with the actual Figma Button component node once the
 * brand's Figma library exists. The shape of the map stays the same:
 *
 *   1. `figma.connect(Component, "<figma-node-url>", { props, example })`
 *   2. `props` maps Figma variant names → code props
 *   3. `example` renders the code snippet Figma's Dev Mode will show
 *
 * Publish with: `pnpm figma:publish` (requires FIGMA_ACCESS_TOKEN).
 */
import figma from "@figma/code-connect";

import { Button } from "@/components/ui/button";

figma.connect(
  Button,
  "https://www.figma.com/file/PLACEHOLDER_FILE_KEY/Cosmo?node-id=0%3A1",
  {
    props: {
      variant: figma.enum("Variant", {
        Default: "default",
        Secondary: "secondary",
        Destructive: "destructive",
        Outline: "outline",
        Ghost: "ghost",
        Link: "link",
      }),
      size: figma.enum("Size", {
        Small: "sm",
        Medium: "md",
        Large: "lg",
        Icon: "icon",
      }),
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
