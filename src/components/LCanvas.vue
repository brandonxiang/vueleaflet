<script setup lang="ts">
import { Canvas, type CanvasOptions } from 'leaflet';
import { markRaw, type PropType } from 'vue';

const props = defineProps({ options: Object as PropType<CanvasOptions> });
const renderer = markRaw(new Canvas(props.options));

defineSlots<{ default(props: { renderer: Canvas }): unknown }>();
</script>

<template>
  <slot :renderer="renderer"></slot>
</template>
