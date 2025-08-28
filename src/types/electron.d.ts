declare global {
  interface Window {
    electronAPI: {
      // File system operations
      readFile: (filePath: string) => Promise<{ success: boolean; content?: string; error?: string }>
      writeFile: (filePath: string, content: string) => Promise<{ success: boolean; error?: string }>
      readDirectory: (dirPath: string) => Promise<{ success: boolean; files?: FileItem[]; error?: string }>
      createDirectory: (dirPath: string) => Promise<{ success: boolean; error?: string }>
      deleteItem: (itemPath: string) => Promise<{ success: boolean; error?: string }>
      renameItem: (oldPath: string, newPath: string) => Promise<{ success: boolean; error?: string }>

      // Git operations
      gitInit: (repoPath: string) => Promise<{ success: boolean; output?: string; error?: string }>
      gitAdd: (repoPath: string, files?: string[]) => Promise<{ success: boolean; output?: string; error?: string }>
      gitCommit: (repoPath: string, message: string) => Promise<{ success: boolean; output?: string; error?: string }>
      gitPush: (repoPath: string, remote?: string, branch?: string) => Promise<{ success: boolean; output?: string; error?: string }>
      gitStatus: (repoPath: string) => Promise<{ success: boolean; output?: string; error?: string }>
      gitRemoteAdd: (repoPath: string, name: string, url: string) => Promise<{ success: boolean; output?: string; error?: string }>

      // Dialog operations
      openDirectory: () => Promise<{ canceled: boolean; filePaths: string[] }>
      saveFile: (options: any) => Promise<{ canceled: boolean; filePath?: string }>

      // App info
      getAppVersion: () => Promise<string>
      getAppName: () => Promise<string>

      // Platform info
      platform: string
      isDev: boolean
    }
  }
}

export interface FileItem {
  name: string
  isDirectory: boolean
  path: string
  stats: {
    size: number
    mtime: Date
    ctime: Date
  }
}

export type SyncStatus = 'synced' | 'syncing' | 'error' | 'offline' | 'modified'

export interface GitStatus {
  isRepository: boolean
  hasChanges: boolean
  stagedFiles: string[]
  unstagedFiles: string[]
  untrackedFiles: string[]
}

export interface WorkspaceConfig {
  path: string
  gitEnabled: boolean
  gitRemote?: string
  autoSave: boolean
  theme: 'light' | 'dark' | 'system'
} 