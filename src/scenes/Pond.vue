<script setup>
// 禅意生活 · 池塘场景：锦鲤游弋 + 喂食 / 请鱼
import { computed } from 'vue'
import SceneFrame from '../components/SceneFrame.vue'
import KoiFish from '../components/KoiFish.vue'
import { state } from '../game/store.js'
import { FISH_KINDS, FISH_STAGES } from '../game/data/fish.js'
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
</script>

<template>
  <SceneFrame :art="art" title="池塘" @back="$emit('back')">
    <div class="water">
      <div v-for="(f, i) in state.fish" :key="f.id" class="swim" :style="swimStyle(i)">
        <KoiFish :fish="f" />
      </div>
      <span v-if="!state.fish.length" class="empty-water">池水空空 · 请一尾鲤吧</span>
    </div>

    <div class="dock">
      <div class="card">
        <p class="card-title">鱼册 · 存鱼食 {{ feedCount }}</p>
        <div v-for="f in state.fish" :key="f.id" class="row">
          <span class="name">{{ f.name }}</span>
          <span class="stage">{{ FISH_STAGES[stageOf(f)] }}</span>
          <span class="bar">
            <i class="fill satiety" :style="{ width: f.satiety + '%' }"></i>
          </span>
          <span class="bar">
            <i class="fill growth" :style="{ width: f.growth + '%' }"></i>
          </span>
          <button class="act" :disabled="feedCount < 1" @click="feed(f.id)">喂食</button>
        </div>
        <p class="hint">上条饱食 · 下条成长；饱食足则随时间长大</p>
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