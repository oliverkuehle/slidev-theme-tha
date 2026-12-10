<script setup lang="ts">
// Shared frame of the cover, section and end layouts: coloured background,
// the open THA band, the logo top left, title + sub-title and a small meta line.
withDefaults(defineProps<{
  kind: 'cover' | 'section' | 'end'
  variant?: 'red' | 'white' // background colour, the band takes the other one
  strip?: boolean // show the band (default: true)
  logo?: 'logo' | 'wordmark'
}>(), { strip: true })
</script>

<template>
  <div
    class="slidev-layout tha-slide tha-title"
    :class="[`tha-${kind}`, variant === 'white' ? 'tha-on-white' : 'tha-on-red']"
  >
    <ThaStrip v-if="strip" variant="band" />
    <ThaLogo
      :variant="logo"
      class="tha-title-logo"
      :class="{ 'tha-wordmark': logo === 'wordmark' }"
    />
    <div class="tha-title-main">
      <slot />
    </div>
    <div class="tha-title-meta">
      <slot name="meta" />
    </div>
  </div>
</template>
