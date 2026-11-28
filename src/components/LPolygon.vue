<script setup lang="ts">
import { PolylineOptions, LatLngExpression, Polygon } from 'leaflet';
import { PropType, useAttrs, watch } from 'vue';
import { useLeafletLayer } from '../composables/useLeafletLayer';
import { layerEvents } from '../utils/events';
import { updatePathOptions } from '../utils/layerOptions';

const attrs = useAttrs();

const props = defineProps({
  latlngs: {
    type: Object as PropType<
      LatLngExpression[] | LatLngExpression[][] | LatLngExpression[][][]
    >,
    required: true,
  },
  options: {
    type: Object as PropType<PolylineOptions>,
    required: false,
  },
});

const polygonRef = useLeafletLayer(
  () => new Polygon(props.latlngs, props.options),
  {
    attrs,
    events: layerEvents,
  }
);

watch(
  () => props.latlngs,
  (latlngs) => {
    polygonRef.value?.setLatLngs(latlngs);
  },
  { deep: true }
);

watch(
  () => props.options,
  (options) => {
    updatePathOptions(polygonRef.value, options);
  },
  { deep: true }
);
</script>

<template></template>
