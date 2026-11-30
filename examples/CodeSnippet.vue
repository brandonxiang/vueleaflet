<script setup lang="ts">
import { computed } from 'vue';
import { highlightCode, type CodeLanguage } from './highlight-code';
import './highlight-code.css';

const props = defineProps<{
  source: string;
  language: CodeLanguage;
  label: string;
}>();

const highlighted = computed(() => highlightCode(props.source, props.language));
</script>

<template>
  <!-- The highlighter escapes source text before adding token spans. -->
  <pre
    class="highlighted-code"
    tabindex="0"
    :aria-label="label"
    dir="ltr"
  ><code v-html="highlighted"></code></pre>
</template>
