<script setup lang="ts">
import { type LatLngExpression, type PopupOptions, Popup } from 'leaflet';
import type { PropType } from 'vue';
import { useLeafletDivOverlay } from '../composables/useLeafletDivOverlay';

const props = defineProps({
  latlng: [Array, Object] as PropType<LatLngExpression>,
  options: Object as PropType<PopupOptions>,
});

const slotTarget = useLeafletDivOverlay(
  props,
  () => new Popup(props.options),
  (marker, popup) => {
    marker.bindPopup(popup);
    return () => {
      popup.remove();
      if (marker.getPopup() === popup) marker.unbindPopup();
    };
  }
);
</script>

<template>
  <Teleport v-if="slotTarget && $slots.default" :to="slotTarget">
    <slot />
  </Teleport>
</template>
