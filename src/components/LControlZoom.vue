<script setup lang="ts">
import { ZoomControl, type ZoomControlOptions } from 'leaflet';
import { PropType } from 'vue';
import { useLeafletControl } from '../composables/useLeafletControl';

const props = defineProps({
  options: {
    type: Object as PropType<ZoomControlOptions>,
    required: false,
  },
});

useLeafletControl(() => new ZoomControl(props.options));
</script>

<template></template>
