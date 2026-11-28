<script setup lang="ts">
import {
  PolylineOptions,
  LatLngExpression,
  LatLngBoundsExpression,
  Rectangle,
} from 'leaflet';
import { PropType, useAttrs, watch } from 'vue';
import { useLeafletLayer } from '../composables/useLeafletLayer';
import { layerEvents } from '../utils/events';
import { updatePathOptions } from '../utils/layerOptions';

const attrs = useAttrs();

const props = defineProps({
  latLngBounds: {
    type: Object as PropType<LatLngBoundsExpression>,
    required: true,
  },
  options: {
    type: Object as PropType<PolylineOptions>,
    required: false,
  },
});

const rectangleRef = useLeafletLayer(
  () => new Rectangle(props.latLngBounds, props.options),
  {
    attrs,
    events: layerEvents,
  }
);

watch(
  () => props.latLngBounds,
  (latLngBounds) => {
    rectangleRef.value?.setBounds(latLngBounds);
  },
  { deep: true }
);

watch(
  () => props.options,
  (options) => {
    updatePathOptions(rectangleRef.value, options);
  },
  { deep: true }
);
</script>

<template></template>
