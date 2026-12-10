<!--
  Content slide ("THA nur Aufzählungspunkte"): red headline (`# ...`), optional
  sub-headline (`## ...`), body, footer with wordmark, footer text, date and page.
  Frontmatter: strip: true draws the closed keyvisual frame around the content
  instead (for statements / key messages); frame: frame1 | frame2 | frame3 picks its shape.
  part: <name> shows the part indicator (themeConfig.parts) with that part highlighted.
-->
<script setup lang="ts">
defineProps<{ strip?: boolean; frame?: 'frame1' | 'frame2' | 'frame3'; part?: string }>()
</script>

<template>
  <div class="slidev-layout tha-slide tha-content" :class="{ 'tha-framed': strip }">
    <ThaStrip v-if="strip" :variant="frame ?? 'frame1'" />
    <ThaParts v-if="part && !strip" :current="part" />
    <div class="tha-body">
      <slot />
    </div>
    <ThaFooter v-if="!strip" />
  </div>
</template>
