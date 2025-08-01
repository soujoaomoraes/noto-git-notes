const { app, BrowserWindow, ipcMain, dialog, shell } = require('electron')
const path = require('path')
const fs = require('fs')
const { exec } = require('child_process')

// Keep a global reference of the window object
let mainWindow

function createWindow() {
  // Create the browser window
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    minWidth: 800,
    minHeight: 600,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      enableRemoteModule: false,
      preload: path.join(__dirname, 'preload.js')
    },
    icon: path.join(__dirname, '../public/icon.png'),
    titleBarStyle: 'default',
    show: false // Don't show until ready
  })

  // Load the app
  const indexPath = path.join(__dirname, '../dist/index.html')
  console.log('Loading file:', indexPath)
  console.log('File exists:', fs.existsSync(indexPath))
  
  mainWindow.loadFile(indexPath)
  
  // Open DevTools in development
  if (process.env.NODE_ENV === 'development') {
    mainWindow.webContents.openDevTools()
  }
  
  // Log any errors
  mainWindow.webContents.on('did-fail-load', (event, errorCode, errorDescription) => {
    console.error('Failed to load:', errorCode, errorDescription)
    console.error('Attempted path:', indexPath)
  })
  
  // Log successful load
  mainWindow.webContents.on('did-finish-load', () => {
    console.log('✅ App loaded successfully')
  })
  
  // Log console messages from renderer
  mainWindow.webContents.on('console-message', (event, level, message, line, sourceId) => {
    console.log(`[Renderer ${level}]: ${message} (${sourceId}:${line})`)
  })
  
  // Log any errors from renderer
  mainWindow.webContents.on('render-process-gone', (event, details) => {
    console.error('Renderer process gone:', details.reason)
  })

  // Show window when ready
  mainWindow.once('ready-to-show', () => {
    mainWindow.show()
  })

  // Handle window closed
  mainWindow.on('closed', () => {
    mainWindow = null
  })

  // Handle external links
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url)
    return { action: 'deny' }
  })
}

// This method will be called when Electron has finished initialization
app.whenReady().then(createWindow)

// Quit when all windows are closed
app.on('window-all-closed', () => {
  // On macOS it is common for applications and their menu bar
  // to stay active until the user quits explicitly with Cmd + Q
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

app.on('activate', () => {
  // On macOS it's common to re-create a window in the app when the
  // dock icon is clicked and there are no other windows open
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow()
  }
})

// IPC Handlers for file system operations
ipcMain.handle('file-system:read-file', async (event, filePath) => {
  try {
    const content = fs.readFileSync(filePath, 'utf8')
    return { success: true, content }
  } catch (error) {
    return { success: false, error: error.message }
  }
})

ipcMain.handle('file-system:write-file', async (event, filePath, content) => {
  try {
    // Ensure directory exists
    const dir = path.dirname(filePath)
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true })
    }
    
    fs.writeFileSync(filePath, content, 'utf8')
    return { success: true }
  } catch (error) {
    return { success: false, error: error.message }
  }
})

ipcMain.handle('file-system:read-directory', async (event, dirPath) => {
  try {
    const items = fs.readdirSync(dirPath, { withFileTypes: true })
    const files = items
      .filter(item => !item.name.startsWith('.')) // Skip hidden files
      .map(item => ({
        name: item.name,
        isDirectory: item.isDirectory(),
        path: path.join(dirPath, item.name),
        stats: fs.statSync(path.join(dirPath, item.name))
      }))
      .sort((a, b) => {
        // Directories first, then files
        if (a.isDirectory && !b.isDirectory) return -1
        if (!a.isDirectory && b.isDirectory) return 1
        return a.name.localeCompare(b.name)
      })
    
    return { success: true, files }
  } catch (error) {
    return { success: false, error: error.message }
  }
})

ipcMain.handle('file-system:create-directory', async (event, dirPath) => {
  try {
    console.log('Electron: Tentando criar diretório:', dirPath)
    fs.mkdirSync(dirPath, { recursive: true })
    console.log('Electron: Diretório criado com sucesso:', dirPath)
    return { success: true }
  } catch (error) {
    console.error('Electron: Erro ao criar diretório:', error.message)
    return { success: false, error: error.message }
  }
})

ipcMain.handle('file-system:delete-item', async (event, itemPath) => {
  try {
    const stats = fs.statSync(itemPath)
    if (stats.isDirectory()) {
      fs.rmdirSync(itemPath, { recursive: true })
    } else {
      fs.unlinkSync(itemPath)
    }
    return { success: true }
  } catch (error) {
    return { success: false, error: error.message }
  }
})

ipcMain.handle('file-system:rename-item', async (event, oldPath, newPath) => {
  try {
    fs.renameSync(oldPath, newPath)
    return { success: true }
  } catch (error) {
    return { success: false, error: error.message }
  }
})

// Git operations
ipcMain.handle('git:init', async (event, repoPath) => {
  return new Promise((resolve) => {
    exec('git init', { cwd: repoPath }, (error, stdout, stderr) => {
      if (error) {
        resolve({ success: false, error: error.message })
      } else {
        resolve({ success: true, output: stdout })
      }
    })
  })
})

ipcMain.handle('git:add', async (event, repoPath, files = []) => {
  return new Promise((resolve) => {
    const args = files.length > 0 ? files : ['.']
    exec(`git add ${args.join(' ')}`, { cwd: repoPath }, (error, stdout, stderr) => {
      if (error) {
        resolve({ success: false, error: error.message })
      } else {
        resolve({ success: true, output: stdout })
      }
    })
  })
})

ipcMain.handle('git:commit', async (event, repoPath, message) => {
  return new Promise((resolve) => {
    exec(`git commit -m "${message}"`, { cwd: repoPath }, (error, stdout, stderr) => {
      if (error) {
        resolve({ success: false, error: error.message })
      } else {
        resolve({ success: true, output: stdout })
      }
    })
  })
})

ipcMain.handle('git:push', async (event, repoPath, remote = 'origin', branch = 'main') => {
  return new Promise((resolve) => {
    exec(`git push ${remote} ${branch}`, { cwd: repoPath }, (error, stdout, stderr) => {
      if (error) {
        resolve({ success: false, error: error.message })
      } else {
        resolve({ success: true, output: stdout })
      }
    })
  })
})

ipcMain.handle('git:status', async (event, repoPath) => {
  return new Promise((resolve) => {
    exec('git status --porcelain', { cwd: repoPath }, (error, stdout, stderr) => {
      if (error) {
        resolve({ success: false, error: error.message })
      } else {
        resolve({ success: true, output: stdout })
      }
    })
  })
})

ipcMain.handle('git:remote-add', async (event, repoPath, name, url) => {
  return new Promise((resolve) => {
    exec(`git remote add ${name} ${url}`, { cwd: repoPath }, (error, stdout, stderr) => {
      if (error) {
        resolve({ success: false, error: error.message })
      } else {
        resolve({ success: true, output: stdout })
      }
    })
  })
})

// Dialog handlers
ipcMain.handle('dialog:open-directory', async (event) => {
  const result = await dialog.showOpenDialog(mainWindow, {
    properties: ['openDirectory']
  })
  return result
})

ipcMain.handle('dialog:save-file', async (event, options) => {
  const result = await dialog.showSaveDialog(mainWindow, options)
  return result
})

// App info
ipcMain.handle('app:get-version', () => {
  return app.getVersion()
})

ipcMain.handle('app:get-name', () => {
  return app.getName()
}) 