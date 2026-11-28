<script setup lang="ts">
import { type LatLngExpression, type TooltipOptions, Tooltip } from 'leaflet';
import type { PropType } from 'vue';
import { useLeafletDivOverlay } from '../composables/useLeafletDivOverlay';

const props = defineProps({
  latlng: [Array, Object] as PropType<LatLngExpression>,
  options: Object as PropType<TooltipOptions>,
});

const slotTarget = useLeafletDivOverlay(
  props,
  () => new Tooltip(props.options),
  (marker, tooltip) => {
    marker.bindTooltip(tooltip);
    return () => {
      tooltip.remove();
      if (marker.getTooltip() === tooltip) marker.unbindTooltip();
    };
  }
);
</script>

<template>
  <Teleport v-if="slotTarget && $slots.default" :to="slotTarget">
    <slot />
  </Teleport>
</template>
