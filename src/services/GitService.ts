import { GitStatus } from '@/types/electron'

export class GitService {
  private workspacePath: string = ''
  private isInitialized: boolean = false

  constructor() {
    // Construtor síncrono.
    this.workspacePath = this.getDefaultWorkspacePath()
  }

  async initialize() {
    // Inicialização assíncrona explícita.
    console.log('GitService: Inicializando...')
    await this.checkGitStatus()
  }

  private getDefaultWorkspacePath(): string {
    const platform = window.electronAPI?.platform || 'linux'
    const homeDir = process.env.HOME || process.env.USERPROFILE || ''
    
    switch (platform) {
      case 'darwin': // macOS
        return `${homeDir}/Documents/Noto`
      case 'win32': // Windows
        return `${homeDir}/Documents/Noto`
      default: // Linux
        return `${homeDir}/Documents/Noto`
    }
  }

  async setWorkspacePath(path: string): Promise<void> {
    this.workspacePath = path
    await this.checkGitStatus()
  }

  async initializeRepository(): Promise<boolean> {
    try {
      const result = await window.electronAPI.gitInit(this.workspacePath)
      
      if (!result.success) {
        console.error('Failed to initialize Git repository:', result.error)
        return false
      }

      this.isInitialized = true
      return true
    } catch (error) {
      console.error('Error initializing Git repository:', error)
      return false
    }
  }

  async checkGitStatus(): Promise<GitStatus> {
    try {
      const result = await window.electronAPI.gitStatus(this.workspacePath)
      
      if (!result.success) {
        // Se não é um repositório Git, retornar status vazio
        return {
          isRepository: false,
          hasChanges: false,
          stagedFiles: [],
          unstagedFiles: [],
          untrackedFiles: []
        }
      }

      // Parse do output do git status --porcelain
      const lines = result.output?.split('\n').filter(line => line.trim()) || []
      const stagedFiles: string[] = []
      const unstagedFiles: string[] = []
      const untrackedFiles: string[] = []

      lines.forEach(line => {
        const status = line.substring(0, 2)
        const filePath = line.substring(3)

        if (status === '??') {
          untrackedFiles.push(filePath)
        } else if (status.startsWith('M') || status.startsWith('A') || status.startsWith('D')) {
          if (status.charAt(1) === ' ') {
            unstagedFiles.push(filePath)
          } else {
            stagedFiles.push(filePath)
          }
        }
      })

      return {
        isRepository: true,
        hasChanges: stagedFiles.length > 0 || unstagedFiles.length > 0 || untrackedFiles.length > 0,
        stagedFiles,
        unstagedFiles,
        untrackedFiles
      }
    } catch (error) {
      console.error('Error checking Git status:', error)
      return {
        isRepository: false,
        hasChanges: false,
        stagedFiles: [],
        unstagedFiles: [],
        untrackedFiles: []
      }
    }
  }

  async addFiles(files?: string[]): Promise<boolean> {
    try {
      const result = await window.electronAPI.gitAdd(this.workspacePath, files)
      
      if (!result.success) {
        console.error('Failed to add files to Git:', result.error)
        return false
      }

      return true
    } catch (error) {
      console.error('Error adding files to Git:', error)
      return false
    }
  }

  async commit(message: string): Promise<boolean> {
    try {
      // Primeiro adicionar todos os arquivos
      const addResult = await this.addFiles()
      if (!addResult) {
        return false
      }

      const result = await window.electronAPI.gitCommit(this.workspacePath, message)
      
      if (!result.success) {
        console.error('Failed to commit changes:', result.error)
        return false
      }

      return true
    } catch (error) {
      console.error('Error committing changes:', error)
      return false
    }
  }

  async autoCommit(): Promise<boolean> {
    const timestamp = new Date().toISOString().replace('T', ' ').substring(0, 19)
    const message = `Auto-save: ${timestamp}`
    return this.commit(message)
  }

  async push(remote: string = 'origin', branch: string = 'main'): Promise<boolean> {
    try {
      const result = await window.electronAPI.gitPush(this.workspacePath, remote, branch)
      
      if (!result.success) {
        console.error('Failed to push changes:', result.error)
        return false
      }

      return true
    } catch (error) {
      console.error('Error pushing changes:', error)
      return false
    }
  }

  async addRemote(name: string, url: string): Promise<boolean> {
    try {
      const result = await window.electronAPI.gitRemoteAdd(this.workspacePath, name, url)
      
      if (!result.success) {
        console.error('Failed to add remote:', result.error)
        return false
      }

      return true
    } catch (error) {
      console.error('Error adding remote:', error)
      return false
    }
  }

  async sync(): Promise<boolean> {
    try {
      // Verificar se há mudanças para commitar
      const status = await this.checkGitStatus()
      
      if (status.hasChanges) {
        // Fazer commit automático
        const commitSuccess = await this.autoCommit()
        if (!commitSuccess) {
          return false
        }
      }

      // Fazer push
      const pushSuccess = await this.push()
      return pushSuccess
    } catch (error) {
      console.error('Error syncing with remote:', error)
      return false
    }
  }

  async isRepository(): Promise<boolean> {
    const status = await this.checkGitStatus()
    return status.isRepository
  }

  async hasChanges(): Promise<boolean> {
    const status = await this.checkGitStatus()
    return status.hasChanges
  }

  getWorkspacePath(): string {
    return this.workspacePath
  }

  isGitInitialized(): boolean {
    return this.isInitialized
  }
}

// Instância singleton
export const gitService = new GitService() 