<script setup>
// 禅意生活 · 呼吸引导圆：4s 吸 - 2s 停 - 6s 呼（12s 一周）
defineProps({
  on: { type: Boolean, default: false },
  phase: { type: String, default: '静' }
})
</script>

<template>
  <div class="breath-wrap">
    <div class="breath" :class="{ on }"></div>
    <span class="breath-label">{{ phase }}</span>
  </div>
</template>

<style scoped>
.breath-wrap {
  position: relative;
  width: 96px;
  height: 96px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.breath {
  position: absolute;
  inset: 8px;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 30%, #b8d0b2, var(--moss));
  opacity: 0.55;
  transform: scale(0.72);
}

.breath.on {
  animation: breathe12 12s ease-in-out infinite;
}

/* 0-4s 吸（放大）、4-6s 停（保持）、6-12s 呼（缩回） */
@keyframes breathe12 {
  0% {
    transform: scale(0.72);
  }
  33.33% {
    transform: scale(1);
  }
  50% {
    transform: scale(1);
  }
  100% {
    transform: scale(0.72);
  }
}

.breath-label {
  position: relative;
  color: #fff;
  font-size: 20px;
  letter-spacing: 2px;
  text-shadow: 0 1px 4px rgba(0, 0, 0, 0.35);
}
</style>