// 禅意生活 · 种子配置：成本 / 产物 / 花色 / 三阶段时长（分钟，前快后慢）
export const STAGE_NAMES = ['播种', '发芽', '成熟', '开花']

export const SEEDS = {
  chrysanthemum: { name: '菊', cost: 10, ingredient: 'chrysanthemum', color: '#e8c15a', stages: [5, 30, 120] },
  lotus: { name: '莲', cost: 15, ingredient: 'lotus-seed', color: '#e9a8b2', stages: [5, 30, 120] },
  bamboo: { name: '竹', cost: 20, ingredient: 'bamboo-leaf', color: '#7d9b76', stages: [5, 30, 120] },
  osmanthus: { name: '桂', cost: 25, ingredient: 'osmanthus', color: '#f0b429', stages: [5, 30, 120] },
  peony: { name: '牡丹', cost: 30, ingredient: 'peony-petal', color: '#d76a8c', stages: [5, 30, 120] },
  orchid: { name: '兰', cost: 35, ingredient: 'orchid', color: '#9b8ec4', stages: [5, 30, 120] }
}

export const ITEM_NAMES = {
  rice: '米',
  feed: '鱼食',
  chrysanthemum: '菊花',
  'lotus-seed': '莲子',
  'bamboo-leaf': '竹叶',
  osmanthus: '桂花',
  'peony-petal': '牡丹瓣',
  orchid: '兰花'
}