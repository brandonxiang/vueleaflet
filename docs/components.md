# Component Reference

For installation and a first map, see the [quick start](../README.md). This reference describes the Leaflet 2 wrappers exported by `vueleaflet`. Options are initial values unless an update is documented.

- [Map and panes](#map)
- [Layer containers](#layer-containers)
- [Raster layers](#raster-layers)
- [Markers and overlays](#markers-and-overlays)
- [Vector layers and GeoJSON](#vector-layers)
- [Controls](#controls)

## Map

### `LMap`

| Prop      | Type               | Required | Description                                                             |
| --------- | ------------------ | -------- | ----------------------------------------------------------------------- |
| `id`      | `string`           | Yes      | DOM id used to create the Leaflet map.                                  |
| `options` | `MapOptions`       | No       | Initial options passed to `LeafletMap`.                                 |
| `center`  | `LatLngExpression` | No       | Reactive map center, initially taking precedence over `options.center`. |
| `zoom`    | `number`           | No       | Reactive zoom level, initially taking precedence over `options.zoom`.   |

Use `v-model:center` and `v-model:zoom` to sync map movement back to Vue state. Each model is optional. The map emits `update:center` as a `[latitude, longitude]` tuple and `update:zoom` as a number when the respective value changes after movement. Initialize the view with both a center and a zoom, using props, `options`, or a mix of the two.

```vue
<script setup lang="ts">
import type { LatLngTuple } from 'leaflet';
import { ref } from 'vue';
import { LMap } from 'vueleaflet';

const center = ref<LatLngTuple>([51.508, -0.111]);
const zoom = ref(13);
</script>

<template>
  <LMap
    id="my-map"
    v-model:center="center"
    v-model:zoom="zoom"
    style="height: 360px"
  />
</template>
```

Common events: `@click`, `@pointermove`, `@movestart`, `@move`, `@moveend`, `@zoomstart`, `@zoom`, `@zoomend`, `@layeradd`, `@layerremove`, `@enterfullscreen`, `@exitfullscreen`. Leaflet supplies `originalEvent` for user-initiated movement/zoom events. Older Vue `@mouse*` listeners are forwarded as aliases of the corresponding Leaflet 2 `pointer*` events; prefer the pointer names in new code.

Pass `options.translate: (text) => translatedText` at initialization to localize Leaflet’s built-in control and accessibility labels. Returning `undefined` leaves a string unchanged. For custom coordinate grids, pass a `ProjectedCRS` subclass as `options.crs` (the class itself, not an instance). Configure it with the projection, transformation and resolutions from your tile provider; see the [upstream `ProjectedCRS` example](https://github.com/Leaflet/Leaflet/blob/v2.0.0-beta.5/src/geo/crs/ProjectedCRS.js).

### `LPane`

| Prop        | Type            | Required | Description                               |
| ----------- | --------------- | -------- | ----------------------------------------- |
| `name`      | `string`        | Yes      | Pane name passed to `map.createPane`.     |
| `zIndex`    | `number`        | No       | Pane z-index.                             |
| `className` | `string`        | No       | Class name applied to the pane element.   |
| `style`     | `CSSProperties` | No       | Inline style applied to the pane element. |

## Layer Containers

### `LLayerGroup`

Wraps `LayerGroup`. Child layers are added to this group instead of the map.

### `LFeatureGroup`

Wraps `FeatureGroup`. Use it when child layers should share events or bounds behavior.

## Raster Layers

### `LTilelayer` / `LTileLayer`

| Prop          | Type               | Required | Description                                                              |
| ------------- | ------------------ | -------- | ------------------------------------------------------------------------ |
| `urlTemplate` | `string`           | Yes      | Tile URL template.                                                       |
| `options`     | `TileLayerOptions` | No       | Options passed to `TileLayer`. `opacity` and `zIndex` update reactively. |

Common events: `@click`, `@add`, `@remove`, `@popupopen`, `@tooltipopen`.

### `LTileLayerWMS`

| Prop      | Type         | Required | Description                                                                                              |
| --------- | ------------ | -------- | -------------------------------------------------------------------------------------------------------- |
| `baseUrl` | `string`     | Yes      | WMS service endpoint.                                                                                    |
| `options` | `WMSOptions` | No       | Options passed to `WMSTileLayer`. Set a WMS parameter to `null` or `undefined` to omit it from requests. |

## Markers and Overlays

### `LMarker`

| Prop       | Type               | Required | Description                                                                                                   |
| ---------- | ------------------ | -------- | ------------------------------------------------------------------------------------------------------------- |
| `id`       | `string`           | Yes      | Marker id used by nested popup and tooltip components.                                                        |
| `latlng`   | `LatLngExpression` | No       | Marker position. Required unless `position` is provided.                                                      |
| `position` | `LatLngExpression` | No       | Alias for `latlng`, kept for compatibility with older examples.                                               |
| `options`  | `MarkerOptions`    | No       | Options passed to `Marker`; `icon`, `opacity`, `zIndexOffset`, `draggable`, and `rotation` update reactively. |

Common events: `@click`, `@dragstart`, `@drag`, `@dragend`, `@move`, `@popupopen`, `@tooltipopen`.

Use `options.rotation` for an angle in degrees, or set it to `null` to clear rotation. Both rotation and replacing `options.icon` update reactively. Use `new DefaultIcon({ color: 'crimson' })` from Leaflet to tint the built-in SVG pin. `@dragstart` and `@movestart` include `originalEvent` when initiated by user input.

Dynamic marker lists can start empty and add markers later:

```vue
<template>
  <LMarker
    v-for="(params, user) in points"
    :id="user"
    :key="user"
    :position="params.pos"
  >
    <LTooltip :options="{ content: user }" />
  </LMarker>
</template>
```

### `LPopup`

| Prop      | Type               | Required | Description                                                                      |
| --------- | ------------------ | -------- | -------------------------------------------------------------------------------- |
| `latlng`  | `LatLngExpression` | No       | Reactive standalone popup position. When omitted, binds to the enclosing marker. |
| `options` | `PopupOptions`     | No       | Initial Leaflet popup options. `content` updates reactively.                     |

### `LTooltip`

| Prop      | Type               | Required | Description                                                                        |
| --------- | ------------------ | -------- | ---------------------------------------------------------------------------------- |
| `latlng`  | `LatLngExpression` | No       | Reactive standalone tooltip position. When omitted, binds to the enclosing marker. |
| `options` | `TooltipOptions`   | No       | Initial Leaflet tooltip options. `content` updates reactively.                     |

Both `LPopup` and `LTooltip` accept a **default slot** for reactive text or Vue components. The slot takes precedence over `options.content` and updates even while the overlay is open. Without a slot, existing `options.content` usage still works. Leaflet treats strings passed to `options.content` as HTML; use slot interpolation for untrusted text.

```vue
<template>
  <LMarker id="bus" :position="bus.position">
    <LPopup>
      <strong>{{ bus.name }}</strong>
      <p>{{ bus.status }}</p>
    </LPopup>
    <LTooltip>{{ bus.name }}</LTooltip>
  </LMarker>
</template>
```

### `LImageOverlay`

| Prop      | Type                     | Required | Description                       |
| --------- | ------------------------ | -------- | --------------------------------- |
| `url`     | `string`                 | Yes      | Image URL.                        |
| `bounds`  | `LatLngBoundsExpression` | Yes      | Image bounds.                     |
| `options` | `ImageOverlayOptions`    | No       | Options passed to `ImageOverlay`. |

### `LVideoOverlay`

| Prop      | Type                     | Required | Description                           |
| --------- | ------------------------ | -------- | ------------------------------------- |
| `url`     | `string` or `string[]`   | Yes      | Video URL or a list of fallback URLs. |
| `bounds`  | `LatLngBoundsExpression` | Yes      | Video bounds.                         |
| `options` | `VideoOverlayOptions`    | No       | Options passed to `VideoOverlay`.     |

### `LSVGOverlay`

| Prop      | Type                     | Required | Description                                                        |
| --------- | ------------------------ | -------- | ------------------------------------------------------------------ |
| `svg`     | `string` or `SVGElement` | Yes      | An SVG element or trusted SVG XML with the SVG namespace declared. |
| `bounds`  | `LatLngBoundsExpression` | Yes      | SVG bounds.                                                        |
| `options` | `ImageOverlayOptions`    | No       | Options passed to `SVGOverlay`.                                    |

Overlay events: `@click`, `@add`, `@remove`, `@popupopen`, `@tooltipopen`.

## Vector Layers

### `LCircle`

| Prop      | Type               | Required | Description                                                       |
| --------- | ------------------ | -------- | ----------------------------------------------------------------- |
| `latlng`  | `LatLngExpression` | Yes      | Circle center.                                                    |
| `options` | `CircleOptions`    | No       | Options passed to `Circle`; style and `radius` update reactively. |

### `LCircleMarker`

| Prop      | Type                  | Required | Description                                                             |
| --------- | --------------------- | -------- | ----------------------------------------------------------------------- |
| `latlng`  | `LatLngExpression`    | Yes      | Circle marker center.                                                   |
| `options` | `CircleMarkerOptions` | No       | Options passed to `CircleMarker`; style and `radius` update reactively. |

### `LPolygon`

| Prop      | Type                                                                   | Required | Description                                            |
| --------- | ---------------------------------------------------------------------- | -------- | ------------------------------------------------------ |
| `latlngs` | `LatLngExpression[] \| LatLngExpression[][] \| LatLngExpression[][][]` | Yes      | Polygon coordinates.                                   |
| `options` | `PolylineOptions`                                                      | No       | Options passed to `Polygon`; style updates reactively. |

### `LPolyline`

| Prop      | Type                                         | Required | Description                                             |
| --------- | -------------------------------------------- | -------- | ------------------------------------------------------- |
| `latlngs` | `LatLngExpression[] \| LatLngExpression[][]` | Yes      | Polyline coordinates.                                   |
| `options` | `PolylineOptions`                            | No       | Options passed to `Polyline`; style updates reactively. |

### `LRectangle`

| Prop           | Type                     | Required | Description                                              |
| -------------- | ------------------------ | -------- | -------------------------------------------------------- |
| `latLngBounds` | `LatLngBoundsExpression` | Yes      | Rectangle bounds.                                        |
| `options`      | `PolylineOptions`        | No       | Options passed to `Rectangle`; style updates reactively. |

### `LGeojson`

| Prop           | Type                       | Required | Description                                                  |
| -------------- | -------------------------- | -------- | ------------------------------------------------------------ |
| `geojson`      | `GeoJSON` (from `geojson`) | Yes      | Reactive GeoJSON data.                                       |
| `options`      | `GeoJSONOptions`           | No       | Initial options passed to Leaflet's `GeoJSON` layer.         |
| `featureIdKey` | `string`                   | No       | Property used when `Feature.id` is absent. Defaults to `id`. |

For a `FeatureCollection`, give each feature a unique string or number ID, either as `Feature.id` or in the configured property. On data updates, `LGeojson` removes missing features and rebuilds the layers for incoming features, including those with existing IDs. Other GeoJSON values, or collections with missing IDs, cause a full layer refresh.

Vector events: `@click`, `@add`, `@remove`, `@popupopen`, `@tooltipopen`.

## Controls

### `LControl`

| Prop       | Type              | Required | Description                               |
| ---------- | ----------------- | -------- | ----------------------------------------- |
| `position` | `ControlPosition` | No       | Control position. Defaults to `topright`. |

Use the default slot for custom control content.

### Built-in Controls

| Component             | Leaflet class        | Options prop                |
| --------------------- | -------------------- | --------------------------- |
| `LControlAttribution` | `AttributionControl` | `AttributionControlOptions` |
| `LControlLayers`      | `LayersControl`      | `LayersControlOptions`      |
| `LControlScale`       | `ScaleControl`       | `ScaleControlOptions`       |
| `LControlZoom`        | `ZoomControl`        | `ZoomControlOptions`        |
| `LControlFullscreen`  | `FullscreenControl`  | `FullscreenControlOptions`  |

Nest `<LControlFullscreen />` inside `LMap`. Pass `:options="{ pseudo: true }"` to use CSS fullscreen instead of the browser Fullscreen API. Listen for `@enterfullscreen` and `@exitfullscreen` on `LMap`. `LControlLayers` accepts the new `options.title` for the collapsed toggle.
