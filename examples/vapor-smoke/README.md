# Experimental Vue Vapor compatibility check

This standalone app uses **Vue 3.6.0-rc.17** and **Leaflet 2.0.0-beta.5**, matching the main project. `App.vue` is compiled as a Vapor
component (`<script setup vapor>`), and `main.js` creates a Vapor app with
`vaporInteropPlugin`. The map components come from the normal, prebuilt
`vueleaflet` ES module and still use the Virtual DOM.

This example is also available on the project website at
[/vapor/](https://vueleaflet.brandonxiang.top/vapor/), linked from the Examples
section. The homepage retains its regular Vue renderer.

From the repository root, using Node.js 24 or later:

```sh
vpr check:dist
npm --prefix examples/vapor-smoke install --no-package-lock --ignore-scripts
npm --prefix examples/vapor-smoke run dev
```

Open the local URL printed by Vite. The map intentionally has no basemap or
network requests for tiles. Verify that:

1. The map shows a line and a marker.
2. **Move marker east/west** moves the existing marker. Clicking it opens a popup.
3. **Unmount map** removes the Leaflet UI, and **Mount map** restores the same map
   ID. The marker can still be moved afterwards.

To produce a standalone build, run `npm --prefix examples/vapor-smoke run build`.
The fixture aliases the local `dist/vueleaflet.es.js` and deduplicates Vue so that
both the host and the map use the fixture’s RC runtime. It does not change the
root dependency versions or lockfile. This is an interop check, not native Vapor
support or a guarantee for all components and Vue versions.
