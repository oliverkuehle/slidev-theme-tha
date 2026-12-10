<!--
  Title slide ("THA Titel rot weißesBand" / "THA Titel weiß rotesBand").
  Frontmatter: variant: red | white (default red), strip: false hides the band.
  Content: `# Title`, a paragraph as sub-title, `::meta::` for author / place / date.
-->
<script setup lang="ts">
withDefaults(defineProps<{ variant?: 'red' | 'white'; strip?: boolean }>(), { strip: true })
</script>

<template>
  <ThaTitleSlide kind="cover" logo="logo" :variant="variant" :strip="strip">
    <slot />
    <template #meta><slot name="meta" /></template>
  </ThaTitleSlide>
</template>
