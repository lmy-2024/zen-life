// 禅意生活 · 存档平台桥：Electron 走文件，浏览器调试回退 localStorage
const KEY = 'zen-life-save'

function parse(raw) {
  if (!raw) return null
  try {
    return JSON.parse(raw)
  } catch {
    return null
  }
}

export async function readSave() {
  if (window.zenAPI) return parse(await window.zenAPI.readSave())
  return parse(localStorage.getItem(KEY))
}

export async function writeSave(state) {
  const raw = JSON.stringify(state)
  if (window.zenAPI) return window.zenAPI.writeSave(raw)
  localStorage.setItem(KEY, raw)
  return true
}

// 退出前同步落盘通道
export function writeSaveSync(state) {
  const raw = JSON.stringify(state)
  if (window.zenAPI) return window.zenAPI.writeSaveSync(raw)
  localStorage.setItem(KEY, raw)
  return true
}