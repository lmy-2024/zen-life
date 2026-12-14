<script setup>
// 禅意生活 · 禅居诗集：目录 / 原文注释赏析 / 填句轻问答
import { ref, computed } from 'vue'
import { state } from '../game/store.js'
import { POEMS } from '../game/data/poems.js'
import { buildQuiz, answerQuiz, QUIZ_REWARD } from '../game/systems/zen.js'

defineProps({ open: { type: Boolean, default: false } })
defineEmits(['close'])

const selected = ref(null)
const quiz = ref(null)
const feedback = ref('')

const unlockedPoems = computed(() => POEMS.filter((p) => state.poems.unlocked.includes(p.id)))

function openPoem(p) {
  selected.value = p
  quiz.value = null
  feedback.value = ''
}

function backToList() {
  selected.value = null
  quiz.value = null
  feedback.value = ''
}

function startQuiz() {
  quiz.value = buildQuiz(selected.value)
  feedback.value = ''
}

function pick(option) {
  const ok = answerQuiz(selected.value, option)
  if (ok === null) return
  feedback.value = ok ? `悟了 · 禅意 +${QUIZ_REWARD}` : '再想想，诗意在山水之间'
  if (ok) quiz.value = null
}
</script>

<template>
  <div v-if="open" class="overlay" @click.self="$emit('close')">
    <div class="panel">
      <div class="head">
        <span>禅居诗集</span>
        <button class="close" @click="$emit('close')">合卷</button>
      </div>

      <!-- 目录 -->
      <template v-if="!selected">
        <p v-if="!unlockedPoems.length" class="empty">
          诗集尚空 · 回禅房研读可藏诗
        </p>
        <button v-for="p in unlockedPoems" :key="p.id" class="entry" @click="openPoem(p)">
          <span class="t">《{{ p.title }}》</span>
          <span class="a">{{ p.dynasty }} · {{ p.author }}</span>
          <span v-if="state.poems.quizDone.includes(p.id)" class="done">悟</span>
        </button>
      </template>

      <!-- 诗篇 -->
      <template v-else>
        <button class="back" @click="backToList">返回目录</button>
        <p class="poem-title">《{{ selected.title }}》</p>
        <p class="poem-author">{{ selected.dynasty }} · {{ selected.author }}</p>

        <div v-if="!quiz" class="lines">
          <p v-for="(l, i) in selected.lines" :key="i">{{ l }}</p>
        </div>
        <div v-else class="lines quiz-lines">
          <p v-for="(l, i) in quiz.prompt" :key="i" :class="{ blank: l === '＿＿＿＿＿' }">{{ l }}</p>
        </div>

        <template v-if="!quiz">
          <p class="note">注 · {{ selected.note }}</p>
          <p class="apprec">赏 · {{ selected.apprec }}</p>
          <button
            v-if="!state.poems.quizDone.includes(selected.id)"
            class="act"
            @click="startQuiz"
          >
            试填一句 · 悟得 {{ QUIZ_REWARD }} 禅意
          </button>
          <p v-else class="done-line">此诗已悟</p>
        </template>
        <template v-else>
          <p class="quiz-tip">选出空缺的一句</p>
          <button v-for="o in quiz.options" :key="o" class="option" @click="pick(o)">
            {{ o }}
          </button>
        </template>
        <p class="feedback">{{ feedback }}</p>
      </template>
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
  width: 420px;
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

.close,
.back {
  font-size: 12px;
  color: var(--ink-soft);
  letter-spacing: 2px;
}

.back {
  margin-top: 10px;
}

.empty {
  margin: 24px 0;
  text-align: center;
  color: var(--ink-soft);
  font-size: 13px;
  letter-spacing: 2px;
}

.entry {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 4px;
  border-bottom: 1px dashed var(--paper-deep);
  text-align: left;
}

.entry .t {
  flex: 1;
  font-size: 14px;
}

.entry .a {
  color: var(--ink-soft);
  font-size: 12px;
}

.entry .done {
  background: #a63f2e;
  color: #f5f1e8;
  font-size: 11px;
  border-radius: 4px;
  padding: 1px 5px;
}

.poem-title {
  margin-top: 10px;
  text-align: center;
  font-size: 18px;
  letter-spacing: 3px;
}

.poem-author {
  text-align: center;
  color: var(--ink-soft);
  font-size: 12px;
  margin: 4px 0 12px;
  letter-spacing: 2px;
}

.lines p {
  text-align: center;
  font-size: 16px;
  letter-spacing: 4px;
  line-height: 2;
}

.lines .blank {
  color: var(--accent);
}

.note,
.apprec {
  margin-top: 10px;
  font-size: 12px;
  color: var(--ink-soft);
  line-height: 1.8;
}

.act {
  display: block;
  margin: 14px auto 0;
  background: var(--moss);
  color: #fff;
  border-radius: 8px;
  padding: 7px 16px;
  font-size: 13px;
  letter-spacing: 2px;
}

.done-line {
  margin-top: 14px;
  text-align: center;
  color: #a63f2e;
  font-size: 13px;
  letter-spacing: 3px;
}

.quiz-tip {
  margin: 12px 0 6px;
  text-align: center;
  color: var(--ink-soft);
  font-size: 12px;
  letter-spacing: 2px;
}

.option {
  display: block;
  width: 100%;
  margin: 6px 0;
  padding: 8px;
  background: var(--paper-deep);
  border-radius: 8px;
  font-size: 14px;
  letter-spacing: 3px;
}

.option:hover {
  background: var(--sand);
}

.feedback {
  margin-top: 10px;
  min-height: 18px;
  text-align: center;
  color: var(--moss-deep);
  font-size: 13px;
  letter-spacing: 2px;
}
</style>