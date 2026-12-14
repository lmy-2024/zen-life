// 禅意生活 · 禅房系统：选香坐禅 / 研读解锁诗集 / 填句轻问答
import { ref } from 'vue'
import { state, touch } from '../store.js'
import { gain, spend } from './economy.js'
import { POEMS } from '../data/poems.js'

export const STUDY_COST = 20
export const QUIZ_REWARD = 15
// 香时长可选 1/3/5 分钟；完成奖励 分钟数×10 禅意并解锁下一首未解锁诗
export const INCENSE_CHOICES = [1, 3, 5]
export const ZEN_PER_MINUTE = 10

export const meditating = ref(false)
export const medSeconds = ref(0)
export const incenseMinutes = ref(3)
export const incenseDone = ref(false)
export const lastReward = ref(null)
let timer = null

export function startMeditation(minutes) {
  if (meditating.value) return
  if (INCENSE_CHOICES.includes(minutes)) incenseMinutes.value = minutes
  meditating.value = true
  incenseDone.value = false
  lastReward.value = null
  medSeconds.value = 0
  timer = setInterval(() => {
    medSeconds.value++
    if (medSeconds.value >= incenseMinutes.value * 60) completeMeditation()
  }, 1000)
}

// 香尽圆满：分钟数×10 禅意 + 解锁下一首未解锁诗
function completeMeditation() {
  clearInterval(timer)
  timer = null
  meditating.value = false
  incenseDone.value = true
  const mins = incenseMinutes.value
  const zen = mins * ZEN_PER_MINUTE
  gain(zen)
  const p = nextPoem()
  if (p) {
    state.poems.unlocked.push(p.id)
    if (state.session) state.session.unlocks++
  }
  if (state.session) {
    state.session.meditationMin += mins
    state.session.incense = (state.session.incense || 0) + 1
  }
  lastReward.value = { zen, poem: p }
  touch()
}

// 中途出定：无奖励，但记录实际坐禅时长
export function stopMeditation() {
  if (!meditating.value) return
  clearInterval(timer)
  timer = null
  meditating.value = false
  if (state.session) state.session.meditationMin += Math.floor(medSeconds.value / 60)
  touch()
}

export function nextPoem() {
  return POEMS.find((p) => !state.poems.unlocked.includes(p.id)) || null
}

// 研读：花禅意值按序解锁下一首（坐禅之外的获取途径）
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