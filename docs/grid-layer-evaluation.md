# LGridLayer Design

`LGridLayer` wraps Leaflet's [`GridLayer`](https://leafletjs.com/reference-2.0.0.html#gridlayer) for locally rendered tiles. See the [component reference](components.md#lgridlayer) and [interactive example](https://vueleaflet.brandonxiang.top/?demo=custom-tiles#examples).

The wrapper owns the tile element and passes it to `renderTile` with its pixel size, wrapped coordinates and an abort signal. A caller can append Canvas or DOM content. A promise delays Leaflet's ready notification; a rejection reports a tile error. When Leaflet removes a tile, the signal aborts and completion is ignored, even if a new tile with the same coordinates has already been created. For URL-based tiles, use `LTileLayer` or `LTileLayerWMS`; for a plugin-provided grid layer, use `LNativeLayer`.

A Vue slot per tile is intentionally not supported: the callback keeps tile DOM and cancellation ownership explicit without mounting a Vue subtree per tile.
