const { contextBridge } = require('electron')

// Safe bridge between the renderer (your React app) and Electron. Extend the
// exposed object with IPC handlers as your desktop features grow.
contextBridge.exposeInMainWorld('desktop', {
  isElectron: true,
  platform: process.platform,
  versions: {
    electron: process.versions.electron,
    chrome: process.versions.chrome,
    node: process.versions.node,
  },
})
