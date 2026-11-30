# Leaflet Component Roadmap

The library targets Leaflet 2 and Vue 3. See the [component reference](components.md) for the current API and the [maintenance checklist](todo.md) for implementation and verification steps.

## Shipped

| Area                     | Capabilities                                                                                                                 |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------- |
| Map and composition      | `LMap` view models, `LPane`, nested `LLayerGroup` and `LFeatureGroup`                                                        |
| Layers and overlays      | Tile and WMS layers, image/video/SVG overlays, markers, vectors, and GeoJSON feature synchronization                         |
| Custom and native layers | `LGridLayer` for callback-rendered tiles, `LNativeLayer` for existing Leaflet layers                                         |
| Icons and renderers      | `LIcon`, `LDivIcon`, `LCanvas`, and `LSVG` scoped-slot components                                                            |
| Vue content              | `LControl`, `LPopup`, and `LTooltip` default slots                                                                           |
| Leaflet 2                | Pointer events with legacy mouse aliases, fullscreen control, marker rotation, localized controls, and projected CRS options |
| Examples                 | Interactive gallery with copyable Vue source and a separate Vue Vapor interoperability demo                                  |

## Future scope

- **Plugin integrations:** Use `LNativeLayer` for existing Leaflet layers, or start with a concrete plugin and see the [extension guide](plugin-extension.md) if you need a dedicated component. There is no public component factory.
- **Examples:** When adding or changing a public capability, update the reference and provide a focused example when it helps explain the behavior.

## Design principles

- Keep props, options, and events close to Leaflet. Forward the original Leaflet event rather than discarding its details.
- Attach each layer to the nearest compatible parent container and remove it on unmount. Use the shared lifecycle helpers rather than duplicating that behavior.
- Update props through Leaflet's supported setters. Document which options are reactive; do not assume all options can change after initialization.
- Reuse upstream Leaflet and GeoJSON types. Preserve compatibility aliases such as `LTilelayer` / `LTileLayer`.
