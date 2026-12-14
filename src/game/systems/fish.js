// 禅意生活 · 池塘系统：喂食 / 请鱼 / 真实时间成长与饱食衰减
import { state, touch } from '../store.js'
import { FISH_KINDS, GROWTH_MAX, fishStage } from '../data/fish.js'
import { takeItem, spend } from './economy.js'

const MIN = 60000
export const MAX_FISH = 6
// 饱食 0-100 按真实时间 24h 衰减殆尽（约 14.4 分钟 -1）
const SATIETY_STEP = (24 * 60 * MIN) / 100

function markCollection(kind) {
  if (!state.collections.fish.includes(kind)) state.collections.fish.push(kind)
}

// 喂食：饱食 +30、成长 +10
export function feed(id) {
  const f = state.fish.find((x) => x.id === id)
  if (!f || !takeItem('feed')) return false
  f.satiety = Math.min(100, f.satiety + 30)
  f.growth = Math.min(GROWTH_MAX, f.growth + 10)
  if (f.growth >= GROWTH_MAX) markCollection(f.kind)
  if (state.session) state.session.feeds++
  touch()
  return true
}

// 请鱼：花禅意值迎一尾新鲤（初始幼鱼）
export function buyFish(kind) {
  const k = FISH_KINDS[kind]
  if (!k || state.fish.length >= MAX_FISH || !spend(k.cost)) return false
  const n = state.fish.filter((f) => f.kind === kind).length + 1
  state.fish.push({
    id: 'f' + Date.now(),
    kind,
    name: k.name + n,
    growth: 0,
    satiety: 80,
    born: Date.now(),
    lastTick: Date.now()
  })
  touch()
  return true
}

// 全局心跳与离线结算共用：饱食 24h 衰减；饱食 >30 时每小时成长 +1
export function tickFish(ts = Date.now()) {
  let changed = false
  for (const f of state.fish) {
    const from = f.lastTick || f.born
    const elapsed = ts - from
    if (elapsed < MIN) continue
    const dec = Math.floor(elapsed / SATIETY_STEP)
    if (dec > 0) f.satiety = Math.max(0, f.satiety - dec)
    if (f.satiety > 30 && f.growth < GROWTH_MAX) {
      const grow = Math.floor(elapsed / (60 * MIN))
      if (grow > 0) {
        f.growth = Math.min(GROWTH_MAX, f.growth + grow)
        if (f.growth >= GROWTH_MAX) markCollection(f.kind)
      }
    }
    f.lastTick = ts
    changed = true
  }
  if (changed) touch()
  return changed
}

export function stageOf(f) {
  return fishStage(f.growth)
}