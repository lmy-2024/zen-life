// 禅意生活 · 灶房系统：食材校验 / 烹饪 / 食谱解锁
import { state, touch } from '../store.js'
import { RECIPES } from '../data/recipes.js'
import { gain, takeItem } from './economy.js'

export function canCook(id) {
  const r = RECIPES[id]
  if (!r || !state.recipes.includes(id)) return false
  return Object.entries(r.needs).every(([k, n]) => (state.inventory[k] || 0) >= n)
}

export function cook(id) {
  if (!canCook(id)) return false
  const r = RECIPES[id]
  for (const [k, n] of Object.entries(r.needs)) takeItem(k, n)
  gain(r.zen)
  if (!state.collections.dishes.includes(id)) state.collections.dishes.push(id)
  if (state.session) state.session.cooks++
  touch()
  return true
}

// 收获新食材时自动解锁对应食谱
export function unlockRecipesFor(ingredient) {
  let changed = false
  for (const [id, r] of Object.entries(RECIPES)) {
    if (r.needs[ingredient] && !state.recipes.includes(id)) {
      state.recipes.push(id)
      changed = true
    }
  }
  if (changed) touch()
  return changed
}