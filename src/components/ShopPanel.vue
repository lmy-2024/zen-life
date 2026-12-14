<script setup>
// 禅意生活 · 商店：种子 / 鱼食 / 米 / 食方
import { computed } from 'vue'
import { state } from '../game/store.js'
import { SEEDS, ITEM_NAMES } from '../game/data/seeds.js'
import { RECIPES } from '../game/data/recipes.js'
import { spend, addItem, addSeed } from '../game/systems/economy.js'
import { lockedRecipes, recipeCost, buyRecipe } from '../game/systems/kitchen.js'

defineProps({ open: { type: Boolean, default: false } })
defineEmits(['close'])

const forSale = computed(() => lockedRecipes().map((id) => ({ id, ...RECIPES[id], cost: recipeCost(id) })))

function buySeed(id) {
  if (spend(SEEDS[id].cost)) addSeed(id)
}

function buyItem(key, cost) {
  if (spend(cost)) addItem(key)
}
</script>

<template>
  <div v-if="open" class="overlay" @click.self="$emit('close')">
    <div class="panel">
      <div class="head">
        <span>山间小铺</span>
        <button class="close" @click="$emit('close')">合上</button>
      </div>
      <p class="zen-line">持有禅意 {{ state.zen }}</p>

      <p class="group">种子</p>
      <div v-for="(s, id) in SEEDS" :key="id" class="row">
        <span class="name">{{ s.name }}种</span>
        <span class="own">存 {{ state.inventory.seeds[id] || 0 }}</span>
        <button class="buy" :disabled="state.zen < s.cost" @click="buySeed(id)">
          {{ s.cost }} 禅意
        </button>
      </div>

      <p class="group">杂物</p>
      <div class="row">
        <span class="name">{{ ITEM_NAMES.feed }}</span>
        <span class="own">存 {{ state.inventory.feed || 0 }}</span>
        <button class="buy" :disabled="state.zen < 10" @click="buyItem('feed', 10)">10 禅意</button>
      </div>
      <div class="row">
        <span class="name">{{ ITEM_NAMES.rice }}</span>
        <span class="own">存 {{ state.inventory.rice || 0 }}</span>
        <button class="buy" :disabled="state.zen < 5" @click="buyItem('rice', 5)">5 禅意</button>
      </div>

      <p class="group">食方 · 已得 {{ state.recipes.length }}/{{ Object.keys(RECIPES).length }}</p>
      <p v-if="!forSale.length" class="sold-out">八方已齐 · 灶上见真章</p>
      <div v-for="r in forSale" :key="r.id" class="row">
        <span class="name">《{{ r.name }}》</span>
        <span class="own">+{{ r.zen }} 禅意/道</span>
        <button class="buy" :disabled="state.zen < r.cost" @click="buyRecipe(r.id)">
          {{ r.cost }} 禅意
        </button>
      </div>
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
  width: 380px;
  max-height: 80vh;
  overflow: auto;
  background: var(--paper);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  padding: 18px 20px;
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

.zen-line {
  margin: 8px 0 4px;
  color: var(--moss-deep);
  font-size: 13px;
}

.group {
  margin: 12px 0 6px;
  color: var(--ink-soft);
  font-size: 12px;
  letter-spacing: 3px;
}

.row {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 6px 0;
  border-bottom: 1px dashed var(--paper-deep);
}

.name {
  flex: 1;
  font-size: 14px;
}

.own {
  color: var(--ink-soft);
  font-size: 12px;
}

.buy {
  background: var(--moss);
  color: #fff;
  border-radius: 999px;
  padding: 4px 12px;
  font-size: 12px;
}

.buy:disabled {
  background: var(--paper-deep);
  color: var(--ink-soft);
  cursor: not-allowed;
}

.sold-out {
  padding: 6px 0;
  color: var(--ink-soft);
  font-size: 12px;
  letter-spacing: 2px;
}
</style>