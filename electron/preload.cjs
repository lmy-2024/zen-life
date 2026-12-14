// 禅意生活 · preload：仅暴露存档桥，渲染进程无 Node 权限
const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('zenAPI', {
  readSave: () => ipcRenderer.invoke('save:read'),
  writeSave: (raw) => ipcRenderer.invoke('save:write', raw),
  writeSaveSync: (raw) => ipcRenderer.sendSync('save:write-sync', raw),
  platform: process.platform
})