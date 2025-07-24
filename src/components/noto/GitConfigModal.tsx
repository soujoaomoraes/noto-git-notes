import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Github, GitBranch, Key, Check, X, Loader2 } from 'lucide-react'

interface GitConfigModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

type ConnectionStatus = 'idle' | 'testing' | 'success' | 'error'

export function GitConfigModal({ open, onOpenChange }: GitConfigModalProps) {
  const [activeTab, setActiveTab] = useState('repository')
  const [connectionStatus, setConnectionStatus] = useState<ConnectionStatus>('idle')
  
  // Repository settings
  const [repoUrl, setRepoUrl] = useState('')
  const [branch, setBranch] = useState('main')
  
  // Authentication
  const [authMethod, setAuthMethod] = useState<'token' | 'ssh'>('token')
  const [token, setToken] = useState('')
  const [sshKey, setSshKey] = useState('')

  const handleTestConnection = async () => {
    setConnectionStatus('testing')
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    // Simulate success/error
    const success = Math.random() > 0.3
    setConnectionStatus(success ? 'success' : 'error')
    
    setTimeout(() => {
      setConnectionStatus('idle')
    }, 3000)
  }

  const handleSave = () => {
    // Save configuration logic would go here
    console.log('Saving Git configuration:', {
      repoUrl,
      branch,
      authMethod,
      token: authMethod === 'token' ? token : undefined,
      sshKey: authMethod === 'ssh' ? sshKey : undefined
    })
    onOpenChange(false)
  }

  const getStatusIcon = () => {
    switch (connectionStatus) {
      case 'testing':
        return <Loader2 className="h-4 w-4 animate-spin text-status-sync" />
      case 'success':
        return <Check className="h-4 w-4 text-status-success" />
      case 'error':
        return <X className="h-4 w-4 text-status-error" />
      default:
        return null
    }
  }

  const getStatusText = () => {
    switch (connectionStatus) {
      case 'testing':
        return 'Testando conexão...'
      case 'success':
        return 'Conexão bem-sucedida!'
      case 'error':
        return 'Erro na conexão. Verifique as configurações.'
      default:
        return ''
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Github className="h-5 w-5" />
            Configuração Git
          </DialogTitle>
          <DialogDescription>
            Configure a integração com seu repositório Git para sincronização automática.
          </DialogDescription>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="repository">Repositório</TabsTrigger>
            <TabsTrigger value="auth">Autenticação</TabsTrigger>
          </TabsList>

          <TabsContent value="repository" className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="repo-url">URL do Repositório</Label>
              <Input
                id="repo-url"
                placeholder="https://github.com/usuario/repositorio.git"
                value={repoUrl}
                onChange={(e) => setRepoUrl(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="branch">Branch Principal</Label>
              <Input
                id="branch"
                placeholder="main"
                value={branch}
                onChange={(e) => setBranch(e.target.value)}
              />
            </div>

            <div className="flex items-center gap-2 p-3 bg-muted rounded-md">
              <GitBranch className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">
                As notas serão sincronizadas como arquivos .md no repositório
              </span>
            </div>
          </TabsContent>

          <TabsContent value="auth" className="space-y-4">
            <div className="flex gap-2">
              <Button
                variant={authMethod === 'token' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setAuthMethod('token')}
              >
                <Key className="h-4 w-4 mr-2" />
                Token de Acesso
              </Button>
              <Button
                variant={authMethod === 'ssh' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setAuthMethod('ssh')}
              >
                SSH Key
              </Button>
            </div>

            {authMethod === 'token' && (
              <div className="space-y-2">
                <Label htmlFor="token">Personal Access Token</Label>
                <Input
                  id="token"
                  type="password"
                  placeholder="ghp_xxxxxxxxxxxxxxxxxxxx"
                  value={token}
                  onChange={(e) => setToken(e.target.value)}
                />
                <p className="text-xs text-muted-foreground">
                  Gere um token em GitHub → Settings → Developer settings → Personal access tokens
                </p>
              </div>
            )}

            {authMethod === 'ssh' && (
              <div className="space-y-2">
                <Label htmlFor="ssh-key">Chave SSH Privada</Label>
                <textarea
                  id="ssh-key"
                  placeholder="-----BEGIN OPENSSH PRIVATE KEY-----"
                  value={sshKey}
                  onChange={(e) => setSshKey(e.target.value)}
                  className="w-full h-32 p-2 text-xs font-mono border rounded-md resize-none"
                />
                <p className="text-xs text-muted-foreground">
                  Cole sua chave SSH privada. A chave pública deve estar configurada no GitHub.
                </p>
              </div>
            )}
          </TabsContent>
        </Tabs>

        {/* Connection Status */}
        {connectionStatus !== 'idle' && (
          <div className="flex items-center gap-2 p-3 rounded-md bg-muted">
            {getStatusIcon()}
            <span className="text-sm">{getStatusText()}</span>
          </div>
        )}

        <DialogFooter className="flex gap-2">
          <Button
            variant="outline"
            onClick={handleTestConnection}
            disabled={!repoUrl || connectionStatus === 'testing'}
          >
            {connectionStatus === 'testing' ? (
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
            ) : (
              <GitBranch className="h-4 w-4 mr-2" />
            )}
            Testar Conexão
          </Button>
          <Button onClick={handleSave} disabled={!repoUrl}>
            Salvar
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}