<script setup>
// 禅意生活 · 植株 SVG：四阶段形态（播种/发芽/成熟/开花）
import { computed } from 'vue'
import { SEEDS } from '../game/data/seeds.js'

const props = defineProps({
  plant: { type: Object, required: true }
})

const color = computed(() => SEEDS[props.plant.seed].color)
</script>

<template>
  <svg viewBox="0 0 80 80" class="plant">
    <ellipse cx="40" cy="70" rx="26" ry="7" fill="#8a6f52" opacity="0.75" />
    <!-- 播种 -->
    <circle v-if="plant.stage === 0" cx="40" cy="66" r="4" fill="#5c4630" />
    <!-- 发芽 -->
    <g v-if="plant.stage >= 1">
      <path d="M40 68 Q40 56 40 50" stroke="#5c7a56" stroke-width="3" fill="none" />
      <path d="M40 56 Q30 52 26 44 Q36 46 40 54" fill="#7d9b76" />
      <path d="M40 56 Q50 52 54 44 Q44 46 40 54" fill="#7d9b76" />
    </g>
    <!-- 成熟 -->
    <g v-if="plant.stage >= 2">
      <path d="M40 68 Q40 44 40 30" stroke="#5c7a56" stroke-width="3" fill="none" />
      <path d="M40 48 Q26 44 20 34 Q34 36 40 46" fill="#7d9b76" />
      <path d="M40 48 Q54 44 60 34 Q46 36 40 46" fill="#7d9b76" />
      <path d="M40 38 Q30 34 26 27 Q36 30 40 36" fill="#8fae87" />
      <path d="M40 38 Q50 34 54 27 Q44 30 40 36" fill="#8fae87" />
      <circle v-if="plant.stage === 2" cx="40" cy="26" r="6" :fill="color" opacity="0.55" />
    </g>
    <!-- 开花 -->
    <g v-if="plant.stage >= 3">
      <circle cx="40" cy="22" r="7" fill="#f5f1e8" />
      <circle cx="31" cy="20" r="7" :fill="color" />
      <circle cx="49" cy="20" r="7" :fill="color" />
      <circle cx="35" cy="28" r="7" :fill="color" />
      <circle cx="45" cy="28" r="7" :fill="color" />
      <circle cx="40" cy="15" r="7" :fill="color" />
      <circle cx="40" cy="22" r="4.5" fill="#e8c15a" />
    </g>
  </svg>
</template>

<style scoped>
.plant {
  width: 72px;
  height: 72px;
  display: block;
  margin: 0 auto;
}
</style>