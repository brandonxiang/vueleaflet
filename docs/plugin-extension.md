# Plugin Extension Guide

This pattern is for contributors writing a layer wrapper **inside this repository**. `useLeafletLayer` is internal and cannot be imported from the published package. Check that the plugin supports Leaflet 2 and uses the same Leaflet instance as the application before wrapping it.

## Wrap a layer

The example below uses Leaflet's `CircleMarker` so it can be tried without an extra dependency. In a plugin wrapper, replace the constructor and types with the plugin's documented API. Place the component in `src/components/` so the relative imports resolve.

```vue
<script setup lang="ts">
import { CircleMarker, type LatLngExpression } from 'leaflet';
import { useAttrs, watch } from 'vue';
import { useLeafletLayer } from '../composables/useLeafletLayer';
import { layerEvents } from '../utils/events';

const props = defineProps<{ latlng: LatLngExpression }>();

const layer = useLeafletLayer(() => new CircleMarker(props.latlng), {
  attrs: useAttrs(),
  events: layerEvents,
});

watch(
  () => props.latlng,
  (latlng) => layer.value?.setLatLng(latlng),
  { deep: true }
);
</script>

<template></template>
```

`useLeafletLayer` attaches the layer to the nearest compatible parent and removes it and its bound listeners on unmount. Use `layerEvents` for standard Leaflet layer events, and only watch props the plugin can update after creation. Check the plugin's own cleanup requirements if it registers timers or listeners outside the layer lifecycle.

Before exposing a wrapper in [`src/index.ts`](../src/index.ts), test mounting, updates, events, and unmounting; add a reference entry and a working example. See the [maintenance checklist](todo.md).
