<script setup>
// 禅意生活 · 园圃场景：六畦种植 / 浇水 / 收获 / 开垦
import { ref, computed, onMounted, onUnmounted } from 'vue'
import SceneFrame from '../components/SceneFrame.vue'
import PlantPlot from '../components/PlantPlot.vue'
import { state } from '../game/store.js'
import { SEEDS, STAGE_NAMES } from '../game/data/seeds.js'
import { plant, water, harvest, unlockPlot, progress, PLOT_COST, PLOT_NAMES } from '../game/systems/garden.js'

defineEmits(['back'])

const art = import.meta.env.BASE_URL + 'art/garden.png'

// 秒级本地时钟：进度条平滑刷新
const ts = ref(Date.now())
let timer
onMounted(() => {
  timer = setInterval(() => {
    ts.value = Date.now()
  }, 1000)
})
onUnmounted(() => clearInterval(timer))

const ownedSeeds = computed(() => Object.entries(state.inventory.seeds).filter(([, n]) => n > 0))
</script>

<template>
  <SceneFrame :art="art" title="园圃" @back="$emit('back')">
    <div class="garden-ui">
      <div class="plots">
        <div v-for="plot in state.plots" :key="plot.id" class="plot">
          <span class="plot-name">畦{{ PLOT_NAMES[plot.id] }}</span>

          <template v-if="!plot.unlocked">
            <button class="act" :disabled="state.zen < PLOT_COST[plot.id]" @click="unlockPlot(plot.id)">
              开垦 {{ PLOT_COST[plot.id] }}
            </button>
          </template>

          <template v-else-if="!plot.plant">
            <div class="seeds">
              <button v-for="[id, n] in ownedSeeds" :key="id" class="seed" @click="plant(plot.id, id)">
                {{ SEEDS[id].name }}×{{ n }}
              </button>
              <span v-if="!ownedSeeds.length" class="hint">无种子 · 往小铺购种</span>
            </div>
          </template>

          <template v-else>
            <PlantPlot :plant="plot.plant" />
            <span class="stage">{{ STAGE_NAMES[plot.plant.stage] }}</span>
            <div class="bar"><i :style="{ width: progress(plot, ts) * 100 + '%' }"></i></div>
            <button
              v-if="plot.plant.stage < 3"
              class="act"
              :disabled="plot.plant.watered"
              @click="water(plot.id)"
            >
              {{ plot.plant.watered ? '已浇' : '浇水' }}
            </button>
            <button v-else class="act harvest" @click="harvest(plot.id)">收获</button>
          </template>
        </div>
      </div>
    </div>
  </SceneFrame>
</template>

<style scoped>
.garden-ui {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 12px;
}

.plots {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 8px;
}

@media (max-width: 860px) {
  .plots {
    grid-template-columns: repeat(3, 1fr);
  }
}

.plot {
  background: rgba(245, 241, 232, 0.9);
  border-radius: 10px;
  padding: 8px 6px;
  min-height: 158px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
  box-shadow: var(--shadow);
}

.plot-name {
  font-size: 12px;
  color: var(--ink-soft);
  letter-spacing: 2px;
}

.seeds {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  justify-content: center;
  margin-top: 26px;
}

.seed {
  background: var(--sand);
  border-radius: 999px;
  padding: 3px 10px;
  font-size: 12px;
}

.seed:hover {
  background: var(--moss);
  color: #fff;
}

.hint {
  font-size: 11px;
  color: var(--ink-soft);
}

.stage {
  font-size: 12px;
  color: var(--moss-deep);
  letter-spacing: 2px;
}

.bar {
  width: 80%;
  height: 4px;
  background: var(--paper-deep);
  border-radius: 2px;
  overflow: hidden;
}

.bar i {
  display: block;
  height: 100%;
  background: var(--moss);
  transition: width 1s linear;
}

.act {
  background: var(--moss);
  color: #fff;
  border-radius: 999px;
  padding: 3px 14px;
  font-size: 12px;
  letter-spacing: 1px;
}

.act:disabled {
  background: var(--paper-deep);
  color: var(--ink-soft);
  cursor: not-allowed;
}

.act.harvest {
  background: var(--accent);
}
</style>