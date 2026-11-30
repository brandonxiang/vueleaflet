# Changelog

Notable changes to vueleaflet and its website. See the [Simplified Chinese changelog](https://github.com/brandonxiang/vueleaflet/blob/HEAD/docs/changelog.zh-CN.md) or read it on the [website](https://vueleaflet.brandonxiang.top/changelog/?lang=en).

## Unreleased

No unreleased changes yet.

## 4.0.0-beta.2 — 2026-11-30

Leaflet 2 preview for npm’s `next` tag. The default `latest` tag remains on the Leaflet 1 release.

### Added

- Added `LGridLayer` for custom tiles with cancellation, `LNativeLayer` for existing Leaflet layers, and slot-based `LIcon`, `LDivIcon`, `LCanvas`, and `LSVG` components. A custom tiles demo shows all six without a tile server.
- Added a bilingual changelog to the website, with links to published releases.
- Completed the bilingual component reference with forwarded events, public extension APIs, and an example of recoloring Leaflet’s built-in marker pin.
- Added syntax highlighting for the quick start, documentation, and interactive example source. Code blocks follow the site theme, and copying still returns plain source.

## 4.0.0-beta.1 — 2026-11-30

Published to npm under [`next`](https://www.npmjs.com/package/vueleaflet/v/4.0.0-beta.1). The default `latest` tag continues to use the Leaflet 1 release.

### Breaking changes

- Upgraded to Leaflet `2.0.0-beta.5` and Vue `3.6.0-rc.17`. Leaflet 2 ships its own TypeScript declarations and uses named imports; remove `@types/leaflet` when migrating.
- The package now ships ESM and TypeScript declarations only. The UMD bundle and CommonJS entry were removed.
- Prefer Leaflet 2 pointer events in new code. The existing Vue `@mouse*` listener names are still supported as compatibility aliases.

### Added

- `LMap` supports `v-model:center` and `v-model:zoom` for two-way view binding. Pass `options.translate` to localize Leaflet labels or a custom CRS class through `options.crs`.
- `LPopup` and `LTooltip` support reactive default slots, `options.content`, and standalone positions.
- Added `LControlFullscreen`, reactive marker rotation, and support for the Leaflet 2 layer-switcher title. Set a WMS parameter to `null` or `undefined` to omit it from requests.
- The website includes 12 interactive examples with copyable Vue source, a bilingual component reference, and a theme selector.
- Added a Vue Vapor interoperability demo. `vueleaflet` components still use the Virtual DOM; native Vapor support is not implied.

## 3.0.3 — 2026-05-10

Published on npm as the [Leaflet 1.9 release](https://www.npmjs.com/package/vueleaflet/v/3.0.3).

### Added

- Added `LLayerGroup`, `LFeatureGroup`, `LPane`, `LImageOverlay`, `LVideoOverlay`, `LSVGOverlay`, `LTileLayerWMS`, and `LControl`.
- Added the `LTileLayer` alias while retaining `LTilelayer`, and exposed common Leaflet events to Vue listeners.
- Added component documentation, CI, and lifecycle test coverage.

### Changed

- Shared layer lifecycle helpers manage attachment to the nearest parent and cleanup on unmount.
- Vector styles, common marker options, tile display settings, and GeoJSON data can update reactively.
- Moved the development toolchain to Vite+.

### Fixed

- `LMap` removes its Leaflet instance on unmount.
- Child layers wait for their parent container before attaching.

For older releases, see the [npm version history](https://www.npmjs.com/package/vueleaflet?activeTab=versions).
