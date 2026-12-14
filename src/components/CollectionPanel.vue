<script setup>
// 禅意生活 · 山居图鉴：花草 / 菜肴 / 锦鲤收藏进度
import { computed } from 'vue'
import { state } from '../game/store.js'
import { SEEDS } from '../game/data/seeds.js'
import { RECIPES } from '../game/data/recipes.js'
import { FISH_KINDS } from '../game/data/fish.js'

defineProps({ open: { type: Boolean, default: false } })
defineEmits(['close'])

const groups = computed(() => [
  { title: '花草', items: Object.entries(SEEDS).map(([id, s]) => ({ id, name: s.name + '花' })), got: state.collections.flowers },
  { title: '菜肴', items: Object.entries(RECIPES).map(([id, r]) => ({ id, name: r.name })), got: state.collections.dishes },
  { title: '锦鲤', items: Object.entries(FISH_KINDS).map(([id, k]) => ({ id, name: k.name })), got: state.collections.fish }
])
</script>

<template>
  <div v-if="open" class="overlay" @click.self="$emit('close')">
    <div class="panel">
      <div class="head">
        <span>山居图鉴</span>
        <button class="close" @click="$emit('close')">合册</button>
      </div>
      <div v-for="g in groups" :key="g.title" class="group">
        <p class="group-title">{{ g.title }} · {{ g.got.length }}/{{ g.items.length }}</p>
        <div class="grid">
          <span v-for="it in g.items" :key="it.id" class="cell" :class="{ got: g.got.includes(it.id) }">
            {{ g.got.includes(it.id) ? it.name : '？？' }}
          </span>
        </div>
      </div>
      <p class="foot-line">收获花草、下厨做菜、养鲤至成鱼，皆入此册</p>
    </div>
  </div>
</template>

<style scoped>
.overlay {
  position: fixed;
  inset: 0;
  z-index: 50;
  background: rgba(58, 58, 53, 0.35);
  display: flex;
  align-items: center;
  justify-content: center;
}

.panel {
  width: 400px;
  max-height: 80vh;
  overflow: auto;
  background: var(--paper);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  padding: 18px 22px;
}

.head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 17px;
  letter-spacing: 4px;
}

.close {
  font-size: 12px;
  color: var(--ink-soft);
  letter-spacing: 2px;
}

.group {
  margin-top: 14px;
}

.group-title {
  color: var(--ink-soft);
  font-size: 12px;
  letter-spacing: 3px;
  margin-bottom: 6px;
}

.grid {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.cell {
  padding: 5px 12px;
  border-radius: 999px;
  background: var(--paper-deep);
  color: var(--ink-soft);
  font-size: 12px;
  letter-spacing: 2px;
}

.cell.got {
  background: var(--moss);
  color: #fff;
}

.foot-line {
  margin-top: 16px;
  text-align: center;
  color: var(--ink-soft);
  font-size: 11px;
  letter-spacing: 2px;
}
</style>