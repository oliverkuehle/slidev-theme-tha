<script setup lang="ts">
// Official THA screen icons: <ThaIcon name="mail" />. Size and colour follow the text
// (1em, currentColor). Available: calendar, computer, info, library, mail, restroom.
const icons = import.meta.glob('../assets/icons/*.svg', { query: '?raw', import: 'default', eager: true }) as Record<string, string>

const props = defineProps<{ name: string }>()
const svg = (icons[`../assets/icons/${props.name}.svg`] ?? '').replace(/<\?xml.*?\?>/, '')
</script>

<template>
  <span class="tha-icon" role="img" :aria-label="name" v-html="svg" />
</template>

<style scoped>
.tha-icon { display: inline-block; width: 1em; height: 1em; vertical-align: -0.125em; }
.tha-icon :deep(svg) { width: 100%; height: 100%; fill: currentColor; }
</style>
