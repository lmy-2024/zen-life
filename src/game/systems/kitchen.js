// 禅意生活 · 灶房系统：食材校验 / 火候品质烹饪 / 商店购方解锁
import { state, touch } from '../store.js'
import { RECIPES } from '../data/recipes.js'
import { gain, spend, takeItem } from './economy.js'

export function canCook(id) {
  const r = RECIPES[id]
  if (!r || !state.recipes.includes(id)) return false
  return Object.entries(r.needs).every(([k, n]) => (state.inventory[k] || 0) >= n)
}

// 烹饪：quality 由火候小游戏结算（1.5 完美 / 1 尚可 / 0.5 失守），返回实得禅意
export function cook(id, quality = 1) {
  if (!canCook(id)) return 0
  const r = RECIPES[id]
  for (const [k, n] of Object.entries(r.needs)) takeItem(k, n)
  const got = Math.max(1, Math.round(r.zen * quality))
  gain(got)
  if (!state.collections.dishes.includes(id)) state.collections.dishes.push(id)
  if (state.session) state.session.cooks++
  touch()
  return got
}

// 购方：山间小铺花禅意解锁新食方
export function recipeCost(id) {
  return 10 + RECIPES[id].zen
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