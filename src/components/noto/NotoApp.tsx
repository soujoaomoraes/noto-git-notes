import React, { useState, useEffect } from 'react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { 
  ChevronLeft, 
  ChevronRight, 
  Search as SearchIcon,
  Plus,
  Settings,
  FileText,
  Folder
} from 'lucide-react'
import { Sidebar, type FileNode } from './Sidebar'
import { Editor } from './Editor'
import { GitConfigModal } from './GitConfigModal'
import { SearchModal } from './SearchModal'
import { StatusIndicator, type SyncStatus } from './StatusIndicator'
import { useTheme } from './ThemeProvider'
import { useFileSystem } from '@/hooks/useFileSystem'
import { useGit } from '@/hooks/useGit'
import { FileItem } from '@/types/electron'
import { useToast } from '@/hooks/useToast'

// Função para converter FileItem para FileNode
const convertFileItemToFileNode = (fileItem: FileItem): FileNode => {
  return {
    id: fileItem.path,
    name: fileItem.name,
    type: fileItem.isDirectory ? 'folder' : 'file',
    path: fileItem.path,
    status: 'synced' as SyncStatus, // TODO: Implementar status real
    modified: fileItem.stats.mtime,
    children: [] // TODO: Implementar estrutura hierárquica
  }
}

export function NotoApp() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [gitConfigOpen, setGitConfigOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [isOffline, setIsOffline] = useState(false)

  // Hooks para serviços
  const {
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
    selectWorkspace
  } = useFileSystem()

  const {
    gitStatus,
    loading: gitLoading,
    error: gitError,
    isInitialized,
    checkGitStatus,
    initializeRepository,
    autoCommit,
    sync
  } = useGit()

  // Converter arquivos reais para FileNode
  const fileNodes: FileNode[] = files.map(convertFileItemToFileNode)
  const activeFile = currentFile ? fileNodes.find(f => f.path === currentFile) : null

  // Simulate offline detection
  useEffect(() => {
    const handleOnline = () => {
      setIsOffline(false)
    }
    const handleOffline = () => {
      setIsOffline(true)
    }

    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)

    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [])

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey) {
        switch (e.key) {
          case 'k':
            e.preventDefault()
            setSearchOpen(true)
            break
          case 'n':
            e.preventDefault()
            handleCreateFile()
            break
          case 's':
            if (e.shiftKey) {
              e.preventDefault()
              handleSync()
            }
            break
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const handleFileSelect = async (file: FileNode) => {
    if (file.type === 'file') {
      await loadFileContent(file.path)
    }
  }

  const handleCreateFile = async () => {
    const fileName = `Nova Nota ${Date.now()}.md`
    const content = `# Nova Nota\n\nComece a escrever...`
    
    const filePath = await createFile(fileName, content)
    if (filePath) {
      console.log('Arquivo criado:', filePath)
    }
  }

  const handleCreateFolder = async () => {
    const folderName = `Nova Pasta ${Date.now()}`
    
    console.log('Tentando criar pasta:', folderName)
    const dirPath = await createDirectory(folderName)
    if (dirPath) {
      console.log('✅ Pasta criada com sucesso:', dirPath)
      // Recarregar arquivos para mostrar a nova pasta
      await loadFiles()
    } else {
      console.error('❌ Falha ao criar pasta:', folderName)
    }
  }

  const handleSave = async () => {
    if (currentFile && currentContent !== undefined) {
      const success = await saveFile(currentContent)
      if (success) {
        console.log('Arquivo salvo:', currentFile)
      }
    }
  }

  const handleSync = async () => {
    if (isOffline) return
    
    console.log('Sincronizando com Git...')
    
    // Primeiro fazer commit automático
    const commitSuccess = await autoCommit()
    if (commitSuccess) {
      // Depois sincronizar
      const syncSuccess = await sync()
      if (syncSuccess) {
        console.log('Sincronização realizada com sucesso')
      }
    }
  }

  const handleSelectWorkspace = async () => {
    const workspacePath = await selectWorkspace()
    if (workspacePath) {
      console.log('Workspace selecionado:', workspacePath)
    }
  }

  const handleInitializeGit = async () => {
    const success = await initializeRepository()
    if (success) {
      console.log('Repositório Git inicializado')
    }
  }

  // Determinar status da aplicação
  const getAppStatus = (): SyncStatus => {
    if (isOffline) return 'offline'
    if (gitLoading) return 'syncing'
    if (gitError) return 'error'
    if (gitStatus.hasChanges) return 'modified'
    return 'synced'
  }

  return (
    <div className="h-screen flex flex-col bg-background">
      {/* Top Bar */}
      <div className="h-14 bg-surface border-b border-border flex items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          >
            {sidebarCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </Button>
          
          <h1 className="text-lg font-semibold text-foreground">Noto</h1>
          
          {isOffline && (
            <StatusIndicator status="offline" showText className="ml-2" />
          )}
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setSearchOpen(true)}
            className="gap-2"
          >
            <SearchIcon className="h-4 w-4" />
            Buscar
            <kbd className="hidden md:inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground">
              ⌘K
            </kbd>
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={handleCreateFile}
            disabled={loading}
          >
            <Plus className="h-4 w-4 mr-2" />
            Nova Nota
          </Button>

          <Button
            variant="ghost"
            size="icon"
            onClick={() => setGitConfigOpen(true)}
          >
            <Settings className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        <Sidebar
          files={fileNodes}
          activeFile={activeFile?.id}
          onFileSelect={handleFileSelect}
          onCreateFile={handleCreateFile}
          onCreateFolder={handleCreateFolder}
          onGitConfig={() => setGitConfigOpen(true)}
          collapsed={sidebarCollapsed}
        />

        {/* Editor */}
        <div className="flex-1 flex flex-col">
          {activeFile ? (
            <Editor
              fileName={activeFile.name}
              content={currentContent || ''}
              onChange={(content) => {
                // Auto-save será implementado no Editor
                console.log('Conteúdo alterado:', content)
              }}
              onSave={handleSave}
              onSync={handleSync}
              status={getAppStatus()}
            />
          ) : (
            <div className="flex-1 flex items-center justify-center bg-surface">
              <div className="text-center">
                <FileText className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium text-foreground mb-2">
                  Selecione uma nota para começar
                </h3>
                <p className="text-muted-foreground mb-6">
                  Escolha uma nota na barra lateral ou crie uma nova
                </p>
                <div className="space-y-2">
                  <Button onClick={handleCreateFile} disabled={loading}>
                    <Plus className="h-4 w-4 mr-2" />
                    Nova Nota
                  </Button>
                  <Button onClick={handleSelectWorkspace} variant="outline" disabled={loading}>
                    <Folder className="h-4 w-4 mr-2" />
                    Selecionar Workspace
                  </Button>
                  {!isInitialized && (
                    <Button onClick={handleInitializeGit} variant="outline" disabled={gitLoading}>
                      <Settings className="h-4 w-4 mr-2" />
                      Inicializar Git
                    </Button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Modals */}
      <GitConfigModal
        open={gitConfigOpen}
        onOpenChange={setGitConfigOpen}
      />

      <SearchModal
        open={searchOpen}
        onOpenChange={setSearchOpen}
        files={fileNodes}
        onFileSelect={handleFileSelect}
      />

      {/* Error Display */}
      {(error || gitError) && (
        <div className="fixed bottom-4 right-4 bg-red-100 border border-red-300 text-red-800 px-4 py-2 rounded shadow-lg">
          <div className="font-medium">Erro:</div>
          {error && <div>Sistema de Arquivos: {error}</div>}
          {gitError && <div>Git: {gitError}</div>}
        </div>
      )}
    </div>
  )
}