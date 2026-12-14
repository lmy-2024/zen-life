// 禅意生活 · 经济系统：禅意值收支 + 库存增减
import { state, touch } from '../store.js'

export function gain(n) {
  state.zen += n
  touch()
}

export function spend(n) {
  if (state.zen < n) return false
  state.zen -= n
  touch()
  return true
}

export function addItem(key, n = 1) {
  state.inventory[key] = (state.inventory[key] || 0) + n
  touch()
}

export function takeItem(key, n = 1) {
  if ((state.inventory[key] || 0) < n) return false
  state.inventory[key] -= n
  touch()
  return true
}

export function addSeed(id, n = 1) {
  state.inventory.seeds[id] = (state.inventory.seeds[id] || 0) + n
  touch()
}

export function takeSeed(id) {
  if ((state.inventory.seeds[id] || 0) < 1) return false
  state.inventory.seeds[id] -= 1
  touch()
  return true
}