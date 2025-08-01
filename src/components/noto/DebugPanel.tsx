import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useFileSystem } from '@/hooks/useFileSystem'
import { useGit } from '@/hooks/useGit'
import { FileText, Folder, GitBranch, Save, Plus, RefreshCw } from 'lucide-react'

export function DebugPanel() {
  const [newFileName, setNewFileName] = useState('')
  const [newDirName, setNewDirName] = useState('')
  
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

  const handleCreateFile = async () => {
    if (!newFileName.trim()) return
    
    const filePath = await createFile(newFileName, '# Nova Nota\n\nConteúdo de teste.')
    if (filePath) {
      setNewFileName('')
      console.log('✅ Arquivo criado:', filePath)
    }
  }

  const handleCreateDirectory = async () => {
    if (!newDirName.trim()) return
    
    const dirPath = await createDirectory(newDirName)
    if (dirPath) {
      setNewDirName('')
      console.log('✅ Pasta criada:', dirPath)
    }
  }

  return (
    <div className="p-4 space-y-4 bg-muted/50 border-l">
      <h3 className="text-lg font-semibold">🐛 Debug Panel</h3>
      
      {/* Status */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Status</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-xs">
          <div>Arquivos: {files.length}</div>
          <div>Arquivo atual: {currentFile || 'Nenhum'}</div>
          <div>Git inicializado: {isInitialized ? 'Sim' : 'Não'}</div>
          <div>Mudanças Git: {gitStatus.hasChanges ? 'Sim' : 'Não'}</div>
          {error && <div className="text-red-600">Erro: {error}</div>}
          {gitError && <div className="text-red-600">Git Erro: {gitError}</div>}
        </CardContent>
      </Card>

      {/* Testes */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Testes</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="flex gap-2">
            <Input
              placeholder="Nome do arquivo"
              value={newFileName}
              onChange={(e) => setNewFileName(e.target.value)}
              className="text-xs"
            />
            <Button onClick={handleCreateFile} size="sm" disabled={loading}>
              <Plus className="h-3 w-3 mr-1" />
              Arquivo
            </Button>
          </div>
          
          <div className="flex gap-2">
            <Input
              placeholder="Nome da pasta"
              value={newDirName}
              onChange={(e) => setNewDirName(e.target.value)}
              className="text-xs"
            />
            <Button onClick={handleCreateDirectory} size="sm" disabled={loading}>
              <Folder className="h-3 w-3 mr-1" />
              Pasta
            </Button>
          </div>

          <div className="flex gap-2">
            <Button onClick={loadFiles} size="sm" variant="outline">
              <RefreshCw className="h-3 w-3 mr-1" />
              Recarregar
            </Button>
            <Button onClick={selectWorkspace} size="sm" variant="outline">
              Workspace
            </Button>
          </div>

          <div className="flex gap-2">
            <Button onClick={initializeRepository} size="sm" variant="outline" disabled={isInitialized}>
              <GitBranch className="h-3 w-3 mr-1" />
              Init Git
            </Button>
            <Button onClick={autoCommit} size="sm" variant="outline" disabled={!isInitialized}>
              <Save className="h-3 w-3 mr-1" />
              Commit
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Arquivos */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Arquivos ({files.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-1 max-h-40 overflow-y-auto">
            {files.map((file) => (
              <div
                key={file.path}
                className="flex items-center gap-2 p-1 text-xs hover:bg-muted cursor-pointer"
                onClick={() => loadFileContent(file.path)}
              >
                {file.isDirectory ? (
                  <Folder className="h-3 w-3 text-blue-500" />
                ) : (
                  <FileText className="h-3 w-3 text-green-500" />
                )}
                <span className="truncate">{file.name}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
} 