import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useFileSystem } from '@/hooks/useFileSystem'
import { useGit } from '@/hooks/useGit'
import { FileText, Folder, GitBranch, Save, Plus, RefreshCw } from 'lucide-react'

export function TestPanel() {
  const [newFileName, setNewFileName] = useState('')
  const [newDirName, setNewDirName] = useState('')
  const [testContent, setTestContent] = useState('# Teste\n\nEste é um arquivo de teste.')
  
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
    
    const filePath = await createFile(newFileName, testContent)
    if (filePath) {
      setNewFileName('')
      console.log('Arquivo criado:', filePath)
    }
  }

  const handleCreateDirectory = async () => {
    if (!newDirName.trim()) return
    
    const dirPath = await createDirectory(newDirName)
    if (dirPath) {
      setNewDirName('')
      console.log('Pasta criada:', dirPath)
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

  const handleAutoCommit = async () => {
    const success = await autoCommit()
    if (success) {
      console.log('Commit automático realizado')
    }
  }

  const handleSync = async () => {
    const success = await sync()
    if (success) {
      console.log('Sincronização realizada')
    }
  }

  return (
    <div className="p-6 space-y-6">
      <h2 className="text-2xl font-bold">🧪 Painel de Teste - Noto Desktop</h2>
      
      {/* Status */}
      <Card>
        <CardHeader>
          <CardTitle>📊 Status do Sistema</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="font-medium">Arquivos carregados:</span>
            <span className="text-sm bg-muted px-2 py-1 rounded">
              {files.length} arquivos
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-medium">Arquivo atual:</span>
            <span className="text-sm bg-muted px-2 py-1 rounded">
              {currentFile || 'Nenhum'}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-medium">Git inicializado:</span>
            <span className={`text-sm px-2 py-1 rounded ${isInitialized ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
              {isInitialized ? 'Sim' : 'Não'}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-medium">Mudanças Git:</span>
            <span className={`text-sm px-2 py-1 rounded ${gitStatus.hasChanges ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'}`}>
              {gitStatus.hasChanges ? 'Sim' : 'Não'}
            </span>
          </div>
        </CardContent>
      </Card>

      {/* Sistema de Arquivos */}
      <Card>
        <CardHeader>
          <CardTitle>📁 Sistema de Arquivos</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Input
              placeholder="Nome do arquivo"
              value={newFileName}
              onChange={(e) => setNewFileName(e.target.value)}
            />
            <Button onClick={handleCreateFile} disabled={loading}>
              <Plus className="h-4 w-4 mr-2" />
              Criar Arquivo
            </Button>
          </div>
          
          <div className="flex gap-2">
            <Input
              placeholder="Nome da pasta"
              value={newDirName}
              onChange={(e) => setNewDirName(e.target.value)}
            />
            <Button onClick={handleCreateDirectory} disabled={loading}>
              <Folder className="h-4 w-4 mr-2" />
              Criar Pasta
            </Button>
          </div>

          <Button onClick={handleSelectWorkspace} variant="outline">
            <RefreshCw className="h-4 w-4 mr-2" />
            Selecionar Workspace
          </Button>

          <Button onClick={loadFiles} disabled={loading}>
            <RefreshCw className="h-4 w-4 mr-2" />
            Recarregar Arquivos
          </Button>
        </CardContent>
      </Card>

      {/* Git */}
      <Card>
        <CardHeader>
          <CardTitle>🔗 Git</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button onClick={handleInitializeGit} disabled={gitLoading || isInitialized}>
            <GitBranch className="h-4 w-4 mr-2" />
            Inicializar Git
          </Button>

          <Button onClick={handleAutoCommit} disabled={gitLoading || !isInitialized}>
            <Save className="h-4 w-4 mr-2" />
            Auto Commit
          </Button>

          <Button onClick={handleSync} disabled={gitLoading || !isInitialized}>
            <RefreshCw className="h-4 w-4 mr-2" />
            Sincronizar
          </Button>

          <Button onClick={checkGitStatus} disabled={gitLoading}>
            <RefreshCw className="h-4 w-4 mr-2" />
            Verificar Status
          </Button>
        </CardContent>
      </Card>

      {/* Lista de Arquivos */}
      <Card>
        <CardHeader>
          <CardTitle>📋 Arquivos do Workspace</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="text-center py-4">Carregando...</div>
          ) : files.length === 0 ? (
            <div className="text-center py-4 text-muted-foreground">
              Nenhum arquivo encontrado
            </div>
          ) : (
            <div className="space-y-2">
              {files.map((file) => (
                <div
                  key={file.path}
                  className="flex items-center gap-2 p-2 rounded hover:bg-muted cursor-pointer"
                  onClick={() => loadFileContent(file.path)}
                >
                  {file.isDirectory ? (
                    <Folder className="h-4 w-4 text-blue-500" />
                  ) : (
                    <FileText className="h-4 w-4 text-green-500" />
                  )}
                  <span className="flex-1">{file.name}</span>
                  <span className="text-xs text-muted-foreground">
                    {file.stats.size} bytes
                  </span>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Erros */}
      {(error || gitError) && (
        <Card className="border-red-200 bg-red-50">
          <CardHeader>
            <CardTitle className="text-red-800">❌ Erros</CardTitle>
          </CardHeader>
          <CardContent>
            {error && (
              <div className="text-red-700 mb-2">
                <strong>Sistema de Arquivos:</strong> {error}
              </div>
            )}
            {gitError && (
              <div className="text-red-700">
                <strong>Git:</strong> {gitError}
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  )
} 