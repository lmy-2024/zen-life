<script setup>
// 禅意生活 · 香枝：燃烧进度（香身随剩余时间缩短）+ 火头 / 青烟
import { computed } from 'vue'

const props = defineProps({
  lit: { type: Boolean, default: false },
  remaining: { type: Number, default: 0 },
  total: { type: Number, default: 1 }
})

const stickH = computed(() => 4 + Math.round((Math.max(0, props.remaining) / props.total) * 56))
</script>

<template>
  <div class="incense" :style="{ '--h': stickH + 'px' }">
    <span v-if="lit" class="smoke"></span>
    <span v-if="lit" class="ember"></span>
    <span class="stick" :style="{ height: stickH + 'px' }"></span>
    <span class="holder"></span>
  </div>
</template>

<style scoped>
.incense {
  position: relative;
  width: 20px;
  height: 96px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;
}

.stick {
  width: 3px;
  background: linear-gradient(#8a5a3b, #6b4226);
  border-radius: 2px;
  transition: height 1s linear;
}

.holder {
  width: 16px;
  height: 6px;
  margin-top: -1px;
  background: var(--moss-deep);
  border-radius: 3px 3px 2px 2px;
}

.ember {
  position: absolute;
  bottom: calc(6px + var(--h, 60px));
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: radial-gradient(#ffd9a0, #e06a2b);
  box-shadow: 0 0 6px 2px rgba(224, 106, 43, 0.55);
  animation: ember 2s ease-in-out infinite;
}

.smoke {
  position: absolute;
  bottom: calc(12px + var(--h, 60px));
  width: 2px;
  height: 22px;
  background: linear-gradient(rgba(120, 120, 110, 0), rgba(120, 120, 110, 0.45));
  border-radius: 2px;
  animation: smoke 3s ease-in-out infinite;
}

@keyframes ember {
  0%,
  100% {
    opacity: 0.75;
  }
  50% {
    opacity: 1;
  }
}

@keyframes smoke {
  0% {
    transform: translateY(0) scaleY(0.7);
    opacity: 0;
  }
  40% {
    opacity: 0.7;
  }
  100% {
    transform: translateY(-14px) scaleY(1.15);
    opacity: 0;
  }
}
</style>