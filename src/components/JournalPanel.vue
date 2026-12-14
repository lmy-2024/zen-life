<script setup>
// 禅意生活 · 游玩日志：历次会话记录（每次退出自动落一条）
import { computed } from 'vue'
import { state } from '../game/store.js'

defineProps({ open: { type: Boolean, default: false } })
defineEmits(['close'])

const entries = computed(() => [...state.journal].reverse().slice(0, 60))

function fmt(ts) {
  const d = new Date(ts)
  const p = (n) => String(n).padStart(2, '0')
  return `${d.getMonth() + 1}月${d.getDate()}日 ${p(d.getHours())}:${p(d.getMinutes())}`
}

function dur(s) {
  const m = Math.max(1, Math.round((s.end - s.start) / 60000))
  return m >= 60 ? `${Math.floor(m / 60)} 时 ${m % 60} 分` : `${m} 分钟`
}
</script>

<template>
  <div v-if="open" class="overlay" @click.self="$emit('close')">
    <div class="panel">
      <div class="head">
        <span>山居日志</span>
        <button class="close" @click="$emit('close')">合册</button>
      </div>
      <p v-if="!entries.length" class="empty">尚无记录 · 每次小住退出后自动记一笔</p>
      <div v-for="(s, i) in entries" :key="i" class="entry">
        <p class="when">{{ fmt(s.start) }} · 小住 {{ dur(s) }}</p>
        <p class="what">
          坐禅 {{ s.meditationMin }} 分 · 收获 {{ s.harvests }} · 下厨 {{ s.cooks }} · 喂鱼
          {{ s.feeds }} · 得诗 {{ s.unlocks }}
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.overlay {
  position: fixed;
  inset: 0;
  z-index: 50;
  background: rgba(58, 58, 53, 0.35);
  display: flex;
  align-items: center;
  justify-content: center;
}

.panel {
  width: 400px;
  max-height: 80vh;
  overflow: auto;
  background: var(--paper);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  padding: 18px 22px;
}

.head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 17px;
  letter-spacing: 4px;
}

.close {
  font-size: 12px;
  color: var(--ink-soft);
  letter-spacing: 2px;
}

.empty {
  margin: 24px 0;
  text-align: center;
  color: var(--ink-soft);
  font-size: 13px;
  letter-spacing: 2px;
}

.entry {
  padding: 8px 0;
  border-bottom: 1px dashed var(--paper-deep);
}

.when {
  font-size: 13px;
  letter-spacing: 1px;
}

.what {
  margin-top: 3px;
  color: var(--ink-soft);
  font-size: 12px;
}
</style>