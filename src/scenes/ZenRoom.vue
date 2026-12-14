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
  incenseDone,
  startMeditation,
  stopMeditation,
  study,
  nextPoem,
  STUDY_COST,
  INCENSE_SECONDS,
  INCENSE_BONUS
} from '../game/systems/zen.js'

defineEmits(['back'])

const art = import.meta.env.BASE_URL + 'art/zenroom.png'
const poemsOpen = ref(false)
const studyMsg = ref('')

const breathIn = computed(() => medSeconds.value % 8 < 4)
// 香枝剩余秒数与倒计时
const incenseLeft = computed(() => Math.max(0, INCENSE_SECONDS - medSeconds.value))
const stickH = computed(() => 4 + Math.round((incenseLeft.value / INCENSE_SECONDS) * 56))
const mmss = computed(() => {
  const m = Math.floor(incenseLeft.value / 60)
  const s = incenseLeft.value % 60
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
        <div class="sit-row">
          <div class="incense" :class="{ lit: meditating }" :style="{ '--h': stickH + 'px' }">
            <span v-if="meditating" class="smoke"></span>
            <span v-if="meditating" class="ember"></span>
            <span class="stick" :style="{ height: stickH + 'px' }"></span>
            <span class="holder"></span>
          </div>
          <div class="breath-wrap">
            <div class="breath" :class="{ on: meditating }"></div>
            <span class="breath-label">
              {{ meditating ? (breathIn ? '吸' : '呼') : '静' }}
            </span>
          </div>
        </div>
        <p class="timer">{{ mmss }}</p>
        <button class="act" @click="meditating ? stopMeditation() : startMeditation()">
          {{ meditating ? '出定' : '入定' }}
        </button>
        <p class="hint">
          {{ incenseDone ? `一炷香尽 · 圆满 +${INCENSE_BONUS} 禅意` : '一炷香五分钟 · 每分钟 +1 · 香尽 +' + INCENSE_BONUS }}
        </p>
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

.sit-row {
  display: flex;
  align-items: flex-end;
  gap: 14px;
}

.incense {
  position: relative;
  width: 20px;
  height: 96px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;
}

.incense .stick {
  width: 3px;
  background: linear-gradient(#8a5a3b, #6b4226);
  border-radius: 2px;
  transition: height 1s linear;
}

.incense .holder {
  width: 16px;
  height: 6px;
  margin-top: -1px;
  background: var(--moss-deep);
  border-radius: 3px 3px 2px 2px;
}

.incense .ember {
  position: absolute;
  bottom: calc(6px + var(--h, 60px));
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: radial-gradient(#ffd9a0, #e06a2b);
  box-shadow: 0 0 6px 2px rgba(224, 106, 43, 0.55);
  animation: ember 2s ease-in-out infinite;
}

.incense .smoke {
  position: absolute;
  bottom: calc(12px + var(--h, 60px));
  width: 2px;
  height: 22px;
  background: linear-gradient(rgba(120, 120, 110, 0), rgba(120, 120, 110, 0.45));
  border-radius: 2px;
  animation: smoke 3s ease-in-out infinite;
}

@keyframes ember {
  0%,
  100% {
    opacity: 0.75;
  }
  50% {
    opacity: 1;
  }
}

@keyframes smoke {
  0% {
    transform: translateY(0) scaleY(0.7);
    opacity: 0;
  }
  40% {
    opacity: 0.7;
  }
  100% {
    transform: translateY(-14px) scaleY(1.15);
    opacity: 0;
  }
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