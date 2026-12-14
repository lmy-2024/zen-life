<script setup>
// 禅意生活 · 禅房场景：选香坐禅（1/3/5 分钟）+ 研读诗集入口
import { computed, ref, onUnmounted } from 'vue'
import SceneFrame from '../components/SceneFrame.vue'
import PoetryBook from '../components/PoetryBook.vue'
import BreathCircle from '../components/BreathCircle.vue'
import IncenseStick from '../components/IncenseStick.vue'
import { state } from '../game/store.js'
import { POEMS } from '../game/data/poems.js'
import {
  meditating,
  medSeconds,
  incenseMinutes,
  incenseDone,
  lastReward,
  startMeditation,
  stopMeditation,
  study,
  nextPoem,
  STUDY_COST,
  INCENSE_CHOICES
} from '../game/systems/zen.js'

defineEmits(['back'])

const art = import.meta.env.BASE_URL + 'art/zenroom.png'
const poemsOpen = ref(false)
const studyMsg = ref('')

const totalSeconds = computed(() => incenseMinutes.value * 60)
const incenseLeft = computed(() => Math.max(0, totalSeconds.value - medSeconds.value))
// 呼吸节律：4s 吸 - 2s 停 - 6s 呼
const phase = computed(() => {
  if (!meditating.value) return '静'
  const t = medSeconds.value % 12
  return t < 4 ? '吸' : t < 6 ? '停' : '呼'
})
const mmss = computed(() => {
  const m = Math.floor(incenseLeft.value / 60)
  const s = incenseLeft.value % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
})
const rewardMsg = computed(() => {
  if (!lastReward.value) return ''
  const r = lastReward.value
  return `香尽圆满 · 禅意 +${r.zen}${r.poem ? ' · 得《' + r.poem.title + '》' : ' · 诗集已圆满'}`
})
const unlockedCount = computed(() => state.poems.unlocked.length)
const upcoming = computed(() => nextPoem())

function pickMinutes(m) {
  if (!meditating.value) incenseMinutes.value = m
}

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
        <div class="choices">
          <button
            v-for="m in INCENSE_CHOICES"
            :key="m"
            class="choice"
            :class="{ on: incenseMinutes === m }"
            :disabled="meditating"
            @click="pickMinutes(m)"
          >
            {{ m }} 分钟
          </button>
        </div>
        <div class="sit-row">
          <IncenseStick :lit="meditating" :remaining="incenseLeft" :total="totalSeconds" />
          <BreathCircle :on="meditating" :phase="phase" />
        </div>
        <p class="timer">{{ mmss }}</p>
        <button class="act" @click="meditating ? stopMeditation() : startMeditation(incenseMinutes)">
          {{ meditating ? '出定' : '入定' }}
        </button>
        <p class="hint">
          {{ rewardMsg || (meditating ? '吸四秒 · 停两秒 · 呼六秒' : '香尽得 分钟×10 禅意 · 并解锁下一首诗') }}
        </p>
        <p v-if="incenseDone && !meditating" class="hint dim">中途出定无奖励，但记录实际时长</p>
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

    <PoetryBook :open="poemsOpen" @close="poemsOpen = false" />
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
  width: 260px;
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

.choices {
  display: flex;
  gap: 6px;
}

.choice {
  border: 1px solid var(--moss);
  color: var(--moss-deep);
  border-radius: 999px;
  padding: 3px 10px;
  font-size: 12px;
  letter-spacing: 1px;
}

.choice.on {
  background: var(--moss);
  color: #fff;
}

.choice:disabled {
  opacity: 0.55;
  cursor: default;
}

.sit-row {
  display: flex;
  align-items: flex-end;
  gap: 14px;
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
  text-align: center;
}

.hint.dim {
  opacity: 0.7;
  font-size: 11px;
}
</style>