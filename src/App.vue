<script setup>
// 禅意生活 · 应用外壳：M1 骨架（HUD + 场景占位），M2 起填充主场景
import { onMounted } from 'vue'
import { state, init } from './game/store.js'

onMounted(init)
</script>

<template>
  <div class="shell">
    <header class="topbar">
      <h1 class="title">禅意生活</h1>
      <p class="subtitle">一方庭院 · 半日闲心</p>
    </header>

    <div class="hud">
      <span class="chip">禅意 {{ state.zen }}</span>
      <span class="chip soft">{{ state.settings.muted ? '静音' : '有声' }}</span>
    </div>

    <main class="stage">
      <div class="placeholder">
        <span class="placeholder-icon">🪷</span>
        <p>庭院即将落成……</p>
      </div>
    </main>

    <footer class="foot">静观万物皆自得</footer>
  </div>
</template>

<style scoped>
.shell {
  height: 100%;
  display: flex;
  flex-direction: column;
  max-width: 960px;
  margin: 0 auto;
  padding: 16px;
  gap: 12px;
}

.topbar {
  text-align: center;
  padding: 12px 0 4px;
}

.title {
  font-size: 28px;
  font-weight: 600;
  letter-spacing: 12px;
  text-indent: 12px;
}

.subtitle {
  margin-top: 6px;
  color: var(--ink-soft);
  font-size: 13px;
  letter-spacing: 4px;
}

.hud {
  display: flex;
  justify-content: center;
  gap: 10px;
}

.chip {
  background: var(--moss);
  color: #fff;
  border-radius: 999px;
  padding: 4px 16px;
  font-size: 13px;
  letter-spacing: 2px;
}

.chip.soft {
  background: var(--paper-deep);
  color: var(--ink-soft);
}

.stage {
  flex: 1;
  background: var(--paper-deep);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 320px;
}

.placeholder {
  text-align: center;
  color: var(--ink-soft);
}

.placeholder-icon {
  font-size: 48px;
  display: block;
  margin-bottom: 12px;
}

.foot {
  text-align: center;
  color: var(--ink-soft);
  font-size: 12px;
  letter-spacing: 3px;
  padding-bottom: 8px;
}
</style>