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

// Mock data
const mockFiles: FileNode[] = [
  {
    id: '1',
    name: 'Projetos',
    type: 'folder',
    path: '/Projetos',
    children: [
      {
        id: '2',
        name: 'Noto App.md',
        type: 'file',
        path: '/Projetos/Noto App.md',
        status: 'modified',
        modified: new Date('2024-01-15T10:30:00')
      },
      {
        id: '3',
        name: 'Ideas.md',
        type: 'file',
        path: '/Projetos/Ideas.md',
        status: 'synced',
        modified: new Date('2024-01-14T15:45:00')
      }
    ]
  },
  {
    id: '4',
    name: 'Pessoal',
    type: 'folder',
    path: '/Pessoal',
    children: [
      {
        id: '5',
        name: 'Diário.md',
        type: 'file',
        path: '/Pessoal/Diário.md',
        status: 'syncing',
        modified: new Date('2024-01-15T09:20:00')
      },
      {
        id: '6',
        name: 'Receitas',
        type: 'folder',
        path: '/Pessoal/Receitas',
        children: [
          {
            id: '7',
            name: 'Brigadeiro.md',
            type: 'file',
            path: '/Pessoal/Receitas/Brigadeiro.md',
            status: 'synced',
            modified: new Date('2024-01-10T14:30:00')
          }
        ]
      }
    ]
  },
  {
    id: '8',
    name: 'Trabalho.md',
    type: 'file',
    path: '/Trabalho.md',
    status: 'error',
    modified: new Date('2024-01-12T08:15:00')
  }
]

const mockContent = `# Noto - Aplicativo de Notas

## Sobre o Projeto

O **Noto** é um aplicativo moderno de anotações em Markdown com as seguintes funcionalidades:

- ✅ Editor Markdown com preview em tempo real
- ✅ Integração com Git para sincronização
- ✅ Organização hierárquica de arquivos
- ✅ Busca rápida por conteúdo
- ✅ Temas claro e escuro
- ✅ Atalhos de teclado intuitivos

## Atalhos Disponíveis

- **Ctrl+N** - Nova nota
- **Ctrl+S** - Salvar
- **Ctrl+Shift+S** - Sincronizar
- **Ctrl+K** - Busca rápida
- **Ctrl+Shift+B** - Negrito
- **Ctrl+Shift+I** - Itálico

## Funcionalidades

### Salvamento Automático
As notas são salvas automaticamente após 2 segundos de inatividade.

### Status de Sincronização
- 🟢 **Sincronizado** - Arquivo está em sinc com o repositório
- 🟡 **Modificado** - Arquivo foi alterado localmente
- 🔄 **Sincronizando** - Upload em andamento
- 🔴 **Erro** - Falha na sincronização
- ⚫ **Offline** - Sem conexão com o repositório

### Exemplo de Código

\`\`\`javascript
function saveNote(content) {
  localStorage.setItem('currentNote', content);
  syncWithGit(content);
}
\`\`\`

---

*Desenvolvido com React, TypeScript e muito ❤️*`

export function NotoApp() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [activeFile, setActiveFile] = useState<FileNode | null>(mockFiles[0].children?.[0] || null)
  const [gitConfigOpen, setGitConfigOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [editorContent, setEditorContent] = useState(mockContent)
  const [appStatus, setAppStatus] = useState<SyncStatus>('synced')
  const [isOffline, setIsOffline] = useState(false)

  // Simulate offline detection
  useEffect(() => {
    const handleOnline = () => {
      setIsOffline(false)
      setAppStatus('synced')
    }
    const handleOffline = () => {
      setIsOffline(true)
      setAppStatus('offline')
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

  const handleFileSelect = (file: FileNode) => {
    setActiveFile(file)
    // In a real app, load the file content here
    if (file.id === '2') {
      setEditorContent(mockContent)
    } else {
      setEditorContent(`# ${file.name}\n\nConteúdo da nota...`)
    }
  }

  const handleCreateFile = () => {
    const newFile: FileNode = {
      id: Date.now().toString(),
      name: 'Nova Nota.md',
      type: 'file',
      path: '/Nova Nota.md',
      status: 'modified',
      modified: new Date()
    }
    setActiveFile(newFile)
    setEditorContent('# Nova Nota\n\nComece a escrever...')
  }

  const handleCreateFolder = () => {
    // In a real app, this would create a new folder
    console.log('Creating new folder...')
  }

  const handleSave = () => {
    console.log('Saving file:', activeFile?.name)
    if (activeFile) {
      // Simulate save
      setAppStatus('syncing')
      setTimeout(() => {
        setAppStatus('synced')
      }, 1500)
    }
  }

  const handleSync = () => {
    if (isOffline) return
    
    console.log('Syncing with Git...')
    setAppStatus('syncing')
    
    // Simulate sync process
    setTimeout(() => {
      const success = Math.random() > 0.2 // 80% success rate
      setAppStatus(success ? 'synced' : 'error')
    }, 2000)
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
          files={mockFiles}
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
              content={editorContent}
              onChange={setEditorContent}
              onSave={handleSave}
              onSync={handleSync}
              status={activeFile.status || appStatus}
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
                <Button onClick={handleCreateFile}>
                  <Plus className="h-4 w-4 mr-2" />
                  Nova Nota
                </Button>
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
        files={mockFiles}
        onFileSelect={handleFileSelect}
      />
    </div>
  )
}