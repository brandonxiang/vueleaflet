<script setup lang="ts">
import { FullscreenControl, type FullscreenControlOptions } from 'leaflet';
import type { PropType } from 'vue';
import { useLeafletControl } from '../composables/useLeafletControl';

const props = defineProps({
  options: Object as PropType<FullscreenControlOptions>,
});

useLeafletControl(() => new FullscreenControl(props.options));
</script>

<template></template>
