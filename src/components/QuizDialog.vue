<script setup>
// 禅意生活 · 填句轻问答：三选一，答对一次性 +15 禅意
import { ref } from 'vue'
import { buildQuiz, answerQuiz, QUIZ_REWARD } from '../game/systems/zen.js'

const props = defineProps({ poem: { type: Object, required: true } })
const emit = defineEmits(['done'])

const quiz = ref(buildQuiz(props.poem))
const feedback = ref('')

function pick(option) {
  const ok = answerQuiz(props.poem, option)
  if (ok === null) return
  feedback.value = ok ? `悟了 · 禅意 +${QUIZ_REWARD}` : '再想想，诗意在山水之间'
  if (ok) emit('done')
}
</script>

<template>
  <div class="quiz">
    <div class="lines">
      <p v-for="(l, i) in quiz.prompt" :key="i" :class="{ blank: l === '＿＿＿＿＿' }">{{ l }}</p>
    </div>
    <p class="quiz-tip">选出空缺的一句</p>
    <button v-for="o in quiz.options" :key="o" class="option" @click="pick(o)">
      {{ o }}
    </button>
    <p class="feedback">{{ feedback }}</p>
  </div>
</template>

<style scoped>
.lines p {
  text-align: center;
  font-size: 16px;
  letter-spacing: 4px;
  line-height: 2;
}

.lines .blank {
  color: var(--accent);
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