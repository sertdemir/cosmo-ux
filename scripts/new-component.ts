#!/usr/bin/env tsx
/**
 * new-component.ts — scaffolds a new UI primitive.
 *
 * Usage:
 *   pnpm new:component Switch
 *
 * Creates (and will not overwrite) four files:
 *   src/components/ui/<name>.tsx
 *   src/components/ui/<name>.stories.tsx
 *   src/components/ui/<name>.test.tsx
 *   figma/components/<name>.figma.tsx
 */
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");

const rawName = process.argv[2];
if (!rawName) {
  console.error("Usage: pnpm new:component <ComponentName>");
  process.exit(1);
}

const Pascal = rawName.charAt(0).toUpperCase() + rawName.slice(1);
const kebab = Pascal.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase();

const componentPath = resolve(ROOT, `src/components/ui/${kebab}.tsx`);
const storyPath = resolve(ROOT, `src/components/ui/${kebab}.stories.tsx`);
const testPath = resolve(ROOT, `src/components/ui/${kebab}.test.tsx`);
const figmaPath = resolve(ROOT, `figma/components/${kebab}.figma.tsx`);

const files: { path: string; content: string }[] = [
  {
    path: componentPath,
    content: `import { type VariantProps, cva } from "class-variance-authority";
import type * as React from "react";

import { cn } from "@/lib/utils";

const ${kebab.replace(/-/g, "")}Variants = cva(
  "inline-flex items-center",
  {
    variants: {
      variant: {
        default: "bg-secondary text-secondary-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface ${Pascal}Props
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof ${kebab.replace(/-/g, "")}Variants> {}

function ${Pascal}({ className, variant, ...props }: ${Pascal}Props) {
  return (
    <div
      data-slot="${kebab}"
      className={cn(${kebab.replace(/-/g, "")}Variants({ variant }), className)}
      {...props}
    />
  );
}

export { ${Pascal}, ${kebab.replace(/-/g, "")}Variants };
`,
  },
  {
    path: storyPath,
    content: `import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { ${Pascal} } from "./${kebab}";

const meta = {
  title: "UI/${Pascal}",
  component: ${Pascal},
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  args: { children: "${Pascal}" },
} satisfies Meta<typeof ${Pascal}>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <${Pascal}>Default</${Pascal}>
    </div>
  ),
};
`,
  },
  {
    path: testPath,
    content: `import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ${Pascal} } from "./${kebab}";

describe("${Pascal}", () => {
  it("renders children", () => {
    render(<${Pascal}>Hello</${Pascal}>);
    expect(screen.getByText("Hello")).toBeInTheDocument();
  });
});
`,
  },
  {
    path: figmaPath,
    content: `/**
 * Figma Code Connect — ${Pascal}
 * TODO: replace the placeholder node URL once the Figma component exists.
 */
import figma from "@figma/code-connect";

import { ${Pascal} } from "@/components/ui/${kebab}";

figma.connect(
  ${Pascal},
  "https://www.figma.com/file/PLACEHOLDER_FILE_KEY/Cosmo?node-id=0%3A1",
  {
    props: {
      children: figma.string("Label"),
    },
    example: ({ children }) => <${Pascal}>{children}</${Pascal}>,
  },
);
`,
  },
];

const skipped: string[] = [];
const created: string[] = [];

for (const { path, content } of files) {
  if (existsSync(path)) {
    skipped.push(path);
    continue;
  }
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, content, "utf8");
  created.push(path);
}

console.log(`\u2713 scaffolded ${Pascal} (${kebab})`);
if (created.length > 0) {
  console.log("\nCreated:");
  for (const f of created) console.log(`  - ${f.replace(`${ROOT}/`, "")}`);
}
if (skipped.length > 0) {
  console.log("\nSkipped (already exists):");
  for (const f of skipped) console.log(`  - ${f.replace(`${ROOT}/`, "")}`);
}
console.log(
  "\nNext steps:\n  1. Fill in the component JSX based on the Figma design.\n  2. Add variant options to the cva block.\n  3. Add stories for each variant.\n  4. Update knowledge/figma/components.md with the real mapping.\n  5. Run: pnpm check",
);
