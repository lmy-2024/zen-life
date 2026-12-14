<script setup>
// 禅意生活 · 顶部 HUD：禅意值 / 日期时辰 / 静音开关
import { computed } from 'vue'
import { state } from '../game/store.js'
import { now, daypart, DAYPART_LABEL, shichen, dateLabel } from '../game/time.js'

defineEmits(['toggle-mute', 'open-shop', 'open-collect', 'open-journal', 'open-poems'])

const dp = computed(() => daypart(now.value))
</script>

<template>
  <div class="hud">
    <span class="chip">禅意 {{ state.zen }}</span>
    <span class="chip soft">{{ dateLabel(now) }} {{ shichen(now) }} · {{ DAYPART_LABEL[dp] }}</span>
    <button class="chip soft btn" @click="$emit('toggle-mute')">
      {{ state.settings.muted ? '静' : '音' }}
    </button>
    <button class="chip soft btn" @click="$emit('open-shop')">铺</button>
    <button class="chip soft btn" @click="$emit('open-collect')">鉴</button>
    <button class="chip soft btn" @click="$emit('open-poems')">诗</button>
    <button class="chip soft btn" @click="$emit('open-journal')">志</button>
  </div>
</template>

<style scoped>
.hud {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
}

.chip {
  background: var(--moss);
  color: #fff;
  border-radius: 999px;
  padding: 4px 16px;
  font-size: 13px;
  letter-spacing: 2px;
}

.chip.soft {
  background: var(--paper-deep);
  color: var(--ink-soft);
}

.btn {
  min-width: 34px;
}

.btn:hover {
  background: var(--sand);
}
</style>