<script setup lang="ts">
import {
  type ImageOverlayOptions,
  type LatLngBoundsExpression,
  ImageOverlay,
} from 'leaflet';
import { type PropType, useAttrs, watch } from 'vue';
import { useLeafletLayer } from '../composables/useLeafletLayer';
import { toLatLngBounds } from '../utils/bounds';
import { layerEvents } from '../utils/events';

const attrs = useAttrs();

const props = defineProps({
  url: {
    type: String,
    required: true,
  },
  bounds: {
    type: Object as PropType<LatLngBoundsExpression>,
    required: true,
  },
  options: {
    type: Object as PropType<ImageOverlayOptions>,
    required: false,
  },
});

const imageOverlayRef = useLeafletLayer(
  () => new ImageOverlay(props.url, props.bounds, props.options),
  {
    attrs,
    events: layerEvents,
  }
);

watch(
  () => props.url,
  (url) => {
    imageOverlayRef.value?.setUrl(url);
  }
);

watch(
  () => props.bounds,
  (bounds) => {
    imageOverlayRef.value?.setBounds(toLatLngBounds(bounds));
  },
  { deep: true }
);
</script>

<template></template>
