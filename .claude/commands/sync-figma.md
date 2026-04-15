---
description: Sync a Figma file or component into the knowledgebase and (optionally) into code.
---

The user wants to sync something from Figma. There are three variants:

**A) Register a new Figma file**

Input: a Figma file URL.

1. Parse `fileKey` from the URL.
2. Call `mcp__figma__get_metadata` to confirm the file exists and grab its name.
3. Append a row to `knowledge/figma/registry.md` with: name, fileKey, URL, owner, purpose.
4. Ask the user what the file should be used for (marketing library, dashboard library, iconography, etc.) and set that as the purpose.
5. Commit the change with `docs(figma): register <name> file`.

**B) Build a component from a Figma node**

Input: a Figma node URL (with `node-id` query param).

Follow the full Figma-to-code workflow from root `CLAUDE.md` section 4:

1. Pre-flight reads (brand knowledge, tokens, existing components).
2. Parse fileKey + nodeId.
3. Call `get_design_context`, `get_variable_defs`, `get_code_connect_suggestions`.
4. Compare Figma variables to our tokens; flag mismatches.
5. Scaffold via `pnpm new:component <Name>`, then fill in real JSX + variants.
6. Update `knowledge/figma/components.md`.
7. Run `pnpm check`.
8. Report.

**C) Publish existing Code Connect mappings**

1. Run `pnpm figma:parse` to validate all `.figma.tsx` files.
2. If validation passes and the user has confirmed `FIGMA_ACCESS_TOKEN` is set, run `pnpm figma:publish`.
3. Report which mappings were published.
