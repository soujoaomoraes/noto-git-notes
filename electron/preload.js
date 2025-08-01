const { contextBridge, ipcRenderer } = require('electron')

// Expose protected methods that allow the renderer process to use
// the ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld('electronAPI', {
  // File system operations
  readFile: (filePath) => ipcRenderer.invoke('file-system:read-file', filePath),
  writeFile: (filePath, content) => ipcRenderer.invoke('file-system:write-file', filePath, content),
  readDirectory: (dirPath) => ipcRenderer.invoke('file-system:read-directory', dirPath),
  createDirectory: (dirPath) => ipcRenderer.invoke('file-system:create-directory', dirPath),
  deleteItem: (itemPath) => ipcRenderer.invoke('file-system:delete-item', itemPath),
  renameItem: (oldPath, newPath) => ipcRenderer.invoke('file-system:rename-item', oldPath, newPath),

  // Git operations
  gitInit: (repoPath) => ipcRenderer.invoke('git:init', repoPath),
  gitAdd: (repoPath, files) => ipcRenderer.invoke('git:add', repoPath, files),
  gitCommit: (repoPath, message) => ipcRenderer.invoke('git:commit', repoPath, message),
  gitPush: (repoPath, remote, branch) => ipcRenderer.invoke('git:push', repoPath, remote, branch),
  gitStatus: (repoPath) => ipcRenderer.invoke('git:status', repoPath),
  gitRemoteAdd: (repoPath, name, url) => ipcRenderer.invoke('git:remote-add', repoPath, name, url),

  // Dialog operations
  openDirectory: () => ipcRenderer.invoke('dialog:open-directory'),
  saveFile: (options) => ipcRenderer.invoke('dialog:save-file', options),

  // App info
  getAppVersion: () => ipcRenderer.invoke('app:get-version'),
  getAppName: () => ipcRenderer.invoke('app:get-name'),

  // Platform info
  platform: process.platform,
  isDev: process.env.NODE_ENV === 'development'
}) 