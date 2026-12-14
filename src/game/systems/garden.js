// 禅意生活 · 园圃系统：播种 / 浇水 / 收获 / 解锁畦 + 真实时间生长推进
import { state, touch } from '../store.js'
import { SEEDS } from '../data/seeds.js'
import { gain, addItem, takeSeed, spend } from './economy.js'

const MIN = 60000
export const PLOT_COST = { 3: 50, 4: 100, 5: 150 }
export const PLOT_NAMES = ['一', '二', '三', '四', '五', '六']

export function stageMs(plot) {
  return SEEDS[plot.plant.seed].stages[plot.plant.stage] * MIN
}

// 全局心跳与离线结算共用：按真实时间推进阶段
export function tickGarden(ts = Date.now()) {
  let changed = false
  for (const plot of state.plots) {
    const p = plot.plant
    if (!p) continue
    while (p.stage < 3) {
      const dur = stageMs(plot)
      if (ts - p.stageStart < dur) break
      p.stageStart += dur
      p.stage++
      p.watered = false
      changed = true
    }
  }
  if (changed) touch()
  return changed
}

export function progress(plot, ts = Date.now()) {
  const p = plot.plant
  if (!p) return 0
  if (p.stage >= 3) return 1
  return Math.min(1, (ts - p.stageStart) / stageMs(plot))
}

export function plant(plotId, seedId) {
  const plot = state.plots[plotId]
  if (!plot || !plot.unlocked || plot.plant) return false
  if (!takeSeed(seedId)) return false
  plot.plant = { seed: seedId, stage: 0, stageStart: Date.now(), watered: false }
  touch()
  return true
}

// 浇水：每阶段一次，使该阶段剩余时间 -30%（前移 stageStart 实现）
export function water(plotId) {
  const plot = state.plots[plotId]
  const p = plot && plot.plant
  if (!p || p.stage >= 3 || p.watered) return false
  const now = Date.now()
  const dur = stageMs(plot)
  const remain = Math.max(0, dur - (now - p.stageStart))
  p.stageStart = now - (dur - remain * 0.7)
  p.watered = true
  touch()
  return true
}

export function harvest(plotId) {
  const plot = state.plots[plotId]
  const p = plot && plot.plant
  if (!p || p.stage < 3) return false
  const seed = SEEDS[p.seed]
  addItem(seed.ingredient, 2)
  gain(15)
  if (!state.collections.flowers.includes(p.seed)) state.collections.flowers.push(p.seed)
  if (state.session) state.session.harvests++
  plot.plant = null
  touch()
  return true
}

export function unlockPlot(plotId) {
  const plot = state.plots[plotId]
  const cost = PLOT_COST[plotId]
  if (!plot || plot.unlocked || cost == null) return false
  if (!spend(cost)) return false
  plot.unlocked = true
  touch()
  return true
}