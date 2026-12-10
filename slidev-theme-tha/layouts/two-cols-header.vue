<!--
  Two columns with headlines on top ("THA Text zweispaltig"), like Slidev's
  two-cols-header: the default slot holds the headlines, `::left::` and
  `::right::` the two columns.
  part: <name> shows the part indicator (themeConfig.parts) with that part highlighted.
-->
<script setup lang="ts">
defineProps<{ part?: string }>()
</script>

<template>
  <div class="slidev-layout tha-slide tha-content">
    <ThaParts v-if="part" :current="part" />
    <div class="tha-body">
      <div class="tha-header">
        <slot />
      </div>
      <div class="tha-cols">
        <div class="tha-col-left"><slot name="left" /></div>
        <div class="tha-col-right"><slot name="right" /></div>
      </div>
    </div>
    <ThaFooter />
  </div>
</template>
