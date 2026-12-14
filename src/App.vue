<script setup>
// 禅意生活 · 应用外壳：场景路由 + HUD + 环境音接入
import { ref, computed, watch, onMounted } from 'vue'
import { state, init, toggleMute, checkpointSession, touch } from './game/store.js'
import { startAudio, setMuted } from './game/audio.js'
import { tickGarden } from './game/systems/garden.js'
import { tickFish } from './game/systems/fish.js'
import { applyOffline, offlineSummary } from './game/systems/offline.js'
import Hud from './components/Hud.vue'
import ShopPanel from './components/ShopPanel.vue'
import CollectionPanel from './components/CollectionPanel.vue'
import JournalPanel from './components/JournalPanel.vue'
import PoemPanel from './components/PoemPanel.vue'
import MainScene from './scenes/MainScene.vue'
import Garden from './scenes/Garden.vue'
import ZenRoom from './scenes/ZenRoom.vue'
import Pond from './scenes/Pond.vue'
import Kitchen from './scenes/Kitchen.vue'
import SceneFrame from './components/SceneFrame.vue'

const scene = ref('main')
const shopOpen = ref(false)
const collectOpen = ref(false)
const journalOpen = ref(false)
const poemsOpen = ref(false)
const offlineDismissed = ref(false)

const SUB = {
  zen: { art: 'zenroom.png', title: '禅房' },
  pond: { art: 'pond.png', title: '池塘' },
  kitchen: { art: 'kitchen.png', title: '灶房' },
  garden: { art: 'garden.png', title: '园圃' }
}

const sub = computed(() => SUB[scene.value])
const subArt = computed(() => import.meta.env.BASE_URL + 'art/' + sub.value.art)

function enter(key) {
  scene.value = key
}

function back() {
  scene.value = 'main'
}

onMounted(async () => {
  await init()
  applyOffline()
  // 离线结算完成后再刷新 lastSeen，标记新会话起点
  touch()
  setMuted(state.settings.muted)
  // 全局心跳：推进植物与锦鲤生长
  setInterval(() => {
    tickGarden()
    tickFish()
  }, 5000)
  // 久玩保护：每 5 分钟把当前小住分段记入日志并落盘
  setInterval(checkpointSession, 5 * 60 * 1000)
  // 浏览器自动播放策略：首次交互后启动环境音
  window.addEventListener(
    'pointerdown',
    () => {
      startAudio()
      setMuted(state.settings.muted)
    },
    { once: true }
  )
})

watch(
  () => state.settings.muted,
  (m) => setMuted(m)
)
</script>

<template>
  <div class="shell">
    <header class="topbar">
      <h1 class="title">禅意生活</h1>
      <p class="subtitle">一方庭院 · 半日闲心</p>
    </header>

    <Hud
      @toggle-mute="toggleMute"
      @open-shop="shopOpen = true"
      @open-collect="collectOpen = true"
      @open-journal="journalOpen = true"
      @open-poems="poemsOpen = true"
    />

    <main class="stage">
      <MainScene v-if="scene === 'main'" @enter="enter" />
      <Garden v-else-if="scene === 'garden'" @back="back" />
      <ZenRoom v-else-if="scene === 'zen'" @back="back" />
      <Pond v-else-if="scene === 'pond'" @back="back" />
      <Kitchen v-else-if="scene === 'kitchen'" @back="back" />
      <SceneFrame v-else :art="subArt" :title="sub.title" @back="back">
        <div class="coming">
          <span class="seal">禅</span>
          <p>此景尚在营造之中</p>
        </div>
      </SceneFrame>
    </main>

    <footer class="foot">静观万物皆自得</footer>

    <ShopPanel :open="shopOpen" @close="shopOpen = false" />
    <CollectionPanel :open="collectOpen" @close="collectOpen = false" />
    <JournalPanel :open="journalOpen" @close="journalOpen = false" />
    <PoemPanel :open="poemsOpen" @close="poemsOpen = false" />

    <!-- 离线结算弹窗：上次离开后的生长与禅意补算 -->
    <div v-if="offlineSummary && !offlineDismissed" class="offline">
      <div class="offline-card">
        <p class="offline-title">别来无恙</p>
        <p class="offline-line">
          你离开的 {{ offlineSummary.minutes }} 分钟里：
        </p>
        <p class="offline-line">
          禅意 +{{ offlineSummary.zen }} · 植物长进 {{ offlineSummary.grown }} 畦 · 锦鲤长进
          {{ offlineSummary.fishGrown }} 尾
        </p>
        <button class="offline-btn" @click="offlineDismissed = true">回到庭院</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.shell {
  height: 100%;
  display: flex;
  flex-direction: column;
  max-width: 1100px;
  margin: 0 auto;
  padding: 16px;
  gap: 12px;
}

.topbar {
  text-align: center;
  padding: 8px 0 0;
}

.title {
  font-size: 26px;
  font-weight: 600;
  letter-spacing: 12px;
  text-indent: 12px;
}

.subtitle {
  margin-top: 4px;
  color: var(--ink-soft);
  font-size: 12px;
  letter-spacing: 4px;
}

.stage {
  flex: 1;
  position: relative;
  min-height: 420px;
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  overflow: hidden;
}

.coming {
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 14px;
  color: rgba(245, 241, 232, 0.95);
  text-shadow: 0 1px 6px rgba(0, 0, 0, 0.5);
  letter-spacing: 3px;
}

.foot {
  text-align: center;
  color: var(--ink-soft);
  font-size: 12px;
  letter-spacing: 3px;
  padding-bottom: 4px;
}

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