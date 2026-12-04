# Fork notes

A personal fork of [kepano/obsidian-hider](https://github.com/kepano/obsidian-hider), not distributed through the community store. Upstream remote: `upstream` (`master`); the fork's branch is also `master`. Last synced with upstream 1.7.1 (418f01f, Aug 2026).

## What the fork changed

- **Own plugin id:** `obsidian-hider-fork`, so it never collides with community Hider. Name, author and README credits stay upstream's.
- **Tooling:** source in `src/`, built with Rollup into `dist/`, ESLint flat config, Prettier, strict tsconfig, 2-space indent, matching the other plugins. No release workflow, no `versions.json`, no `npm version` script: bump `manifest.json` by hand.
- **Styles:** dropped upstream's macOS `--frame-left-space` override (66599bd).
- **Code:** commands share one `toggle()`, body classes live in one `BODY_CLASSES` map, and `onunload` removes them.

## Syncing with upstream

**Never take** upstream's version fields, plugin id, esbuild config or release workflow.

Upstream's files are tab/single-quote formatted and the fork's are Prettier-formatted, so port the fix, not the diff. Most upstream changes are `styles.css` selector tweaks, which apply nearly as is.

## Build and test

- `npm run build`: tsc, eslint, prettier check and rollup into `dist/`
- `npm run deploy`: build, then copy into the vault set by `VAULT_PATH` in `.env`
- Anything Obsidian-facing also gets checked in the running app; see `CLAUDE.md`.
