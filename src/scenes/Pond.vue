<script setup>
// 禅意生活 · 池塘场景：锦鲤游弋 + 喂食 / 请鱼
import { computed, ref, onUnmounted } from 'vue'
import SceneFrame from '../components/SceneFrame.vue'
import KoiFish from '../components/KoiFish.vue'
import { state } from '../game/store.js'
import { FISH_KINDS, FISH_STAGES, GROWTH_MAX } from '../game/data/fish.js'
import { feed, buyFish, stageOf, MAX_FISH } from '../game/systems/fish.js'

defineEmits(['back'])

const art = import.meta.env.BASE_URL + 'art/pond.png'

// 每尾鱼一个固定游弋位与节奏
function swimStyle(i) {
  return {
    left: 8 + ((i * 23) % 68) + '%',
    top: 10 + ((i * 31) % 58) + '%',
    animationDuration: 7 + (i % 4) * 2 + 's',
    animationDelay: -i * 1.3 + 's'
  }
}

const feedCount = computed(() => state.inventory.feed || 0)
const full = computed(() => state.fish.length >= MAX_FISH)

// 投食粒子：饲料落入鱼位水面，涟漪散开后自清
const splashes = ref([])
const splashTimers = new Set()
let splashSeq = 0
function doFeed(f, i) {
  if (!feed(f.id)) return
  const pos = swimStyle(i)
  const id = ++splashSeq
  splashes.value.push({ id, left: pos.left, top: pos.top })
  const t = setTimeout(() => {
    splashes.value = splashes.value.filter((s) => s.id !== id)
    splashTimers.delete(t)
  }, 2200)
  splashTimers.add(t)
}

onUnmounted(() => splashTimers.forEach(clearTimeout))
</script>

<template>
  <SceneFrame :art="art" title="池塘" @back="$emit('back')">
    <div class="water">
      <div v-for="(f, i) in state.fish" :key="f.id" class="swim" :style="swimStyle(i)">
        <KoiFish :fish="f" />
      </div>
      <span v-if="!state.fish.length" class="empty-water">池水空空 · 请一尾鲤吧</span>
      <div v-for="s in splashes" :key="s.id" class="splash" :style="{ left: s.left, top: s.top }">
        <i v-for="n in 6" :key="n" class="pellet" :style="{ '--dx': (n * 11 - 33) + 'px', '--delay': (n * 0.06) + 's' }"></i>
        <i class="ripple"></i>
      </div>
    </div>

    <div class="dock">
      <div class="card">
        <p class="card-title">鱼册 · 存鱼食 {{ feedCount }}</p>
        <div v-for="(f, i) in state.fish" :key="f.id" class="row">
          <span class="name">{{ f.name }}</span>
          <span class="stage">{{ FISH_STAGES[stageOf(f)] }}</span>
          <span class="bar" :title="'饱食 ' + f.satiety">
            <i class="fill satiety" :style="{ width: f.satiety + '%' }"></i>
          </span>
          <span class="num">{{ f.satiety }}</span>
          <span class="bar" :title="'成长 ' + f.growth + '/' + GROWTH_MAX">
            <i class="fill growth" :style="{ width: (f.growth / GROWTH_MAX) * 100 + '%' }"></i>
          </span>
          <span class="num">{{ f.growth }}</span>
          <button class="act" :disabled="feedCount < 1" @click="doFeed(f, i)">喂食</button>
        </div>
        <p class="hint">喂食 +30 饱食 +10 成长；饱食 >30 每小时 +1，成鱼入图鉴</p>
      </div>

      <div class="card">
        <p class="card-title">请鱼 · {{ state.fish.length }}/{{ MAX_FISH }}</p>
        <button
          v-for="(k, id) in FISH_KINDS"
          :key="id"
          class="act ghost"
          :disabled="full || state.zen < k.cost"
          @click="buyFish(id)"
        >
          {{ k.name }} · {{ k.cost }} 禅意
        </button>
      </div>
    </div>
  </SceneFrame>
</template>

<style scoped>
.water {
  position: absolute;
  left: 6%;
  right: 6%;
  top: 6%;
  height: 52%;
}

.swim {
  position: absolute;
  animation: swim ease-in-out infinite alternate;
}

@keyframes swim {
  from {
    transform: translateX(-26px) rotate(-3deg);
  }
  to {
    transform: translateX(26px) rotate(3deg);
  }
}

.empty-water {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  color: rgba(245, 241, 232, 0.9);
  letter-spacing: 3px;
  text-shadow: 0 1px 6px rgba(0, 0, 0, 0.5);
}

.splash {
  position: absolute;
  width: 0;
  height: 0;
  pointer-events: none;
}

.pellet {
  position: absolute;
  left: 0;
  top: -46px;
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: #c9a25e;
  box-shadow: 0 0 2px rgba(90, 60, 20, 0.5);
  animation: pellet 0.9s ease-in var(--delay) forwards;
  opacity: 0;
}

@keyframes pellet {
  0% {
    transform: translate(0, 0);
    opacity: 0;
  }
  15% {
    opacity: 1;
  }
  100% {
    transform: translate(var(--dx), 52px);
    opacity: 0;
  }
}

.ripple {
  position: absolute;
  left: -18px;
  top: -8px;
  width: 36px;
  height: 16px;
  border: 2px solid rgba(245, 241, 232, 0.65);
  border-radius: 50%;
  animation: ripple 1.6s ease-out 0.55s forwards;
  opacity: 0;
}

@keyframes ripple {
  0% {
    transform: scale(0.3);
    opacity: 0.8;
  }
  100% {
    transform: scale(1.8);
    opacity: 0;
  }
}

.dock {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  justify-content: center;
  align-items: flex-end;
  gap: 16px;
  padding: 14px;
}

.card {
  background: rgba(245, 241, 232, 0.92);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  padding: 12px 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 250px;
}

.card-title {
  letter-spacing: 4px;
  font-size: 14px;
}

.row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.name {
  width: 52px;
  font-size: 13px;
}

.stage {
  width: 34px;
  color: var(--ink-soft);
  font-size: 12px;
}

.num {
  width: 22px;
  text-align: right;
  color: var(--ink-soft);
  font-size: 11px;
}

.bar {
  flex: 1;
  height: 6px;
  background: var(--paper-deep);
  border-radius: 999px;
  overflow: hidden;
}

.fill {
  display: block;
  height: 100%;
}

.fill.satiety {
  background: var(--accent);
}

.fill.growth {
  background: var(--moss);
}

.act {
  background: var(--moss);
  color: #fff;
  border-radius: 8px;
  padding: 4px 12px;
  font-size: 12px;
  letter-spacing: 2px;
}

.act.ghost {
  background: transparent;
  color: var(--moss-deep);
  border: 1px solid var(--moss);
}

.act:disabled {
  opacity: 0.45;
  cursor: default;
}

.hint {
  color: var(--ink-soft);
  font-size: 11px;
  letter-spacing: 1px;
}
</style>