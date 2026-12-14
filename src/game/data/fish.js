// 禅意生活 · 锦鲤品种：花色 / 身价 / 成长阶段（幼鱼0 → 亚成100 → 成鱼300）
export const FISH_KINDS = {
  'red-white': { name: '红白', cost: 30, body: '#d95f4c', patch: '#f5f1e8' },
  tancho: { name: '丹顶', cost: 80, body: '#f5f1e8', patch: '#d95f4c' },
  showa: { name: '昭和', cost: 150, body: '#3a3a35', patch: '#d95f4c' },
  gold: { name: '黄金', cost: 200, body: '#e8c15a', patch: '#f7e3a1' }
}

export const GROWTH_MAX = 300
export const FISH_STAGES = ['幼鱼', '亚成', '成鱼']

export function fishStage(growth) {
  if (growth >= 300) return 2
  if (growth >= 100) return 1
  return 0
}