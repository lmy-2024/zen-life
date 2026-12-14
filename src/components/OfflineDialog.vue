<script setup>
// 禅意生活 · 离线结算弹窗：上次离开后的生长与禅意补算摘要
defineProps({ summary: { type: Object, default: null } })
defineEmits(['dismiss'])
</script>

<template>
  <div v-if="summary" class="offline">
    <div class="offline-card">
      <p class="offline-title">别来无恙</p>
      <p class="offline-line">你离开的 {{ summary.minutes }} 分钟里：</p>
      <p class="offline-line">
        禅意 +{{ summary.zen }} · 植物长进 {{ summary.grown }} 畦 · 锦鲤长进
        {{ summary.fishGrown }} 尾
      </p>
      <button class="offline-btn" @click="$emit('dismiss')">回到庭院</button>
    </div>
  </div>
</template>

<style scoped>
.offline {
  position: fixed;
  inset: 0;
  z-index: 60;
  background: rgba(58, 58, 53, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
}

.offline-card {
  background: var(--paper);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  padding: 22px 30px;
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.offline-title {
  font-size: 18px;
  letter-spacing: 6px;
  text-indent: 6px;
}

.offline-line {
  color: var(--ink-soft);
  font-size: 13px;
  letter-spacing: 1px;
}

.offline-btn {
  margin-top: 6px;
  background: var(--moss);
  color: #fff;
  border-radius: 8px;
  padding: 8px 22px;
  letter-spacing: 3px;
}
</style>