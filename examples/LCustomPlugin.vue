<script setup lang="ts">
import { ZoomControl, type ZoomControlOptions } from 'leaflet';
import { PropType, inject, nextTick } from 'vue';
import { MAP_PROVIDE, getMapInjectKey, type MapProvide } from '../src';

const mapProvide = inject<MapProvide>(MAP_PROVIDE);

const key = getMapInjectKey();

const props = defineProps({
  options: {
    type: Object as PropType<ZoomControlOptions>,
    required: false,
  },
});

nextTick(() => {
  const zoom = new ZoomControl(props.options);
  mapProvide?.getMap(key)?.addControl(zoom);
});
</script>

<template></template>
