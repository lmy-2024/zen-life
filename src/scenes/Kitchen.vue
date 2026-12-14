<script setup>
// 禅意生活 · 灶房场景：食谱烹饪 + 火候指针小游戏 + 灶火蒸汽
import { ref, computed, onUnmounted } from 'vue'
import SceneFrame from '../components/SceneFrame.vue'
import HeatBar from '../components/HeatBar.vue'
import { state } from '../game/store.js'
import { RECIPES, QUALITY_LABEL } from '../game/data/recipes.js'
import { ITEM_NAMES } from '../game/data/seeds.js'
import { canCook, cook } from '../game/systems/kitchen.js'

defineEmits(['back'])

const art = import.meta.env.BASE_URL + 'art/kitchen.png'
const msg = ref('')
const cooking = ref(false)
const elapsed = ref(0)
const results = ref([])
let timer = null
let cookingId = null

// 火候小游戏：指针 1.6s 周期摆动，三次「控火」停在佳区（40–70）按命中数定品质
const BAND_MIN = 40
const BAND_MAX = 70
const pos = computed(() => 50 + 48 * Math.sin((elapsed.value / 1600) * Math.PI * 2))

const known = computed(() => state.recipes.map((id) => ({ id, ...RECIPES[id] })))

function doCook(id) {
  if (cooking.value || !canCook(id)) return
  cookingId = id
  cooking.value = true
  elapsed.value = 0
  results.value = []
  msg.value = '指针摆动 · 三次控火停在青区，中得越多品越佳'
  timer = setInterval(() => {
    elapsed.value += 50
  }, 50)
}

function control() {
  if (!cooking.value || results.value.length >= 3) return
  const p = pos.value
  results.value.push(p >= BAND_MIN && p <= BAND_MAX)
  if (results.value.length >= 3) finishCook()
}

function finishCook() {
  clearInterval(timer)
  timer = null
  const hits = results.value.filter(Boolean).length
  const res = cook(cookingId, hits)
  cooking.value = false
  msg.value = res
    ? `火候${QUALITY_LABEL[res.quality]} · ${RECIPES[cookingId].name}出锅 · 禅意 +${res.got}`
    : '食材不足'
}

function needText(r) {
  return Object.entries(r.needs)
    .map(([k, n]) => `${ITEM_NAMES[k]}×${n}（有${state.inventory[k] || 0}）`)
    .join(' ')
}

onUnmounted(() => clearInterval(timer))
</script>

<template>
  <SceneFrame :art="art" title="灶房" @back="$emit('back')">
    <div class="stove">
      <span class="steam s1"></span>
      <span class="steam s2"></span>
      <span class="steam s3"></span>
      <span class="fire" :class="{ on: cooking }" :style="{ opacity: cooking ? 0.45 + pos / 180 : 0.5 }"></span>
    </div>

    <div class="dock">
      <div class="card">
        <p class="card-title">食单 · {{ known.length }} 方</p>
        <div v-if="cooking" class="heat">
          <p class="heat-title">控火 · {{ results.length }}/3</p>
          <HeatBar :pos="pos" :band-min="BAND_MIN" :band-max="BAND_MAX" :results="results" />
          <button class="act stoke" @click="control">控火</button>
        </div>
        <div v-for="r in known" :key="r.id" class="recipe">
          <div class="line">
            <span class="name">{{ r.name }}</span>
            <span class="zen">完美 +40</span>
            <button class="act" :disabled="cooking || !canCook(r.id)" @click="doCook(r.id)">
              下厨
            </button>
          </div>
          <p class="needs">{{ needText(r) }}</p>
          <p class="desc">{{ r.desc }}</p>
        </div>
        <p class="hint">{{ msg || '山间小铺可购新食方 · 三次控火定品质：完美+40 / 尚可+20 / 糊+5' }}</p>
      </div>
    </div>
  </SceneFrame>
</template>

<style scoped>
.stove {
  position: absolute;
  left: 18%;
  top: 30%;
  width: 120px;
  height: 120px;
  pointer-events: none;
}

.steam {
  position: absolute;
  bottom: 40px;
  width: 10px;
  height: 26px;
  border-radius: 50%;
  background: rgba(245, 241, 232, 0.55);
  filter: blur(3px);
  animation: rise 3s ease-in infinite;
}

.s1 {
  left: 30px;
}

.s2 {
  left: 55px;
  animation-delay: 1s;
}

.s3 {
  left: 78px;
  animation-delay: 2s;
}

@keyframes rise {
  from {
    transform: translateY(0) scale(0.8);
    opacity: 0.7;
  }
  to {
    transform: translateY(-70px) scale(1.5);
    opacity: 0;
  }
}

.fire {
  position: absolute;
  bottom: 6px;
  left: 40px;
  width: 40px;
  height: 22px;
  border-radius: 50% 50% 40% 40%;
  background: radial-gradient(circle at 50% 80%, #f0b429, #c98d6b 70%, transparent);
  opacity: 0.5;
}

.fire.on {
  animation: flicker 0.5s ease-in-out infinite alternate;
  opacity: 0.95;
}

@keyframes flicker {
  from {
    transform: scaleY(0.9);
  }
  to {
    transform: scaleY(1.25);
  }
}

.dock {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  justify-content: center;
  padding: 14px;
}

.card {
  background: rgba(245, 241, 232, 0.92);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  padding: 12px 18px;
  width: 460px;
  max-height: 46%;
  overflow: auto;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.card-title {
  letter-spacing: 4px;
  font-size: 14px;
}

.heat {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 6px 0;
  border-bottom: 1px dashed var(--paper-deep);
}

.heat-title {
  width: 86px;
  white-space: nowrap;
  font-size: 12px;
  color: var(--moss-deep);
  letter-spacing: 1px;
}

.act.stoke {
  padding: 4px 14px;
}

.recipe {
  border-bottom: 1px dashed var(--paper-deep);
  padding-bottom: 6px;
}

.line {
  display: flex;
  align-items: center;
  gap: 10px;
}

.name {
  flex: 1;
  font-size: 14px;
  letter-spacing: 2px;
}

.zen {
  color: var(--moss-deep);
  font-size: 12px;
}

.act {
  background: var(--moss);
  color: #fff;
  border-radius: 8px;
  padding: 4px 12px;
  font-size: 12px;
  letter-spacing: 2px;
}

.act:disabled {
  opacity: 0.45;
  cursor: default;
}

.needs {
  color: var(--ink-soft);
  font-size: 11px;
  margin-top: 2px;
}

.desc {
  color: var(--ink-soft);
  font-size: 11px;
  font-style: italic;
}

.hint {
  color: var(--moss-deep);
  font-size: 12px;
  min-height: 16px;
  letter-spacing: 1px;
}
</style>