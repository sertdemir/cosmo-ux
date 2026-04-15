# Figma File Registry

Every Figma file we treat as source-of-truth gets a row here. Claude reads
this before touching any design-to-code work.

## Files

| Name | fileKey | URL | Branch | Last synced | Owner | Purpose |
| ---- | ------- | --- | ------ | ----------- | ----- | ------- |
| _(empty — add the first file below)_ | | | | | | |

## How to add a file

1. Open the Figma file, copy its URL.
2. Ask Claude: *"Bitte diese Figma-URL in die Registry aufnehmen: {URL}
   (Zweck: Marketing-Library)."*
3. Claude parses the URL, extracts `fileKey`, calls
   `mcp__figma__get_metadata` to confirm the file exists, and appends a row.

## URL → fileKey reference

- `figma.com/design/:fileKey/:fileName?node-id=X-Y` — use `:fileKey`; convert
  dashes to colons in `node-id` (`X-Y` → `X:Y`).
- `figma.com/design/:fileKey/branch/:branchKey/...` — use `:branchKey` when
  working on a branch.
- `figma.com/make/:makeFileKey/...` — use `:makeFileKey`.
- `figma.com/board/:fileKey/...` — FigJam, use `get_figjam` tool.
