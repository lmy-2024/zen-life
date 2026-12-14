// 禅意生活 · 全局状态：reactive 单例 + 自动存档 + 会话日志骨架
import { reactive } from 'vue'
import { readSave, writeSave, writeSaveSync } from '../platform/save.js'
import { FISH_KINDS } from './data/fish.js'
import { RECIPES } from './data/recipes.js'

const SAVE_VERSION = 1

function defaultPlots() {
  return Array.from({ length: 6 }, (_, i) => ({ id: i, unlocked: i < 3, plant: null }))
}

function defaultFish() {
  return [{ id: 'f1', kind: 'red-white', name: '小赤', growth: 0, satiety: 80, born: Date.now(), lastTick: Date.now() }]
}

export function defaultState() {
  return {
    version: SAVE_VERSION,
    zen: 50,
    inventory: { rice: 3, feed: 2, seeds: { chrysanthemum: 2, lotus: 1 } },
    plots: defaultPlots(),
    fish: defaultFish(),
    poems: { unlocked: [], quizDone: [] },
    recipes: ['chrysanthemum-tea', 'lotus-porridge'],
    collections: { flowers: [], dishes: [], fish: [] },
    journal: [],
    lastSeen: Date.now(),
    settings: { muted: false },
    session: null
  }
}

export const state = reactive(defaultState())

export function serialize() {
  return JSON.parse(JSON.stringify(state))
}

let saveTimer = null
// 状态变更调用：刷新 lastSeen 并 debounce 2s 落盘
export function touch() {
  state.lastSeen = Date.now()
  clearTimeout(saveTimer)
  saveTimer = setTimeout(() => {
    writeSave(serialize())
  }, 2000)
}

export function flushSync() {
  clearTimeout(saveTimer)
  state.lastSeen = Date.now()
  writeSaveSync(serialize())
}

export function toggleMute() {
  state.settings.muted = !state.settings.muted
  touch()
}

export function startSession() {
  state.session = {
    start: Date.now(),
    meditationMin: 0,
    incense: 0,
    cooks: 0,
    harvests: 0,
    feeds: 0,
    unlocks: 0
  }
}

export function endSession() {
  if (!state.session) return
  const s = state.session
  if (Date.now() - s.start > 10000) state.journal.push({ ...s, end: Date.now() })
  state.session = null
}

// 长会话分段：每 5 分钟把当前小住记入日志并落盘，另起新段，久玩不丢记录
export function checkpointSession() {
  if (!state.session) return
  const s = state.session
  if (Date.now() - s.start <= 10000) return
  state.journal.push({ ...s, end: Date.now() })
  startSession()
  touch()
}

// 旧存档兼容：已移除的鱼种/食谱 ID 映射或剔除，避免渲染时查表落空
function migrate(saved) {
  if (Array.isArray(saved.fish)) {
    for (const f of saved.fish) if (!FISH_KINDS[f.kind]) f.kind = 'gold'
  }
  if (saved.collections) {
    if (Array.isArray(saved.collections.fish)) {
      saved.collections.fish = [...new Set(saved.collections.fish.map((k) => (FISH_KINDS[k] ? k : 'gold')))]
    }
    if (Array.isArray(saved.collections.dishes)) {
      saved.collections.dishes = saved.collections.dishes.filter((id) => RECIPES[id])
    }
  }
  if (Array.isArray(saved.recipes)) saved.recipes = saved.recipes.filter((id) => RECIPES[id])
  return saved
}

export async function init() {
  const saved = await readSave()
  if (saved && saved.version === SAVE_VERSION) {
    const base = defaultState()
    Object.assign(state, base, migrate(saved), {
      settings: { ...base.settings, ...(saved.settings || {}) },
      session: null
    })
  }
  startSession()
  // 注意：此处不可 touch()，否则 lastSeen 被刷新，离线结算永远算出 0；
  // 由 App 在 applyOffline() 之后再 touch() 标记新会话起点
  window.addEventListener('beforeunload', () => {
    endSession()
    flushSync()
  })
}