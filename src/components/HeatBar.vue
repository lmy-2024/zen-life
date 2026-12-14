<script setup>
// 禅意生活 · 火候条：摆动指针 + 佳区 + 三次控火命中标记
defineProps({
  pos: { type: Number, default: 50 },
  bandMin: { type: Number, default: 40 },
  bandMax: { type: Number, default: 70 },
  results: { type: Array, default: () => [] }
})
</script>

<template>
  <div class="heatbar">
    <div class="gauge">
      <i class="band" :style="{ left: bandMin + '%', width: bandMax - bandMin + '%' }"></i>
      <i class="needle" :class="{ good: pos >= bandMin && pos <= bandMax }" :style="{ left: pos + '%' }"></i>
    </div>
    <div class="dots">
      <i
        v-for="n in 3"
        :key="n"
        class="dot"
        :class="results[n - 1] === true ? 'hit' : results[n - 1] === false ? 'miss' : ''"
      ></i>
    </div>
  </div>
</template>

<style scoped>
.heatbar {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 8px;
}

.gauge {
  position: relative;
  flex: 1;
  height: 12px;
  background: linear-gradient(90deg, #b7c4d0, #e8d9b0 55%, #d98a5f);
  border-radius: 999px;
  overflow: hidden;
}

.band {
  position: absolute;
  top: 0;
  bottom: 0;
  background: rgba(107, 142, 90, 0.55);
  border-left: 1px solid var(--moss-deep);
  border-right: 1px solid var(--moss-deep);
}

.needle {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 4px;
  margin-left: -2px;
  border-radius: 2px;
  background: #a63f2e;
}

.needle.good {
  background: var(--moss-deep);
}

.dots {
  display: flex;
  gap: 4px;
}

.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  border: 1px solid var(--ink-soft);
}

.dot.hit {
  background: var(--moss);
  border-color: var(--moss-deep);
}

.dot.miss {
  background: #a63f2e;
  border-color: #a63f2e;
}
</style>