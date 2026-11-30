# LGridLayer Decision

**Status: deferred.** `vueleaflet` does not export an `LGridLayer` component. Use `LTileLayer` or `LTileLayerWMS` for URL-based tiles. If a plugin already provides a custom Leaflet layer, see the [plugin extension guide](plugin-extension.md).

## Rationale

The main reason to wrap Leaflet's [`GridLayer`](https://leafletjs.com/reference.html#gridlayer) is to let the caller implement `createTile`, not simply to expose `tileSize`, `opacity`, `zIndex`, and `pane`. The API must also define how to handle asynchronous tile completion and cleanup when tiles leave the viewport or the map unmounts. A Vue slot renderer and a DOM callback have different lifecycle requirements, so neither is a public API today.

## Acceptance criteria

- [ ] Users can render custom tile content without subclassing Leaflet themselves.
- [ ] The API documents what happens when a tile is removed before rendering finishes.
- [ ] Tests cover tile creation, removal, and cleanup on component unmount.
- [ ] A browser example demonstrates custom tiles while panning and zooming.

See the [component roadmap](leaflet-component-roadmap.md) for the wider scope.
