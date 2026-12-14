// 禅意生活 · 离线结算：启动时补算生长与离线禅意（上限 8 小时）
import { ref } from 'vue'
import { state, touch } from '../store.js'
import { tickGarden } from './garden.js'
import { tickFish } from './fish.js'

const CAP = 8 * 3600e3
export const offlineSummary = ref(null)

export function applyOffline() {
  const elapsed = Math.min(Date.now() - state.lastSeen, CAP)
  if (elapsed < 60e3) return null
  const before = state.plots.map((p) => (p.plant ? p.plant.stage : -1))
  const fishBefore = state.fish.map((f) => f.growth)
  tickGarden(Date.now())
  tickFish(Date.now())
  const grown = state.plots.filter((p, i) => p.plant && before[i] >= 0 && p.plant.stage > before[i]).length
  const fishGrown = state.fish.filter((f, i) => f.growth > fishBefore[i]).length
  const zen = Math.min(Math.floor(elapsed / 3600e3) * 2, 20)
  if (zen > 0) state.zen += zen
  const summary = { minutes: Math.round(elapsed / 60e3), zen, grown, fishGrown }
  offlineSummary.value = summary
  touch()
  return summary
}