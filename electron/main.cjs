// 禅意生活 · Electron 主进程：窗口 / 单实例 / 存档文件桥
const { app, BrowserWindow, ipcMain, Menu } = require('electron')
const path = require('path')
const fs = require('fs')

const gotLock = app.requestSingleInstanceLock()
if (!gotLock) app.quit()

// 存档路径：Win 便携=exe 同目录 save/；mac=userData；开发期=项目根 save/
function saveFile() {
  let dir
  if (!app.isPackaged) dir = path.join(__dirname, '..', 'save')
  else if (process.platform === 'win32')
    dir = path.join(process.env.PORTABLE_EXECUTABLE_DIR || path.dirname(app.getPath('exe')), 'save')
  else dir = app.getPath('userData')
  return path.join(dir, 'zen-save.json')
}

function writeRaw(raw) {
  fs.mkdirSync(path.dirname(saveFile()), { recursive: true })
  fs.writeFileSync(saveFile(), raw, 'utf8')
}

ipcMain.handle('save:read', () => {
  try {
    return fs.readFileSync(saveFile(), 'utf8')
  } catch {
    return null
  }
})
ipcMain.handle('save:write', (_e, raw) => {
  writeRaw(raw)
  return true
})
// 退出前同步落盘，避免异步 ipc 丢失最后一次状态
ipcMain.on('save:write-sync', (e, raw) => {
  try {
    writeRaw(raw)
    e.returnValue = true
  } catch {
    e.returnValue = false
  }
})

let win = null
function createWindow() {
  win = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 1024,
    minHeight: 700,
    backgroundColor: '#f5f1e8',
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false
    }
  })
  Menu.setApplicationMenu(null)
  win.loadFile(path.join(__dirname, '..', 'dist', 'index.html'))
  win.on('closed', () => {
    win = null
  })
}

if (gotLock) {
  app.whenReady().then(() => {
    createWindow()
    app.on('activate', () => {
      if (BrowserWindow.getAllWindows().length === 0) createWindow()
    })
    // 冒烟测试模式：启动数秒后自动退出，供脚本验证存档桥
    if (process.env.ZEN_SMOKE) setTimeout(() => app.quit(), 6000)
  })
  app.on('second-instance', () => {
    if (win) {
      if (win.isMinimized()) win.restore()
      win.focus()
    }
  })
  app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit()
  })
}