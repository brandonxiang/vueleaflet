<script setup lang="ts">
import { SVG, type RendererOptions } from 'leaflet';
import { markRaw, type PropType } from 'vue';

const props = defineProps({ options: Object as PropType<RendererOptions> });
const renderer = markRaw(new SVG(props.options));

defineSlots<{ default(props: { renderer: SVG }): unknown }>();
</script>

<template>
  <slot :renderer="renderer"></slot>
</template>
