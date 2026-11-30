<script setup lang="ts">
import type { GridLayerOptions } from 'leaflet';
import { useAttrs, type PropType } from 'vue';
import { useLeafletLayer } from '../composables/useLeafletLayer';
import { CallbackGridLayer, type GridTileRenderer } from '../core/GridTile';
import { gridLayerEvents } from '../utils/events';

const props = defineProps({
  renderTile: { type: Function as PropType<GridTileRenderer>, required: true },
  options: Object as PropType<GridLayerOptions>,
});

useLeafletLayer(() => new CallbackGridLayer(props.renderTile, props.options), {
  attrs: useAttrs(),
  events: gridLayerEvents,
});
</script>

<template></template>
