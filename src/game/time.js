// 禅意生活 · 真实时钟：昼夜分段 + 时辰 + 日期标签
import { ref } from 'vue'

export const now = ref(Date.now())
setInterval(() => {
  now.value = Date.now()
}, 30000)

export function daypart(ts = Date.now()) {
  const h = new Date(ts).getHours()
  if (h >= 5 && h < 7) return 'dawn'
  if (h >= 7 && h < 17) return 'day'
  if (h >= 17 && h < 19) return 'dusk'
  return 'night'
}

export const DAYPART_LABEL = { dawn: '拂晓', day: '白昼', dusk: '黄昏', night: '夜' }

const SHICHEN = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥']

export function shichen(ts = Date.now()) {
  const h = new Date(ts).getHours()
  return SHICHEN[Math.floor(((h + 1) % 24) / 2)] + '时'
}

export function dateLabel(ts = Date.now()) {
  const d = new Date(ts)
  return `${d.getMonth() + 1}月${d.getDate()}日`
}