import { useState, useEffect, useCallback } from 'react'
import { fileSystemService } from '@/services/FileSystemService'
import { FileItem } from '@/types/electron'

export function useFileSystem() {
  const [files, setFiles] = useState<FileItem[]>([])
  const [currentFile, setCurrentFile] = useState<string | null>(null)
  const [currentContent, setCurrentContent] = useState<string>('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Carregar arquivos do workspace
  const loadFiles = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      
      const workspacePath = await fileSystemService.getWorkspacePath()
      const fileList = await fileSystemService.listFiles(workspacePath)
      
      setFiles(fileList)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao carregar arquivos')
      console.error('Error loading files:', err)
    } finally {
      setLoading(false)
    }
  }, [])

  // Carregar conteúdo de um arquivo
  const loadFileContent = useCallback(async (filePath: string) => {
    try {
      setLoading(true)
      setError(null)
      
      const content = await fileSystemService.readFile(filePath)
      setCurrentFile(filePath)
      setCurrentContent(content)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao carregar arquivo')
      console.error('Error loading file content:', err)
    } finally {
      setLoading(false)
    }
  }, [])

  // Salvar arquivo atual
  const saveFile = useCallback(async (content: string) => {
    if (!currentFile) return false
    
    try {
      setLoading(true)
      setError(null)
      
      const success = await fileSystemService.writeFile(currentFile, content)
      if (success) {
        setCurrentContent(content)
      }
      return success
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao salvar arquivo')
      console.error('Error saving file:', err)
      return false
    } finally {
      setLoading(false)
    }
  }, [currentFile])

  // Criar novo arquivo
  const createFile = useCallback(async (fileName: string, content: string = '') => {
    try {
      setLoading(true)
      setError(null)
      
      const filePath = await fileSystemService.createFile(fileName, content)
      if (filePath) {
        // Recarregar lista de arquivos
        await loadFiles()
        // Abrir o novo arquivo
        await loadFileContent(filePath)
        return filePath
      }
      return null
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao criar arquivo')
      console.error('Error creating file:', err)
      return null
    } finally {
      setLoading(false)
    }
  }, [loadFiles, loadFileContent])

  // Criar nova pasta
  const createDirectory = useCallback(async (dirName: string) => {
    try {
      setLoading(true)
      setError(null)
      
      const dirPath = await fileSystemService.createDirectory(dirName)
      if (dirPath) {
        // Recarregar lista de arquivos
        await loadFiles()
        return dirPath
      }
      return null
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao criar pasta')
      console.error('Error creating directory:', err)
      return null
    } finally {
      setLoading(false)
    }
  }, [loadFiles])

  // Selecionar workspace
  const selectWorkspace = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      
      const workspacePath = await fileSystemService.selectWorkspace()
      if (workspacePath) {
        // Recarregar arquivos do novo workspace
        await loadFiles()
        return workspacePath
      }
      return null
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao selecionar workspace')
      console.error('Error selecting workspace:', err)
      return null
    } finally {
      setLoading(false)
    }
  }, [loadFiles])

  // Carregar arquivos na inicialização
  useEffect(() => {
    loadFiles()
  }, [loadFiles])

  return {
    files,
    currentFile,
    currentContent,
    loading,
    error,
    loadFiles,
    loadFileContent,
    saveFile,
    createFile,
    createDirectory,
    selectWorkspace,
    clearError: () => setError(null)
  }
} 