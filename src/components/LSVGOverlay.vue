<script setup lang="ts">
import {
  type ImageOverlayOptions,
  type LatLngBoundsExpression,
  SVGOverlay,
} from 'leaflet';
import { type PropType, useAttrs, watch } from 'vue';
import { useLeafletLayer } from '../composables/useLeafletLayer';
import { toLatLngBounds } from '../utils/bounds';
import { layerEvents } from '../utils/events';

const attrs = useAttrs();

const props = defineProps({
  svg: {
    type: [String, Object] as PropType<string | SVGElement>,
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

const svgOverlayRef = useLeafletLayer(
  () => {
    if (typeof props.svg !== 'string') {
      return new SVGOverlay(props.svg, props.bounds, props.options);
    }
    const root = new DOMParser().parseFromString(
      props.svg,
      'image/svg+xml'
    ).documentElement;
    if (!(root instanceof SVGSVGElement)) {
      throw new TypeError('LSVGOverlay requires a valid SVG document');
    }
    return new SVGOverlay(root, props.bounds, props.options);
  },
  {
    attrs,
    events: layerEvents,
  }
);

watch(
  () => props.bounds,
  (bounds) => {
    svgOverlayRef.value?.setBounds(toLatLngBounds(bounds));
  },
  { deep: true }
);
</script>

<template></template>
