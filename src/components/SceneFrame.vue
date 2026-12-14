<script setup>
// 禅意生活 · 子场景画框：背景图 + 昼夜罩层 + 返回按钮
import { computed } from 'vue'
import { now, daypart } from '../game/time.js'

const props = defineProps({
  art: { type: String, required: true },
  title: { type: String, default: '' }
})
defineEmits(['back'])

const dp = computed(() => daypart(now.value))
</script>

<template>
  <div class="frame">
    <img class="bg" :src="art" alt="" />
    <div class="tint" :class="'tint-' + dp"></div>
    <button class="back" @click="$emit('back')">返回庭院</button>
    <span class="scene-title">{{ title }}</span>
    <div class="content">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.frame {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  border-radius: var(--radius);
}

.bg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.back {
  position: absolute;
  top: 12px;
  left: 12px;
  z-index: 3;
  background: rgba(245, 241, 232, 0.88);
  color: var(--ink);
  border-radius: 999px;
  padding: 6px 16px;
  font-size: 13px;
  letter-spacing: 2px;
  box-shadow: var(--shadow);
}

.scene-title {
  position: absolute;
  top: 12px;
  right: 16px;
  z-index: 3;
  color: rgba(245, 241, 232, 0.92);
  font-size: 15px;
  letter-spacing: 6px;
  text-shadow: 0 1px 6px rgba(0, 0, 0, 0.45);
}

.content {
  position: absolute;
  inset: 0;
  z-index: 2;
}
</style>