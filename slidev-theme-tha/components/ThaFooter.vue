<script setup lang="ts">
// Footer of the content slides, as in the PowerPoint master:
// wordmark bottom left, footer text, date | page number. Text comes from
// `themeConfig.footer` and `themeConfig.date` in the deck's headmatter.
import { useSlideContext } from '@slidev/client'

const { $slidev, $page } = useSlideContext()
</script>

<template>
  <footer class="tha-footer">
    <ThaLogo variant="wordmark" class="tha-footer-logo" />
    <span class="tha-footer-text">{{ $slidev.themeConfigs.footer }}</span>
    <span class="tha-footer-page">
      <template v-if="$slidev.themeConfigs.date">{{ $slidev.themeConfigs.date }}<span class="tha-footer-sep">|</span></template>{{ $page }}
    </span>
  </footer>
</template>
