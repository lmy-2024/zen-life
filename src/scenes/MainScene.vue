<script setup>
// 禅意生活 · 主场景：山水全景 + 四处热点 + 昼夜氛围粒子
import { computed } from 'vue'
import { now, daypart } from '../game/time.js'

const emit = defineEmits(['enter'])

const dp = computed(() => daypart(now.value))
const art = import.meta.env.BASE_URL + 'art/main.png'

const hotspots = [
  { key: 'zen', label: '禅房', x: 32, y: 48 },
  { key: 'kitchen', label: '灶房', x: 12, y: 56 },
  { key: 'pond', label: '池塘', x: 78, y: 68 },
  { key: 'garden', label: '园圃', x: 50, y: 82 }
]

const fireflies = Array.from({ length: 7 }, (_, i) => ({
  id: i,
  left: 12 + i * 12,
  top: 40 + ((i * 17) % 40),
  delay: i * 0.9
}))

const petals = Array.from({ length: 6 }, (_, i) => ({
  id: i,
  left: 8 + i * 16,
  delay: i * 1.7,
  dur: 9 + (i % 3) * 3
}))
</script>

<template>
  <div class="main-scene">
    <img class="bg" :src="art" alt="山水禅居" />
    <div class="tint" :class="'tint-' + dp"></div>

    <div class="mist mist-a"></div>
    <div class="mist mist-b"></div>

    <template v-if="dp !== 'night'">
      <span
        v-for="p in petals"
        :key="'p' + p.id"
        class="petal"
        :style="{ left: p.left + '%', animationDelay: p.delay + 's', animationDuration: p.dur + 's' }"
      ></span>
    </template>
    <template v-else>
      <span
        v-for="f in fireflies"
        :key="'f' + f.id"
        class="firefly"
        :style="{ left: f.left + '%', top: f.top + '%', animationDelay: f.delay + 's' }"
      ></span>
      <span class="lantern"></span>
    </template>

    <button
      v-for="h in hotspots"
      :key="h.key"
      class="hotspot"
      :style="{ left: h.x + '%', top: h.y + '%' }"
      @click="emit('enter', h.key)"
    >
      <span class="dot"></span>
      <span class="tag">{{ h.label }}</span>
    </button>
  </div>
</template>

<style scoped>
.main-scene {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  border-radius: var(--radius);
}

.bg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.mist {
  position: absolute;
  width: 60%;
  height: 22%;
  background: radial-gradient(ellipse at center, rgba(255, 255, 255, 0.32), transparent 70%);
  pointer-events: none;
  animation: drift 26s linear infinite;
}

.mist-a {
  top: 26%;
  left: -30%;
}

.mist-b {
  top: 44%;
  left: -60%;
  animation-duration: 37s;
  animation-delay: -12s;
}

@keyframes drift {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(180%);
  }
}

.petal {
  position: absolute;
  top: -4%;
  width: 9px;
  height: 7px;
  border-radius: 60% 40% 55% 45%;
  background: rgba(233, 168, 178, 0.85);
  pointer-events: none;
  animation: fall linear infinite;
}

@keyframes fall {
  from {
    transform: translate(0, 0) rotate(0deg);
    opacity: 0.9;
  }
  to {
    transform: translate(60px, 108vh) rotate(300deg);
    opacity: 0.2;
  }
}

.firefly {
  position: absolute;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #ffe9a3;
  box-shadow: 0 0 8px 3px rgba(255, 233, 163, 0.55);
  pointer-events: none;
  animation: flicker 3.4s ease-in-out infinite;
}

@keyframes flicker {
  0%,
  100% {
    opacity: 0.1;
    transform: translate(0, 0);
  }
  50% {
    opacity: 0.95;
    transform: translate(14px, -10px);
  }
}

.lantern {
  position: absolute;
  left: 31%;
  top: 47%;
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 196, 110, 0.85), transparent 70%);
  pointer-events: none;
  animation: flicker 4.2s ease-in-out infinite;
}

.hotspot {
  position: absolute;
  transform: translate(-50%, -50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  z-index: 3;
}

.dot {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: rgba(245, 241, 232, 0.9);
  border: 2px solid var(--moss-deep);
  box-shadow: 0 0 0 0 rgba(125, 155, 118, 0.5);
  animation: pulse 2.4s ease-out infinite;
}

@keyframes pulse {
  from {
    box-shadow: 0 0 0 0 rgba(125, 155, 118, 0.5);
  }
  to {
    box-shadow: 0 0 0 14px rgba(125, 155, 118, 0);
  }
}

.tag {
  background: rgba(245, 241, 232, 0.9);
  color: var(--ink);
  border-radius: 999px;
  padding: 3px 12px;
  font-size: 12px;
  letter-spacing: 3px;
  box-shadow: var(--shadow);
}

.hotspot:hover .tag {
  background: var(--moss);
  color: #fff;
}
</style>