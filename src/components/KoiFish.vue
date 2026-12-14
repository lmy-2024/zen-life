<script setup>
// 禅意生活 · 锦鲤 SVG：花色随品种，体型随成长
import { computed } from 'vue'
import { FISH_KINDS } from '../game/data/fish.js'

const props = defineProps({
  fish: { type: Object, required: true }
})

const kind = computed(() => FISH_KINDS[props.fish.kind])
// 体型随成长 0-300 渐大
const size = computed(() => 44 + props.fish.growth * 0.24)
</script>

<template>
  <svg :width="size" :height="size / 2" viewBox="0 0 120 60" class="koi">
    <path d="M28 30 Q10 18 6 30 Q10 42 28 30" :fill="kind.body" opacity="0.85" />
    <ellipse cx="62" cy="30" rx="36" ry="14" :fill="kind.body" />
    <ellipse cx="52" cy="26" rx="12" ry="7" :fill="kind.patch" />
    <ellipse cx="76" cy="34" rx="9" ry="5" :fill="kind.patch" opacity="0.9" />
    <path d="M62 16 Q70 6 78 14 Q70 18 62 16" :fill="kind.body" opacity="0.7" />
    <path d="M62 44 Q70 54 78 46 Q70 42 62 44" :fill="kind.body" opacity="0.7" />
    <circle cx="90" cy="27" r="2.2" fill="#2b2b28" />
  </svg>
</template>

<style scoped>
.koi {
  display: block;
  filter: drop-shadow(0 2px 3px rgba(24, 34, 64, 0.25));
}
</style>