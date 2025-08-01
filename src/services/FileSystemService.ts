import { FileItem } from '@/types/electron'

export class FileSystemService {
  private workspacePath: string = ''
  private currentFile: string | null = null

  constructor() {
    // Inicializar com workspace padrão ou último usado
    this.initializeWorkspace()
  }

  private async initializeWorkspace() {
    // Por enquanto, usar um workspace padrão
    // TODO: Implementar seleção de workspace
    this.workspacePath = this.getDefaultWorkspacePath()
    console.log('FileSystemService: Workspace inicializado:', this.workspacePath)
    
    // Verificar se o workspace existe, se não, criar
    try {
      const result = await window.electronAPI.readDirectory(this.workspacePath)
      if (!result.success) {
        console.log('FileSystemService: Workspace não existe, criando...')
        const createResult = await window.electronAPI.createDirectory(this.workspacePath)
        if (createResult.success) {
          console.log('FileSystemService: Workspace criado com sucesso')
        } else {
          console.error('FileSystemService: Falha ao criar workspace')
        }
      } else {
        console.log('FileSystemService: Workspace já existe')
      }
    } catch (error) {
      console.error('FileSystemService: Erro ao verificar workspace:', error)
    }
  }

  private getDefaultWorkspacePath(): string {
    const platform = window.electronAPI?.platform || 'linux'
    const homeDir = process.env.HOME || process.env.USERPROFILE || '/home/joaomoraes'
    
    switch (platform) {
      case 'darwin': // macOS
        return `${homeDir}/Documents/Noto`
      case 'win32': // Windows
        return `${homeDir}/Documents/Noto`
      default: // Linux
        return `${homeDir}/Documents/Noto`
    }
  }

  async getWorkspacePath(): Promise<string> {
    return this.workspacePath
  }

  async setWorkspacePath(path: string): Promise<boolean> {
    try {
      // Verificar se o diretório existe ou pode ser criado
      const result = await window.electronAPI.readDirectory(path)
      if (!result.success) {
        // Tentar criar o diretório
        const createResult = await window.electronAPI.createDirectory(path)
        if (!createResult.success) {
          return false
        }
      }
      
      this.workspacePath = path
      return true
    } catch (error) {
      console.error('Error setting workspace path:', error)
      return false
    }
  }

  async listFiles(dirPath?: string): Promise<FileItem[]> {
    try {
      const path = dirPath || this.workspacePath
      const result = await window.electronAPI.readDirectory(path)
      
      if (!result.success) {
        throw new Error(result.error || 'Failed to read directory')
      }

      return result.files || []
    } catch (error) {
      console.error('Error listing files:', error)
      return []
    }
  }

  async readFile(filePath: string): Promise<string> {
    try {
      const result = await window.electronAPI.readFile(filePath)
      
      if (!result.success) {
        throw new Error(result.error || 'Failed to read file')
      }

      return result.content || ''
    } catch (error) {
      console.error('Error reading file:', error)
      throw error
    }
  }

  async writeFile(filePath: string, content: string): Promise<boolean> {
    try {
      const result = await window.electronAPI.writeFile(filePath, content)
      
      if (!result.success) {
        throw new Error(result.error || 'Failed to write file')
      }

      return true
    } catch (error) {
      console.error('Error writing file:', error)
      return false
    }
  }

  async createFile(fileName: string, content: string = ''): Promise<string | null> {
    try {
      // Validar nome do arquivo
      if (!this.isValidFileName(fileName)) {
        throw new Error('Invalid file name')
      }

      // Garantir extensão .md
      const fileNameWithExt = fileName.endsWith('.md') ? fileName : `${fileName}.md`
      const filePath = `${this.workspacePath}/${fileNameWithExt}`

      const result = await window.electronAPI.writeFile(filePath, content)
      
      if (!result.success) {
        throw new Error(result.error || 'Failed to create file')
      }

      return filePath
    } catch (error) {
      console.error('Error creating file:', error)
      return null
    }
  }

  async createDirectory(dirName: string): Promise<string | null> {
    try {
      console.log('FileSystemService: Tentando criar diretório:', dirName)
      console.log('FileSystemService: Workspace path:', this.workspacePath)
      
      // Validar nome do diretório
      if (!this.isValidFileName(dirName)) {
        throw new Error('Invalid directory name')
      }

      const dirPath = `${this.workspacePath}/${dirName}`
      console.log('FileSystemService: Caminho completo:', dirPath)
      
      const result = await window.electronAPI.createDirectory(dirPath)
      console.log('FileSystemService: Resultado da criação:', result)
      
      if (!result.success) {
        throw new Error(result.error || 'Failed to create directory')
      }

      console.log('FileSystemService: Diretório criado com sucesso:', dirPath)
      return dirPath
    } catch (error) {
      console.error('FileSystemService: Erro ao criar diretório:', error)
      return null
    }
  }

  async deleteItem(itemPath: string): Promise<boolean> {
    try {
      const result = await window.electronAPI.deleteItem(itemPath)
      
      if (!result.success) {
        throw new Error(result.error || 'Failed to delete item')
      }

      return true
    } catch (error) {
      console.error('Error deleting item:', error)
      return false
    }
  }

  async renameItem(oldPath: string, newName: string): Promise<boolean> {
    try {
      // Validar novo nome
      if (!this.isValidFileName(newName)) {
        throw new Error('Invalid file name')
      }

      const newPath = `${this.workspacePath}/${newName}`
      const result = await window.electronAPI.renameItem(oldPath, newPath)
      
      if (!result.success) {
        throw new Error(result.error || 'Failed to rename item')
      }

      return true
    } catch (error) {
      console.error('Error renaming item:', error)
      return false
    }
  }

  private isValidFileName(fileName: string): boolean {
    // Regras de validação baseadas nas business rules
    const invalidChars = /[<>:"|?*\\/]/
    const maxLength = 255
    
    return (
      fileName.length > 0 &&
      fileName.length <= maxLength &&
      !invalidChars.test(fileName) &&
      !fileName.startsWith('.') &&
      !fileName.endsWith('.') &&
      fileName.trim() === fileName
    )
  }

  getCurrentFile(): string | null {
    return this.currentFile
  }

  setCurrentFile(filePath: string | null): void {
    this.currentFile = filePath
  }

  async selectWorkspace(): Promise<string | null> {
    try {
      const result = await window.electronAPI.openDirectory()
      
      if (result.canceled || result.filePaths.length === 0) {
        return null
      }

      const selectedPath = result.filePaths[0]
      const success = await this.setWorkspacePath(selectedPath)
      
      return success ? selectedPath : null
    } catch (error) {
      console.error('Error selecting workspace:', error)
      return null
    }
  }
}

// Instância singleton
export const fileSystemService = new FileSystemService() 