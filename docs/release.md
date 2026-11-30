# Release Workflow

Use the [changelog](../CHANGELOG.md) as the source of truth for release notes. Keep the [Simplified Chinese translation](changelog.zh-CN.md) in sync; the website renders both Markdown files directly. The package currently ships an ESM bundle and TypeScript declarations; it does not ship CommonJS or UMD builds.

## Before a release

1. Move the entries being released from `Unreleased` into a versioned section, for example `## 3.1.0 - 2026-05-10`. Call out breaking changes and any migration steps.
2. Run verification from the repository root:

   ```bash
   vp check
   vp test run
   vpr build:example
   vpr check:dist
   ```

3. Confirm `vpr check:dist` builds and validates `dist/vueleaflet.es.js` and `dist/index.d.ts`.
4. Use the repository's [release-it configuration](../.release-it.json) for the release. Review the intended version and registry before publishing. The [Pages workflow](../.github/workflows/pages.yml) deploys the website separately from npm releases.

## Changelog categories

- `Added` for new components, options, events, and docs.
- `Changed` for behavior changes that preserve compatibility.
- `Fixed` for bug fixes.
- `Removed` only for breaking removals.
