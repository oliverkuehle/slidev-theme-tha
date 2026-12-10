<!--
  Two columns, like Slidev's two-cols: the default slot is the left column,
  `::right::` the right one. For headlines across both columns use two-cols-header.
  part: <name> shows the part indicator (themeConfig.parts) with that part highlighted.
-->
<script setup lang="ts">
defineProps<{ part?: string }>()
</script>

<template>
  <div class="slidev-layout tha-slide tha-content">
    <ThaParts v-if="part" :current="part" />
    <div class="tha-body tha-cols">
      <div class="tha-col-left"><slot /></div>
      <div class="tha-col-right"><slot name="right" /></div>
    </div>
    <ThaFooter />
  </div>
</template>
