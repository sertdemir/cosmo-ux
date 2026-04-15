---
description: Scaffold a new UI primitive with component, story, test, and Figma Code Connect map.
---

The user wants to create a new design system primitive.

**Steps:**

1. Ask for the component name in PascalCase if not already provided (e.g. "Switch", "Alert", "Tooltip").
2. Read `src/components/CLAUDE.md` and `knowledge/brand/colors.md` for context.
3. Check `src/components/ui/` to confirm the component does not already exist. If it does, extend it instead.
4. Run `pnpm new:component <Name>` to scaffold the four files.
5. If the user provided a Figma URL, read it via the Figma MCP (`get_design_context`, `get_variable_defs`) and replace the scaffolded cva block + example with the real design.
6. Fill in real variants in the `.stories.tsx` file.
7. Add appropriate tests in `.test.tsx`.
8. Update `knowledge/figma/components.md` with a new row.
9. Run `pnpm check` to confirm everything is green.
10. Report the result to the user including:
    - Component name
    - Variants added
    - Tokens used
    - Any Figma-token mismatches
    - Storybook path (`http://localhost:6006/?path=/story/ui-<name>--default`)

Never silently add new tokens — flag them first.
