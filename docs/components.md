# Component Reference

For installation and a first map, see the [quick start](../README.md). This reference describes the Leaflet 2 wrappers exported by `vueleaflet`. Props are read at initialization unless marked reactive. Optional props have no wrapper default unless noted; see the [Leaflet 2 reference](https://leafletjs.com/reference-2.0.0.html) for native options and defaults.

- [Map and panes](#map)
- [Layer containers](#layer-containers)
- [Raster layers](#raster-layers)
- [Markers and overlays](#markers-and-overlays)
- [Vector layers and GeoJSON](#vector-layers)
- [Controls](#controls)
- [Custom layers, icons and renderers](#custom-layers-icons-and-renderers)
- [Extension API](#extension-api)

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

Forwarded Leaflet events: `@click`, `@dblclick`, `@contextmenu`, `@pointerdown`, `@pointerup`, `@pointerover`, `@pointerout`, `@pointermove`, `@movestart`, `@move`, `@moveend`, `@zoomstart`, `@zoom`, `@zoomend`, `@layeradd`, `@layerremove`, `@enterfullscreen`, `@exitfullscreen`, `@load`, and `@unload`. Vue model events: `@update:center` and `@update:zoom`.

Leaflet events retain their original payload. On components that forward pointer events, `@mousedown`, `@mouseup`, `@mouseover`, `@mouseout`, and `@mousemove` are aliases for the corresponding `@pointer*` listeners. Prefer the pointer names in new code.

Place layers, panes, and controls in the default slot. Template refs expose `id` and `category: 'map'`, not the native instance; see [Extension API](#extension-api).

Pass `options.translate: (text) => translatedText` at initialization to localize Leaflet’s built-in control and accessibility labels. Returning `undefined` leaves a string unchanged. For custom coordinate grids, pass a `ProjectedCRS` subclass as `options.crs` (the class itself, not an instance). Configure it with the projection, transformation and resolutions from your tile provider; see the [upstream `ProjectedCRS` example](https://github.com/Leaflet/Leaflet/blob/v2.0.0-beta.5/src/geo/crs/ProjectedCRS.js).

### `LPane`

| Prop        | Type            | Required | Description                                                                  |
| ----------- | --------------- | -------- | ---------------------------------------------------------------------------- |
| `name`      | `string`        | Yes      | Pane name passed to `map.createPane` at initialization.                      |
| `zIndex`    | `number`        | No       | Reactive stacking order.                                                     |
| `className` | `string`        | No       | Replaces the pane’s classes when a non-empty value is supplied.              |
| `style`     | `CSSProperties` | No       | Reactive inline styles; omitted keys do not clear previously applied styles. |

## Layer Containers

### `LLayerGroup`

Wraps `LayerGroup`. The optional `options: LayerOptions` prop is read at initialization. Layers in the default slot are added to this group instead of directly to the map.

### `LFeatureGroup`

Wraps `FeatureGroup`. The optional `options: LayerOptions` prop is read at initialization; place child layers in the default slot. The native group can aggregate bounds and propagate events, but this wrapper does not forward group events to Vue listeners. Listen on its child components for Vue events.

## Raster Layers

### `LTilelayer` / `LTileLayer`

| Prop          | Type               | Required | Description                                                              |
| ------------- | ------------------ | -------- | ------------------------------------------------------------------------ |
| `urlTemplate` | `string`           | Yes      | Reactive tile URL template.                                              |
| `options`     | `TileLayerOptions` | No       | Options passed to `TileLayer`. `opacity` and `zIndex` update reactively. |

These wrappers forward the [shared layer events](#shared-layer-events).

### `LTileLayerWMS`

| Prop      | Type         | Required | Description                                                                                     |
| --------- | ------------ | -------- | ----------------------------------------------------------------------------------------------- |
| `baseUrl` | `string`     | Yes      | Reactive WMS service endpoint.                                                                  |
| `options` | `WMSOptions` | No       | WMS request parameters update reactively; inherited tile layer options are initialization-only. |

Set a WMS parameter to `null` or `undefined` explicitly to omit it from requests. Dropping the property from `options` does not clear the previous value. This wrapper forwards the [shared layer events](#shared-layer-events).

## Markers and Overlays

### `LMarker`

| Prop       | Type               | Required | Description                                                                                                   |
| ---------- | ------------------ | -------- | ------------------------------------------------------------------------------------------------------------- |
| `id`       | `string`           | Yes      | Marker id used by nested popup and tooltip components.                                                        |
| `latlng`   | `LatLngExpression` | No       | Marker position. Required unless `position` is provided.                                                      |
| `position` | `LatLngExpression` | No       | Alias for `latlng`, kept for compatibility with older examples.                                               |
| `options`  | `MarkerOptions`    | No       | Options passed to `Marker`; `icon`, `opacity`, `zIndexOffset`, `draggable`, and `rotation` update reactively. |

The marker is created when either position prop becomes available. When both are provided, `latlng` takes precedence.

`LMarker` forwards the [shared layer events](#shared-layer-events) plus `@dragstart`, `@drag`, `@dragend`, `@movestart`, and `@move`. Nest an `LPopup` or `LTooltip` in its default slot. Template refs expose `id` and `category: 'marker'`, not the native instance; see [Extension API](#extension-api).

Use `options.rotation` for an angle in degrees, or set it to `null` to clear rotation. `@dragstart` and `@movestart` include `originalEvent` when initiated by user input.

#### Color the built-in pin

Leaflet 2’s [`DefaultIcon`](https://leafletjs.com/reference.html#defaulticon) uses an inline SVG, so you can set a color without providing an image. Place this marker inside `LMap`:

```vue
<script setup lang="ts">
import { DefaultIcon } from 'leaflet';
import { LMarker } from 'vueleaflet';

const pin = new DefaultIcon({ color: 'crimson' });
</script>

<template>
  <LMarker
    id="colored-pin"
    :latlng="[51.505, -0.09]"
    :options="{ icon: pin }"
  />
</template>
```

To change the color later, replace `options.icon` with a new `DefaultIcon` instance rather than mutating the existing icon. See both colors in the [bus playback demo](https://vueleaflet.brandonxiang.top/?demo=bus#examples). For custom images or HTML, see [`LIcon` and `LDivIcon`](#licon-and-ldivicon).

#### Dynamic marker lists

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

Both `LPopup` and `LTooltip` accept a **default slot** for reactive text or Vue components. The slot takes precedence over `options.content` and updates even while the overlay is open. Without a slot, existing `options.content` usage still works. Leaflet treats strings passed to `options.content` as HTML. Use slot interpolation for untrusted text. For nested overlays, listen for `@popupopen`, `@popupclose`, `@tooltipopen`, and `@tooltipclose` on `LMarker`, not on the popup or tooltip component.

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
| `url`     | `string`                 | Yes      | Reactive image URL.               |
| `bounds`  | `LatLngBoundsExpression` | Yes      | Reactive image bounds.            |
| `options` | `ImageOverlayOptions`    | No       | Options passed to `ImageOverlay`. |

### `LVideoOverlay`

| Prop      | Type                     | Required | Description                                                             |
| --------- | ------------------------ | -------- | ----------------------------------------------------------------------- |
| `url`     | `string` or `string[]`   | Yes      | Video URL or fallbacks at initialization. Remount to replace the video. |
| `bounds`  | `LatLngBoundsExpression` | Yes      | Reactive video bounds.                                                  |
| `options` | `VideoOverlayOptions`    | No       | Options passed to `VideoOverlay`.                                       |

### `LSVGOverlay`

| Prop      | Type                     | Required | Description                                                                            |
| --------- | ------------------------ | -------- | -------------------------------------------------------------------------------------- |
| `svg`     | `string` or `SVGElement` | Yes      | An SVG element or trusted namespaced SVG XML at initialization. Remount to replace it. |
| `bounds`  | `LatLngBoundsExpression` | Yes      | Reactive SVG bounds.                                                                   |
| `options` | `ImageOverlayOptions`    | No       | Options passed to `SVGOverlay`.                                                        |

All three raster overlay wrappers forward the [shared layer events](#shared-layer-events).

## Vector Layers

### `LCircle`

| Prop      | Type               | Required | Description                                                       |
| --------- | ------------------ | -------- | ----------------------------------------------------------------- |
| `latlng`  | `LatLngExpression` | Yes      | Circle center; updates reactively.                                |
| `options` | `CircleOptions`    | No       | Options passed to `Circle`; style and `radius` update reactively. |

### `LCircleMarker`

| Prop      | Type                  | Required | Description                                                             |
| --------- | --------------------- | -------- | ----------------------------------------------------------------------- |
| `latlng`  | `LatLngExpression`    | Yes      | Circle marker center; updates reactively.                               |
| `options` | `CircleMarkerOptions` | No       | Options passed to `CircleMarker`; style and `radius` update reactively. |

### `LPolygon`

| Prop      | Type                                                                   | Required | Description                                            |
| --------- | ---------------------------------------------------------------------- | -------- | ------------------------------------------------------ |
| `latlngs` | `LatLngExpression[] \| LatLngExpression[][] \| LatLngExpression[][][]` | Yes      | Reactive polygon coordinates.                          |
| `options` | `PolylineOptions`                                                      | No       | Options passed to `Polygon`; style updates reactively. |

### `LPolyline`

| Prop      | Type                                         | Required | Description                                             |
| --------- | -------------------------------------------- | -------- | ------------------------------------------------------- |
| `latlngs` | `LatLngExpression[] \| LatLngExpression[][]` | Yes      | Reactive polyline coordinates.                          |
| `options` | `PolylineOptions`                            | No       | Options passed to `Polyline`; style updates reactively. |

### `LRectangle`

| Prop           | Type                     | Required | Description                                              |
| -------------- | ------------------------ | -------- | -------------------------------------------------------- |
| `latLngBounds` | `LatLngBoundsExpression` | Yes      | Reactive rectangle bounds.                               |
| `options`      | `PolylineOptions`        | No       | Options passed to `Rectangle`; style updates reactively. |

### `LGeojson`

| Prop           | Type                       | Required | Description                                                          |
| -------------- | -------------------------- | -------- | -------------------------------------------------------------------- |
| `geojson`      | `GeoJSON` (from `geojson`) | Yes      | Reactive GeoJSON data.                                               |
| `options`      | `GeoJSONOptions`           | No       | Initial options passed to Leaflet's `GeoJSON` layer.                 |
| `featureIdKey` | `string`                   | No       | Initial property used when `Feature.id` is absent. Defaults to `id`. |

For a `FeatureCollection`, give each feature a unique string or number ID, either as `Feature.id` or in the configured property. On data updates, `LGeojson` removes missing features and rebuilds the layers for incoming features, including those with existing IDs. Other GeoJSON values, or collections with missing IDs, cause a full layer refresh.

The vector wrappers and `LGeojson` forward the [shared layer events](#shared-layer-events).

### Shared layer events

`@click`, `@dblclick`, `@contextmenu`, `@pointerdown`, `@pointerup`, `@pointerover`, `@pointerout`, `@pointermove`, `@add`, `@remove`, `@popupopen`, `@popupclose`, `@tooltipopen`, and `@tooltipclose`. The wrapper forwards a listed event when its underlying Leaflet layer emits it; not every layer emits every event.

## Controls

### `LControl`

| Prop       | Type              | Required | Description                               |
| ---------- | ----------------- | -------- | ----------------------------------------- |
| `position` | `ControlPosition` | No       | Control position. Defaults to `topright`. |

The default slot is rendered when the control is added. For reactive UI, place the UI in a child component rendered by the slot. `position` is read at initialization.

### Built-in Controls

| Component             | Leaflet class        | Options prop                |
| --------------------- | -------------------- | --------------------------- |
| `LControlAttribution` | `AttributionControl` | `AttributionControlOptions` |
| `LControlLayers`      | `LayersControl`      | `LayersControlOptions`      |
| `LControlScale`       | `ScaleControl`       | `ScaleControlOptions`       |
| `LControlZoom`        | `ZoomControl`        | `ZoomControlOptions`        |
| `LControlFullscreen`  | `FullscreenControl`  | `FullscreenControlOptions`  |

Nest `<LControlFullscreen />` inside `LMap`. Pass `:options="{ pseudo: true }"` to use CSS fullscreen instead of the browser Fullscreen API. Listen for `@enterfullscreen` and `@exitfullscreen` on `LMap`.

`LControlLayers` also accepts two optional props, both read at initialization:

| Prop         | Type                    | Description                                                               |
| ------------ | ----------------------- | ------------------------------------------------------------------------- |
| `baseLayers` | `Record<string, Layer>` | Base layers keyed by display label; the user selects one.                 |
| `overlays`   | `Record<string, Layer>` | Overlay layers keyed by display label; each can be toggled independently. |

Use `options.title` for the collapsed toggle's label.

## Custom layers, icons and renderers

See the [custom tiles demo](https://vueleaflet.brandonxiang.top/?demo=custom-tiles#examples) for all six components in one map with no tile server.

### LGridLayer

| Prop         | Type               | Required | Description                                       |
| ------------ | ------------------ | -------- | ------------------------------------------------- |
| `renderTile` | `GridTileRenderer` | Yes      | Initial callback that fills the supplied `<div>`. |
| `options`    | `GridLayerOptions` | No       | Initial Leaflet grid layer options.               |

`GridTileRenderer` takes a `GridTileContext` with `tile: HTMLDivElement`, `coords` (`x`, `y`, `z`), `size` (a Leaflet `Point` in pixels), and `signal: AbortSignal`. Fill the div and return `void` or a promise. Throw or reject to report an error. When Leaflet removes a tile or the component unmounts, its signal is aborted and late completions are ignored. Pass the signal to async APIs or use it to dispose custom work. Use a new Vue `key` to replace the callback or options.

Forwards the [shared layer events](#shared-layer-events) plus `@loading`, `@load`, `@tileloadstart`, `@tileload`, `@tileerror`, and `@tileunload` while listeners are attached. Use the signal rather than `@tileunload` for cleanup during component teardown.

### LNativeLayer

The required `layer: Layer | null` prop accepts an existing Leaflet layer or plugin instance. It is attached to the nearest map or layer group and detached on unmount. The prop is reactive by identity: replacing it detaches the old instance; `null` detaches without a replacement. Let this component be the instance’s only owner, and store it with `shallowRef` or `markRaw` if it needs to be in Vue state. Forwards the [shared layer events](#shared-layer-events).

### LIcon and LDivIcon

| Component  | `options` prop                                                      | Default scoped slot             |
| ---------- | ------------------------------------------------------------------- | ------------------------------- |
| `LIcon`    | Required `IconOptions` with an `iconUrl` string.                    | `{ icon }`, a Leaflet `Icon`    |
| `LDivIcon` | Optional `DivIconOptions`. Use trusted HTML only in `options.html`. | `{ icon }`, a Leaflet `DivIcon` |

Pass the slot value into `LMarker.options.icon`. These components create the icon once; remount the icon wrapper to change its options. They do not add anything to the map by themselves.

### LCanvas and LSVG

| Component | `options` prop              | Default scoped slot                |
| --------- | --------------------------- | ---------------------------------- |
| `LCanvas` | Optional `CanvasOptions`.   | `{ renderer }`, a Leaflet `Canvas` |
| `LSVG`    | Optional `RendererOptions`. | `{ renderer }`, a Leaflet `SVG`    |

Pass the slot value into `LMap.options.renderer` or a vector layer’s initial `options.renderer`. Leaflet attaches the renderer when a vector needs it. Options are initial-only. Use one instance per map; remount the consuming map or vector to switch renderers. `LSVG` draws vectors and is distinct from `LSVGOverlay`, which places an SVG image inside geographic bounds.

## Extension API

These exports are available from `vueleaflet`. Internal composables are not exported.

- `MAP_PROVIDE` and `MARK_PROVIDE`: Vue injection keys for the `MapProvide` and `MarkerProvide` registries (types). Read the native instance with `getMap(key)` or `getMarker(key)` after its wrapper initializes; the result is `null` until it exists. The wrappers own registration and cleanup.
- `getMapInjectKey(id?)` and `getMarkerInjectKey(id?)`: Return the lookup key for the supplied ID. Without an ID, call them in `setup()` to find the nearest matching ancestor. They return an empty string if none is found.
- `LEAFLET_LAYER_PROVIDER` and `LeafletLayerProvider` (type): Inject the nearest compatible layer container. Pair `addLayer(layer)` with `removeLayer(layer)` on unmount. `addControl(control)` and `removeControl(control)` are optional; controls belong on a map rather than a layer group.
- `createLeafletLayerProvider(parent?)`: Creates a provider for a custom container. Additions queue until `setTarget(mapOrGroup)` is called. `clearTarget()` clears the queue and detaches the target; it does not remove layers from the previous target.

See the [website extension example](https://vueleaflet.brandonxiang.top/docs/#extension-api) for a custom layer using the public provider API.
