<script setup lang="ts">
// THA logo (with "Technische Hochschule Augsburg") or the short THA wordmark.
// Cropped to the glyphs; colour follows the CSS `color` (fill: currentColor).
import logo from '../assets/logos/logo.svg?raw'
import wordmark from '../assets/logos/wordmark.svg?raw'

const props = defineProps<{ variant?: 'logo' | 'wordmark' }>()
const svg = props.variant === 'wordmark' ? wordmark : logo
</script>

<template>
  <span class="tha-logo" role="img" aria-label="Technische Hochschule Augsburg" v-html="svg" />
</template>

<style scoped>
.tha-logo { display: inline-block; line-height: 0; }
.tha-logo :deep(svg) { height: 100%; width: auto; }
</style>
