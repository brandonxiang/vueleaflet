<script setup lang="ts">
import type { Layer } from 'leaflet';
import {
  inject,
  onMounted,
  onBeforeUnmount,
  toRaw,
  useAttrs,
  watch,
  type PropType,
  type WatchHandle,
} from 'vue';
import { bindLeafletEventsFromAttrs } from '../composables/useLeafletEvents';
import {
  LEAFLET_LAYER_PROVIDER,
  type LeafletLayerProvider,
} from '../core/Layer';
import { layerEvents } from '../utils/events';

defineOptions({ inheritAttrs: false });

const props = defineProps({
  layer: { type: Object as PropType<Layer | null>, required: true },
});
const provider = inject<LeafletLayerProvider | null>(
  LEAFLET_LAYER_PROVIDER,
  null
);
const attrs = useAttrs();
let stop: WatchHandle | undefined;

onMounted(() => {
  stop = watch(
    () => toRaw(props.layer),
    (layer, _previous, onCleanup) => {
      if (!provider || !layer) return;
      const unbind = bindLeafletEventsFromAttrs(layer, attrs, layerEvents);
      onCleanup(() => {
        unbind();
        provider.removeLayer(layer);
      });
      provider.addLayer(layer);
    },
    { immediate: true }
  );
});

onBeforeUnmount(() => stop?.());
</script>

<template></template>
