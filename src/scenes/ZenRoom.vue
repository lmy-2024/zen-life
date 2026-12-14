<script setup>
// 禅意生活 · 禅房场景：坐禅呼吸动画 + 研读诗集入口
import { computed, ref, onUnmounted } from 'vue'
import SceneFrame from '../components/SceneFrame.vue'
import PoemPanel from '../components/PoemPanel.vue'
import { state } from '../game/store.js'
import { POEMS } from '../game/data/poems.js'
import {
  meditating,
  medSeconds,
  startMeditation,
  stopMeditation,
  study,
  nextPoem,
  STUDY_COST
} from '../game/systems/zen.js'

defineEmits(['back'])

const art = import.meta.env.BASE_URL + 'art/zenroom.png'
const poemsOpen = ref(false)
const studyMsg = ref('')

const breathIn = computed(() => medSeconds.value % 8 < 4)
const mmss = computed(() => {
  const m = Math.floor(medSeconds.value / 60)
  const s = medSeconds.value % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
})
const unlockedCount = computed(() => state.poems.unlocked.length)
const upcoming = computed(() => nextPoem())

function doStudy() {
  const p = study()
  studyMsg.value = p ? `得《${p.title}》· ${p.author}` : '禅意不足，或诗集已圆满'
}

onUnmounted(stopMeditation)
</script>

<template>
  <SceneFrame :art="art" title="禅房" @back="$emit('back')">
    <div class="room">
      <div class="card sit">
        <p class="card-title">坐禅</p>
        <div class="breath-wrap">
          <div class="breath" :class="{ on: meditating }"></div>
          <span class="breath-label">
            {{ meditating ? (breathIn ? '吸' : '呼') : '静' }}
          </span>
        </div>
        <p class="timer">{{ mmss }}</p>
        <button class="act" @click="meditating ? stopMeditation() : startMeditation()">
          {{ meditating ? '出定' : '入定' }}
        </button>
        <p class="hint">每满一分钟 · 禅意 +1</p>
      </div>

      <div class="card shelf">
        <p class="card-title">禅居诗集</p>
        <p class="count">已藏 {{ unlockedCount }} / {{ POEMS.length }} 首</p>
        <button class="act" @click="poemsOpen = true">开卷</button>
        <button class="act ghost" :disabled="!upcoming" @click="doStudy">
          研读下一首 · {{ STUDY_COST }} 禅意
        </button>
        <p class="hint">{{ studyMsg || (upcoming ? '下一首：' + upcoming.title : '四十首已圆满') }}</p>
      </div>
    </div>

    <PoemPanel :open="poemsOpen" @close="poemsOpen = false" />
  </SceneFrame>
</template>

<style scoped>
.room {
  height: 100%;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  gap: 18px;
  padding: 18px;
}

.card {
  background: rgba(245, 241, 232, 0.92);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  padding: 16px 20px;
  width: 240px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}

.card-title {
  letter-spacing: 6px;
  text-indent: 6px;
  font-size: 16px;
}

.breath-wrap {
  position: relative;
  width: 96px;
  height: 96px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.breath {
  position: absolute;
  inset: 8px;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 30%, #b8d0b2, var(--moss));
  opacity: 0.55;
  transform: scale(0.72);
}

.breath.on {
  animation: breathe 8s ease-in-out infinite;
}

@keyframes breathe {
  0%,
  100% {
    transform: scale(0.72);
  }
  50% {
    transform: scale(1);
  }
}

.breath-label {
  position: relative;
  color: #fff;
  font-size: 20px;
  letter-spacing: 2px;
  text-shadow: 0 1px 4px rgba(0, 0, 0, 0.35);
}

.timer {
  font-size: 22px;
  letter-spacing: 3px;
  color: var(--ink);
}

.act {
  background: var(--moss);
  color: #fff;
  border-radius: 8px;
  padding: 8px 18px;
  letter-spacing: 3px;
  font-size: 14px;
}

.act.ghost {
  background: transparent;
  color: var(--moss-deep);
  border: 1px solid var(--moss);
  padding: 6px 12px;
  font-size: 12px;
}

.act:disabled {
  opacity: 0.45;
  cursor: default;
}

.count {
  color: var(--ink-soft);
  font-size: 13px;
  letter-spacing: 2px;
}

.hint {
  color: var(--ink-soft);
  font-size: 12px;
  min-height: 16px;
  letter-spacing: 1px;
}
</style>