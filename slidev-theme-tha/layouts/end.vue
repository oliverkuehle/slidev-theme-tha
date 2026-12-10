<!--
  Closing slide ("THA Schlussfolie Band Slogan").
  Frontmatter: variant: red | white (default red), strip: false hides the band.
  Content: `# Slogan / Thank you`, optional paragraph, `::meta::` for contact details.
-->
<script setup lang="ts">
withDefaults(defineProps<{ variant?: 'red' | 'white'; strip?: boolean }>(), { strip: true })
</script>

<template>
  <ThaTitleSlide kind="end" logo="logo" :variant="variant" :strip="strip">
    <slot />
    <template #meta><slot name="meta" /></template>
  </ThaTitleSlide>
</template>
