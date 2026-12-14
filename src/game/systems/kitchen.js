// 禅意生活 · 灶房系统：食材校验 / 火候品质烹饪 / 商店购方解锁
import { state, touch } from '../store.js'
import { RECIPES, QUALITY_REWARD } from '../data/recipes.js'
import { gain, spend, takeItem } from './economy.js'

export function canCook(id) {
  const r = RECIPES[id]
  if (!r || !state.recipes.includes(id)) return false
  return Object.entries(r.needs).every(([k, n]) => (state.inventory[k] || 0) >= n)
}

// 烹饪：hits 为三次控火命中佳区的次数（3 完美 +40 / 2 尚可 +20 / ≤1 糊 +5）
export function cook(id, hits) {
  if (!canCook(id)) return null
  const r = RECIPES[id]
  for (const [k, n] of Object.entries(r.needs)) takeItem(k, n)
  const quality = hits >= 3 ? 'perfect' : hits === 2 ? 'ok' : 'burnt'
  const got = QUALITY_REWARD[quality]
  gain(got)
  if (!state.collections.dishes.includes(id)) state.collections.dishes.push(id)
  if (state.session) state.session.cooks++
  touch()
  return { quality, got }
}

// 购方：山间小铺花禅意解锁新食方
export function recipeCost(id) {
  return RECIPES[id].cost
}

export function lockedRecipes() {
  return Object.keys(RECIPES).filter((id) => !state.recipes.includes(id))
}

export function buyRecipe(id) {
  const r = RECIPES[id]
  if (!r || state.recipes.includes(id) || !spend(recipeCost(id))) return false
  state.recipes.push(id)
  touch()
  return true
}