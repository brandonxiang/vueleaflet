<script setup lang="ts">
import { LayersControl, type Layer, type LayersControlOptions } from 'leaflet';
import { PropType } from 'vue';
import { useLeafletControl } from '../composables/useLeafletControl';

const props = defineProps({
  baseLayers: {
    type: Object as PropType<Record<string, Layer>>,
    required: false,
  },
  overlays: {
    type: Object as PropType<Record<string, Layer>>,
    required: false,
  },
  options: {
    type: Object as PropType<LayersControlOptions>,
    required: false,
  },
});

useLeafletControl(
  () => new LayersControl(props.baseLayers, props.overlays, props.options)
);
</script>

<template></template>
