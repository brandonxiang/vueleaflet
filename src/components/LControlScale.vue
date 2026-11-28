<script setup lang="ts">
import { ScaleControl, type ScaleControlOptions } from 'leaflet';
import { PropType } from 'vue';
import { useLeafletControl } from '../composables/useLeafletControl';

const props = defineProps({
  options: {
    type: Object as PropType<ScaleControlOptions>,
    required: false,
  },
});

useLeafletControl(() => new ScaleControl(props.options));
</script>

<template></template>
