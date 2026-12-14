// 禅意生活 · 禅房系统：坐禅计时 / 研读解锁诗集 / 填句轻问答
import { ref } from 'vue'
import { state, touch } from '../store.js'
import { gain, spend } from './economy.js'
import { POEMS } from '../data/poems.js'

export const STUDY_COST = 8
export const QUIZ_REWARD = 6

export const meditating = ref(false)
export const medSeconds = ref(0)
let timer = null

// 坐禅：每满 1 分钟 +1 禅意，计入本次会话记录
export function startMeditation() {
  if (meditating.value) return
  meditating.value = true
  medSeconds.value = 0
  timer = setInterval(() => {
    medSeconds.value++
    if (medSeconds.value % 60 === 0) {
      gain(1)
      if (state.session) state.session.meditationMin++
    }
  }, 1000)
}

export function stopMeditation() {
  if (!meditating.value) return
  clearInterval(timer)
  timer = null
  meditating.value = false
  touch()
}

export function nextPoem() {
  return POEMS.find((p) => !state.poems.unlocked.includes(p.id)) || null
}

// 研读：花禅意值按序解锁下一首
export function study() {
  const p = nextPoem()
  if (!p || !spend(STUDY_COST)) return null
  state.poems.unlocked.push(p.id)
  if (state.session) state.session.unlocks++
  touch()
  return p
}

// 轻问答：填句。同一首诗题目固定（确定性选题与洗牌）
export function buildQuiz(poem) {
  const i = POEMS.findIndex((p) => p.id === poem.id)
  const hide = poem.lines.length > 2 ? 1 : 0
  const answer = poem.lines[hide]
  const d1 = POEMS[(i + 7) % POEMS.length].lines[0]
  const alt = POEMS[(i + 13) % POEMS.length].lines
  const d2 = alt[1] || alt[0]
  const opts = [answer, d1, d2]
  const rot = i % 3
  const options = opts.slice(rot).concat(opts.slice(0, rot))
  return {
    hide,
    answer,
    options,
    prompt: poem.lines.map((l, k) => (k === hide ? '＿＿＿＿＿' : l))
  }
}

// 答对一次性奖励；答错可重试，不扣禅意
export function answerQuiz(poem, choice) {
  if (state.poems.quizDone.includes(poem.id)) return null
  const ok = choice === buildQuiz(poem).answer
  if (ok) {
    state.poems.quizDone.push(poem.id)
    gain(QUIZ_REWARD)
  }
  touch()
  return ok
}