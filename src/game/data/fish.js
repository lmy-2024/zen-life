// 禅意生活 · 锦鲤品种：花色 / 身价 / 成长阶段
export const FISH_KINDS = {
  'red-white': { name: '红白', cost: 40, body: '#d95f4c', patch: '#f5f1e8' },
  gold: { name: '山吹', cost: 60, body: '#e8c15a', patch: '#f7e3a1' },
  showa: { name: '昭和', cost: 80, body: '#3a3a35', patch: '#d95f4c' },
  asagi: { name: '浅黄', cost: 100, body: '#7a9bb5', patch: '#d95f4c' }
}

export const FISH_STAGES = ['鱼苗', '幼鱼', '成鱼', '壮鱼']

export function fishStage(growth) {
  if (growth >= 100) return 3
  if (growth >= 60) return 2
  if (growth >= 30) return 1
  return 0
}