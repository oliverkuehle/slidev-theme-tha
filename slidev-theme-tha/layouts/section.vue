<!--
  Section divider ("THA Trenner weiß rotesBand" / "THA Trenner rot weißes Band").
  Frontmatter: variant: white | red (default white), strip: false hides the band.
  Content: `# Section title`, optional paragraph.
-->
<script setup lang="ts">
withDefaults(defineProps<{ variant?: 'red' | 'white'; strip?: boolean }>(), { strip: true })
</script>

<template>
  <ThaTitleSlide kind="section" logo="wordmark" :variant="variant ?? 'white'" :strip="strip">
    <slot />
    <template #meta><slot name="meta" /></template>
  </ThaTitleSlide>
</template>
