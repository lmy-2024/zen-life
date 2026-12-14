<script setup>
// 禅意生活 · 灶房场景：食谱烹饪 + 灶火蒸汽
import { ref, computed, onUnmounted } from 'vue'
import SceneFrame from '../components/SceneFrame.vue'
import { state } from '../game/store.js'
import { RECIPES } from '../game/data/recipes.js'
import { ITEM_NAMES } from '../game/data/seeds.js'
import { canCook, cook } from '../game/systems/kitchen.js'

defineEmits(['back'])

const art = import.meta.env.BASE_URL + 'art/kitchen.png'
const msg = ref('')
const cooking = ref(false)
const fire = ref(50)
const heatLeft = ref(0) // 剩余十分之一秒
let timer = null
let inBandMs = 0
let cookingId = null

// 火候小游戏：8 秒内把火力稳在青区（40–70），火自然衰减，添柴拉升
const FIRE_MIN = 40
const FIRE_MAX = 70
const HEAT_TICKS = 80
const inBand = computed(() => fire.value >= FIRE_MIN && fire.value <= FIRE_MAX)

const known = computed(() => state.recipes.map((id) => ({ id, ...RECIPES[id] })))

function doCook(id) {
  if (cooking.value || !canCook(id)) return
  cookingId = id
  cooking.value = true
  fire.value = 50
  heatLeft.value = HEAT_TICKS
  inBandMs = 0
  msg.value = '守火八秒 · 火力保持在青区，弱了便添柴'
  timer = setInterval(() => {
    fire.value = Math.max(0, fire.value - 1)
    if (inBand.value) inBandMs += 100
    heatLeft.value--
    if (heatLeft.value <= 0) finishCook()
  }, 100)
}

function stoke() {
  if (cooking.value) fire.value = Math.min(100, fire.value + 16)
}

function finishCook() {
  clearInterval(timer)
  timer = null
  const ratio = inBandMs / (HEAT_TICKS * 100)
  const quality = ratio >= 0.8 ? 1.5 : ratio >= 0.5 ? 1 : 0.5
  const grade = ratio >= 0.8 ? '火候完美' : ratio >= 0.5 ? '火候尚可' : '火候失守'
  const got = cook(cookingId, quality)
  cooking.value = false
  msg.value = got ? `${grade} · ${RECIPES[cookingId].name}出锅 · 禅意 +${got}` : '食材不足'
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
      <span class="fire" :class="{ on: cooking }" :style="{ opacity: cooking ? 0.45 + fire / 180 : 0.5 }"></span>
    </div>

    <div class="dock">
      <div class="card">
        <p class="card-title">食单 · {{ known.length }} 方</p>
        <div v-if="cooking" class="heat">
          <p class="heat-title">控火 · 余 {{ (heatLeft / 10).toFixed(1) }} 秒</p>
          <div class="gauge">
            <i class="band"></i>
            <i class="needle" :class="{ good: inBand }" :style="{ left: fire + '%' }"></i>
          </div>
          <button class="act stoke" @click="stoke">添柴</button>
        </div>
        <div v-for="r in known" :key="r.id" class="recipe">
          <div class="line">
            <span class="name">{{ r.name }}</span>
            <span class="zen">+{{ r.zen }} 禅意</span>
            <button class="act" :disabled="cooking || !canCook(r.id)" @click="doCook(r.id)">
              下厨
            </button>
          </div>
          <p class="needs">{{ needText(r) }}</p>
          <p class="desc">{{ r.desc }}</p>
        </div>
        <p class="hint">{{ msg || '山间小铺可购新食方 · 下厨守火得厚报' }}</p>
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
  width: 128px;
  white-space: nowrap;
  font-size: 12px;
  color: var(--moss-deep);
  letter-spacing: 1px;
}

.gauge {
  position: relative;
  flex: 1;
  height: 12px;
  background: linear-gradient(90deg, #b7c4d0, #e8d9b0 55%, #d98a5f);
  border-radius: 999px;
  overflow: hidden;
}

.gauge .band {
  position: absolute;
  left: 40%;
  width: 30%;
  top: 0;
  bottom: 0;
  background: rgba(107, 142, 90, 0.55);
  border-left: 1px solid var(--moss-deep);
  border-right: 1px solid var(--moss-deep);
}

.gauge .needle {
  position: absolute;
  top: -1px;
  bottom: -1px;
  width: 4px;
  margin-left: -2px;
  border-radius: 2px;
  background: #a63f2e;
  transition: left 0.1s linear;
}

.gauge .needle.good {
  background: var(--moss-deep);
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