# 🗺️ vueleaflet

<p align="center">
  <a href="https://github.com/brandonxiang/vueleaflet/blob/HEAD/LICENSE">
    <img src="https://img.shields.io/github/license/brandonxiang/vueleaflet" alt="license">
  </a>
  <a href="https://npmjs.org/package/vueleaflet">
    <img src="https://img.shields.io/npm/v/vueleaflet.svg" alt="npm version">
  </a>
  <a href="https://npmjs.org/package/vueleaflet">
    <img src="https://img.shields.io/npm/dw/vueleaflet" alt="weekly downloads">
  </a>
  <a href="https://twitter.com/intent/follow?screen_name=xwpisme">
    <img src="https://img.shields.io/twitter/follow/xwpisme?style=social&logo=twitter" alt="follow on Twitter">
  </a>
</p>

**Vue 3 components for building Leaflet maps with a declarative component API.**

`vueleaflet` wraps common Leaflet map primitives as Vue components, so maps can be composed with familiar templates, props, slots, and events. It is inspired by [react-leaflet](https://github.com/PaulLeCam/react-leaflet) and [vue-google-maps](https://github.com/GuillaumeLeclerc/vue-google-maps).

This branch uses **Leaflet 2.0.0-beta.5** and **Vue 3.6.0-rc.17**. Leaflet 2 is ESM-only and includes its own TypeScript types; use named imports and remove `@types/leaflet` when migrating. The `main` build no longer ships a UMD/CommonJS entry. The Vue components still use the Virtual DOM; see the [Vapor interop example](examples/vapor-smoke/README.md) for the tested setup.

## ✨ Highlights

- 🧩 **Declarative map composition** with Vue components.
- 🗂️ **Layer containers** via `LLayerGroup` and `LFeatureGroup`.
- 🛰️ **Raster and overlay support** for tile layers, WMS, image, video, and SVG overlays.
- 📍 **Marker, popup, tooltip, vector, and GeoJSON components** for common map workflows.
- 🎛️ **Built-in and custom controls** with Vue slot content, including fullscreen with Leaflet 2.
- 🔄 **Two-way map view binding**, reactive popup/tooltip slots, and reactive marker rotation.
- ⚡ **Vite Plus powered toolchain** with `vp` scripts for dev, build, and test.
- ✅ **Typed builds and unit tests** for safer library changes.

## 📦 Installation

```bash
npm install vueleaflet vue leaflet
```

Install the published release from npm. To try the Leaflet 2 features below, use a library build from this branch rather than assuming the current npm release includes them.

```ts
import 'leaflet/dist/leaflet.css'; // Leaflet CSS is required in your app entry.
```

## 🚀 Quick Start

```vue
<script setup lang="ts">
import { LMap, LTileLayer, LMarker, LPopup } from 'vueleaflet';
import 'leaflet/dist/leaflet.css';

const mapOptions = {
  center: [51.505, -0.09],
  zoom: 13,
};
</script>

<template>
  <LMap id="main-map" :options="mapOptions" style="height: 400px">
    <LTileLayer
      url-template="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      :options="{ attribution: '© OpenStreetMap contributors' }"
    />

    <LMarker id="london-marker" :latlng="[51.505, -0.09]">
      <LPopup :options="{ content: 'Hello from vueleaflet' }" />
    </LMarker>
  </LMap>
</template>
```

## 🧱 Component Coverage

| Category            | Components                                                                                                 |
| ------------------- | ---------------------------------------------------------------------------------------------------------- |
| 🗺️ Map              | `LMap`, `LPane`                                                                                            |
| 🗂️ Layer containers | `LLayerGroup`, `LFeatureGroup`                                                                             |
| 🧱 Raster layers    | `LTilelayer`, `LTileLayer`, `LTileLayerWMS`, `LGridLayer`                                                  |
| 🔌 Native layers    | `LNativeLayer`                                                                                             |
| Icons and renderers | `LIcon`, `LDivIcon`, `LCanvas`, `LSVG`                                                                     |
| 📍 Marker/overlays  | `LMarker`, `LPopup`, `LTooltip`, `LImageOverlay`, `LVideoOverlay`, `LSVGOverlay`                           |
| 📐 Vector layers    | `LCircle`, `LCircleMarker`, `LPolygon`, `LPolyline`, `LRectangle`, `LGeojson`                              |
| 🎛️ Controls         | `LControl`, `LControlAttribution`, `LControlLayers`, `LControlScale`, `LControlZoom`, `LControlFullscreen` |

See [docs/components.md](docs/components.md) for the full props and events reference.

## 🗂️ Layer Groups and Overlays

```vue
<template>
  <LMap id="overlay-map" :options="mapOptions" style="height: 400px">
    <LTileLayer
      url-template="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
    />

    <LLayerGroup>
      <LMarker id="group-marker" :latlng="[51.505, -0.09]" />
      <LCircle :latlng="[51.508, -0.11]" :options="{ radius: 500 }" />
    </LLayerGroup>

    <LImageOverlay
      url="https://leafletjs.com/examples/overlays/uqm_map_full.png"
      :bounds="[
        [51.49, -0.13],
        [51.52, -0.06],
      ]"
      :options="{ opacity: 0.35 }"
    />
  </LMap>
</template>
```

## 🎛️ Custom Controls

```vue
<template>
  <LMap id="control-map" :options="mapOptions" style="height: 400px">
    <LTileLayer
      url-template="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
    />

    <LControl position="topright">
      <button type="button">Reset view</button>
    </LControl>
  </LMap>
</template>
```

## 📚 Documentation

Start with the [documentation index](docs/README.md) for guides, the roadmap, and maintainer workflows.

- [Component reference](docs/components.md)
- [Changelog](CHANGELOG.md)
- [Interactive examples](https://vueleaflet.brandonxiang.top/#examples)
- [Experimental Vue Vapor compatibility check](examples/vapor-smoke/README.md)

## 🛠️ Development

```bash
# install dependencies
pnpm install

# run the example app
pnpm dev

# run unit tests
pnpm test

# build the library
pnpm build

# build the example app
pnpm build:example

# verify distribution artifacts
pnpm check:dist
```

## 🤝 Contributing

Pull requests are welcome. For component changes, please include focused tests and update the relevant docs or examples.

## 📄 License

[MIT](LICENSE)
