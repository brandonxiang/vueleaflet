<script setup lang="ts">
import { AttributionControl, type AttributionControlOptions } from 'leaflet';
import { PropType } from 'vue';
import { useLeafletControl } from '../composables/useLeafletControl';

const props = defineProps({
  options: {
    type: Object as PropType<AttributionControlOptions>,
    required: false,
  },
});

useLeafletControl(() => new AttributionControl(props.options));
</script>

<template></template>
