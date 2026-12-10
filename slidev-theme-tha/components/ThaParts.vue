<!--
  Part indicator across the top of content slides: the parts of the talk from
  `themeConfig.parts`, the current one (frontmatter `part:`) underlined in red.
  The red marker has a view-transition name, so with `transition: view-transition`
  it slides over to the next part when the part changes.
-->
<script setup lang="ts">
import { useSlideContext } from '@slidev/client'

defineProps<{ current: string }>()
const { $slidev } = useSlideContext()
</script>

<template>
  <nav class="tha-parts">
    <span v-for="p in $slidev.themeConfigs.parts" :key="p" :class="{ active: p === current }">
      {{ p }}<i v-if="p === current" class="tha-parts-marker" />
    </span>
  </nav>
</template>
