// 禅意生活 · 食谱：食材需求 / 购方价（八方，山间小铺购方解锁；回报由火候品质定）
export const RECIPES = {
  'chrysanthemum-tea': { name: '菊花茶', needs: { chrysanthemum: 1 }, cost: 15, desc: '东篱菊一盏，清心明目。' },
  'lotus-porridge': { name: '莲子粥', needs: { 'lotus-seed': 1, rice: 1 }, cost: 18, desc: '莲心清苦，粥底温甘。' },
  'bamboo-rice': { name: '竹叶饭', needs: { 'bamboo-leaf': 1, rice: 1 }, cost: 20, desc: '竹香入饭，山家清供。' },
  'osmanthus-cake': { name: '桂花糕', needs: { osmanthus: 1, rice: 1 }, cost: 24, desc: '桂子月中落，甜香满蒸笼。' },
  'veggie-bun': { name: '山蔬包', needs: { 'bamboo-leaf': 2, rice: 1 }, cost: 26, desc: '山蔬入馅，竹香满笼。' },
  'snow-tea': { name: '雪水煎茶', needs: { chrysanthemum: 2 }, cost: 28, desc: '雪水慢煎，茶烟轻扬。' },
  'orchid-soup': { name: '兰草汤', needs: { orchid: 1 }, cost: 30, desc: '幽兰入汤，清气满室。' },
  'peony-feast': { name: '牡丹宴', needs: { 'peony-petal': 1, rice: 2 }, cost: 36, desc: '花瓣佐饭，富贵亦清欢。' }
}

// 火候品质定额回报：完美(3中) +40 / 尚可(2中) +20 / 糊(≤1中) +5
export const QUALITY_REWARD = { perfect: 40, ok: 20, burnt: 5 }
export const QUALITY_LABEL = { perfect: '完美', ok: '尚可', burnt: '糊' }