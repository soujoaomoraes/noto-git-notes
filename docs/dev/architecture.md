# 🏗️ Arquitetura do Sistema Noto

**Última atualização**: Janeiro 2025  
**Versão**: 1.0  
**Responsável**: João Moraes

## 🎯 Visão Geral da Arquitetura

### 1.1 Resumo Executivo
Noto é uma aplicação desktop multiplataforma construída com **Electron + React + TypeScript**, seguindo uma arquitetura **híbrida cliente-servidor** onde o Electron atua como servidor local e o React como cliente. A aplicação utiliza **padrões de comunicação IPC** para operações de sistema e **padrões de estado reativo** para a interface.

### 1.2 Princípios Arquiteturais
- **Separação de Responsabilidades**: UI, lógica de negócio e operações de sistema isoladas
- **Comunicação Assíncrona**: IPC para operações de sistema, React Query para estado
- **Modularidade**: Componentes reutilizáveis e serviços independentes
- **Escalabilidade**: Arquitetura preparada para funcionalidades futuras
- **Manutenibilidade**: Código limpo, tipado e bem documentado

## 🏛️ Arquitetura Geral

### 2.1 Diagrama de Alto Nível

```
┌─────────────────────────────────────────────────────────────┐
│                    APLICAÇÃO NOTO                          │
├─────────────────────────────────────────────────────────────┤
│  ┌─────────────────┐    ┌─────────────────┐              │
│  │   PROCESSO      │    │   PROCESSO      │              │
│  │   PRINCIPAL     │◄──►│   RENDERER      │              │
│  │   (Electron)    │    │   (React)       │              │
│  └─────────────────┘    └─────────────────┘              │
│           │                       │                       │
│           ▼                       ▼                       │
│  ┌─────────────────┐    ┌─────────────────┐              │
│  │   SISTEMA DE    │    │   INTERFACE     │              │
│  │   ARQUIVOS      │    │   DE USUÁRIO    │              │
│  │   (Node.js fs)  │    │   (React + UI)  │              │
│  └─────────────────┘    └─────────────────┘              │
│           │                       │                       │
│           ▼                       ▼                       │
│  ┌─────────────────┐    ┌─────────────────┐              │
│  │   CONTROLE DE   │    │   GERENCIAMENTO │              │
│  │   VERSÃO        │    │   DE ESTADO     │              │
│  │   (Git)         │    │   (React Query) │              │
│  └─────────────────┘    └─────────────────┘              │
└─────────────────────────────────────────────────────────────┘
```

### 2.2 Camadas da Aplicação

#### **Camada de Apresentação (UI Layer)**
- **Responsabilidade**: Interface do usuário e interações
- **Tecnologias**: React, TypeScript, Tailwind CSS, Radix UI
- **Componentes**: Editor, Sidebar, Modais, Indicadores

#### **Camada de Aplicação (Application Layer)**
- **Responsabilidade**: Lógica de negócio e orquestração
- **Tecnologias**: React Hooks, Custom Hooks
- **Serviços**: useFileSystem, useGit, useTheme

#### **Camada de Serviços (Service Layer)**
- **Responsabilidade**: Operações de sistema e integrações
- **Tecnologias**: TypeScript, Node.js APIs
- **Serviços**: FileSystemService, GitService

#### **Camada de Sistema (System Layer)**
- **Responsabilidade**: Acesso ao sistema operacional
- **Tecnologias**: Electron IPC, Node.js fs, child_process
- **APIs**: electronAPI, Git commands

## 🔧 Padrões Arquiteturais Utilizados

### 3.1 Padrão de Comunicação IPC

```typescript
// Estrutura de comunicação entre processos
┌─────────────────┐    IPC    ┌─────────────────┐
│   Main Process  │◄─────────►│ Renderer Process│
│   (Electron)    │           │   (React)       │
└─────────────────┘           └─────────────────┘
        │                               │
        ▼                               ▼
┌─────────────────┐           ┌─────────────────┐
│   File System   │           │   UI Components │
│   Git Commands  │           │   State Mgmt    │
└─────────────────┘           └─────────────────┘
```

#### **Implementação**
```typescript
// Main Process (electron/main.js)
ipcMain.handle('file-system:read-file', async (event, filePath) => {
  // Operação de sistema
})

// Renderer Process (electron/preload.js)
contextBridge.exposeInMainWorld('electronAPI', {
  readFile: (filePath) => ipcRenderer.invoke('file-system:read-file', filePath)
})

// React Component
const content = await window.electronAPI.readFile(filePath)
```

### 3.2 Padrão de Serviços Singleton

```typescript
// Serviços como singletons para estado global
export class FileSystemService {
  private workspacePath: string = ''
  
  async getWorkspacePath(): Promise<string> {
    return this.workspacePath
  }
}

export const fileSystemService = new FileSystemService()
```

### 3.3 Padrão de Hooks Customizados

```typescript
// Encapsulamento de lógica de negócio
export function useFileSystem() {
  const [files, setFiles] = useState<FileItem[]>([])
  
  const loadFiles = useCallback(async () => {
    // Lógica de carregamento
  }, [])
  
  return { files, loadFiles }
}
```

### 3.4 Padrão de Componentes Compostos

```typescript
// Componentes modulares e reutilizáveis
<ThemeProvider>
  <NotoApp>
    <Sidebar />
    <Editor />
  </NotoApp>
</ThemeProvider>
```

## 🛠️ Stack Tecnológico Detalhado

### 4.1 Frontend (Renderer Process)

#### **Framework Principal**
- **React 18.3.1**: Biblioteca para construção de interfaces
- **TypeScript 5.5.3**: Tipagem estática e melhor DX
- **Vite 5.4.1**: Build tool rápido e moderno

#### **UI e Styling**
- **Tailwind CSS 3.4.11**: Framework CSS utilitário
- **Radix UI**: Componentes primitivos acessíveis
- **shadcn/ui**: Biblioteca de componentes
- **Lucide React**: Ícones consistentes

#### **Gerenciamento de Estado**
- **React Query (TanStack)**: Cache e sincronização de dados
- **React Hooks**: Estado local e efeitos colaterais
- **Custom Hooks**: Lógica de negócio reutilizável

#### **Roteamento e Navegação**
- **React Router DOM 6.26.2**: Roteamento client-side
- **React Resizable Panels**: Painéis redimensionáveis

### 4.2 Backend (Main Process)

#### **Runtime**
- **Electron 37.2.5**: Framework para aplicações desktop
- **Node.js**: Runtime JavaScript no servidor

#### **Sistema de Arquivos**
- **Node.js fs**: Operações de arquivo síncronas e assíncronas
- **path**: Manipulação de caminhos multiplataforma

#### **Controle de Versão**
- **child_process**: Execução de comandos Git
- **Git nativo**: Controle de versão via linha de comando

### 4.3 Ferramentas de Desenvolvimento

#### **Build e Deploy**
- **electron-builder 26.0.12**: Build multiplataforma
- **Vite**: Dev server e build tool
- **TypeScript**: Compilação e tipagem

#### **Qualidade de Código**
- **ESLint 9.9.0**: Linting e formatação
- **TypeScript**: Verificação de tipos
- **Prettier**: Formatação automática

## 📁 Estrutura de Arquivos Detalhada

### 5.1 Organização do Código

```
src/
├── components/                 # Componentes React
│   ├── ui/                    # Componentes base (shadcn/ui)
│   │   ├── button.tsx         # Botões reutilizáveis
│   │   ├── input.tsx          # Campos de entrada
│   │   └── dialog.tsx         # Modais e diálogos
│   └── noto/                  # Componentes específicos do Noto
│       ├── NotoApp.tsx        # Componente principal da aplicação
│       ├── Editor.tsx         # Editor Markdown com preview
│       ├── Sidebar.tsx        # Navegação de arquivos e pastas
│       ├── StatusIndicator.tsx # Indicadores de status Git
│       ├── ThemeProvider.tsx  # Gerenciamento de temas
│       ├── GitConfigModal.tsx # Configuração de repositório Git
│       ├── SearchModal.tsx    # Busca de arquivos
│       └── DebugPanel.tsx     # Painel de debug (desenvolvimento)
├── pages/                     # Páginas da aplicação
│   ├── Index.tsx              # Página principal
│   └── NotFound.tsx           # Página 404
├── services/                  # Camada de serviços
│   ├── FileSystemService.ts   # Operações de sistema de arquivos
│   └── GitService.ts          # Operações de controle de versão
├── hooks/                     # Custom hooks React
│   ├── useFileSystem.ts       # Hook para operações de arquivo
│   ├── useGit.ts              # Hook para operações Git
│   ├── use-mobile.tsx         # Hook para detecção mobile
│   └── use-toast.ts           # Hook para notificações
├── types/                     # Definições de tipos TypeScript
│   └── electron.d.ts          # Tipos para APIs do Electron
├── lib/                       # Utilitários e helpers
│   └── utils.ts               # Funções utilitárias
├── App.tsx                    # Componente raiz da aplicação
├── main.tsx                   # Ponto de entrada React
├── index.css                  # Estilos globais
└── vite-env.d.ts              # Tipos do Vite

electron/                      # Código do processo principal
├── main.js                    # Processo principal do Electron
└── preload.js                 # Script de preload para IPC

docs/                          # Documentação do projeto
├── produto/                   # Documentação de produto
│   ├── product-requirements.md # Requisitos de produto
│   ├── functional-requirements.md # Requisitos funcionais
│   └── business-rules.md      # Regras de negócio
└── dev/                       # Documentação técnica
    ├── status.md              # Status atual do projeto
    ├── todo.md                # Próximas tarefas
    ├── changelog.md           # Histórico de mudanças
    └── architecture.md        # Este documento
```

### 5.2 Fluxo de Dados

```mermaid
graph TD
    A[User Action] --> B[React Component]
    B --> C[Custom Hook]
    C --> D[Service Layer]
    D --> E[IPC Communication]
    E --> F[Main Process]
    F --> G[System Operations]
    G --> H[File System/Git]
    H --> F
    F --> E
    E --> D
    D --> C
    C --> B
    B --> I[UI Update]
```

## 🔄 Padrões de Comunicação

### 6.1 Comunicação IPC

#### **Operações de Arquivo**
```typescript
// Renderer → Main
const result = await window.electronAPI.readFile(filePath)

// Main → System
ipcMain.handle('file-system:read-file', async (event, filePath) => {
  const content = fs.readFileSync(filePath, 'utf8')
  return { success: true, content }
})
```

#### **Operações Git**
```typescript
// Renderer → Main
const result = await window.electronAPI.gitStatus(repoPath)

// Main → System
ipcMain.handle('git:status', async (event, repoPath) => {
  exec('git status --porcelain', { cwd: repoPath }, (error, stdout) => {
    // Processamento do resultado
  })
})
```

### 6.2 Gerenciamento de Estado

#### **Estado Local (React)**
```typescript
const [files, setFiles] = useState<FileItem[]>([])
const [currentFile, setCurrentFile] = useState<string | null>(null)
```

#### **Estado Global (React Query)**
```typescript
const { data: files, isLoading } = useQuery({
  queryKey: ['files'],
  queryFn: () => fileSystemService.listFiles()
})
```

## 🎯 Decisões Arquiteturais (ADRs)

### 7.1 ADR-001: Uso do Electron

**Contexto**: Necessidade de uma aplicação desktop multiplataforma com acesso ao sistema de arquivos.

**Decisão**: Utilizar Electron como framework principal.

**Consequências**:
- ✅ Acesso nativo ao sistema de arquivos
- ✅ Distribuição multiplataforma
- ✅ Comunicação IPC segura
- ❌ Tamanho maior da aplicação
- ❌ Consumo de memória maior

### 7.2 ADR-002: Git Nativo vs LibGit2

**Contexto**: Necessidade de integração com controle de versão Git.

**Decisão**: Utilizar Git nativo via child_process.

**Consequências**:
- ✅ Sem dependências externas complexas
- ✅ Compatibilidade total com Git
- ✅ Facilidade de manutenção
- ❌ Dependência de Git instalado
- ❌ Performance ligeiramente inferior

### 7.3 ADR-003: React Query para Estado

**Contexto**: Necessidade de gerenciamento de estado assíncrono e cache.

**Decisão**: Utilizar React Query (TanStack Query).

**Consequências**:
- ✅ Cache automático de dados
- ✅ Sincronização em background
- ✅ Estados de loading/error
- ✅ DevTools para debug
- ❌ Bundle size adicional

### 7.4 ADR-004: Tailwind CSS + shadcn/ui

**Contexto**: Necessidade de UI consistente e customizável.

**Decisão**: Utilizar Tailwind CSS com shadcn/ui.

**Consequências**:
- ✅ Design system consistente
- ✅ Customização fácil
- ✅ Performance otimizada
- ✅ Acessibilidade integrada
- ❌ Curva de aprendizado inicial

## 🔧 Considerações de Escalabilidade

### 8.1 Escalabilidade Horizontal

#### **Módulos Independentes**
- Componentes isolados e reutilizáveis
- Serviços com responsabilidades específicas
- Hooks customizados para lógica compartilhada

#### **Padrões de Extensão**
```typescript
// Fácil adição de novos serviços
export class NewService {
  // Implementação
}

// Fácil adição de novos hooks
export function useNewFeature() {
  // Lógica
}
```

### 8.2 Escalabilidade Vertical

#### **Performance**
- Lazy loading de componentes
- Debounce em operações frequentes
- Memoização de componentes pesados
- Virtualização para listas grandes

#### **Otimizações Futuras**
```typescript
// Exemplo de otimização
const MemoizedEditor = React.memo(Editor)
const debouncedSave = useDebounce(saveFunction, 2000)
```

### 8.3 Arquitetura Preparada para Funcionalidades

#### **Plugins e Extensões**
```typescript
// Estrutura preparada para plugins
interface Plugin {
  name: string
  initialize: () => void
  destroy: () => void
}

class PluginManager {
  private plugins: Plugin[] = []
  
  register(plugin: Plugin) {
    this.plugins.push(plugin)
  }
}
```

#### **Integrações Futuras**
- Cloud storage (Google Drive, Dropbox)
- Sincronização em tempo real
- Colaboração multi-usuário
- Extensões de editor

## 🛡️ Segurança e Boas Práticas

### 9.1 Segurança

#### **Context Isolation**
```javascript
// Electron configurado com contextIsolation
webPreferences: {
  nodeIntegration: false,
  contextIsolation: true,
  enableRemoteModule: false
}
```

#### **Validação de Entrada**
```typescript
// Validação de nomes de arquivo
private isValidFileName(fileName: string): boolean {
  const invalidChars = /[<>:"|?*\\/]/
  return !invalidChars.test(fileName) && fileName.length > 0
}
```

### 9.2 Performance

#### **Otimizações Implementadas**
- Auto-save com debounce
- Preview otimizado
- Lazy loading de componentes
- Memoização de operações custosas

#### **Monitoramento**
```typescript
// Exemplo de métricas de performance
const performanceMetrics = {
  loadTime: Date.now() - startTime,
  memoryUsage: process.memoryUsage(),
  fileSize: fs.statSync(filePath).size
}
```

## 🔄 Estratégias de Cache

### 10.1 Cache de Arquivos

#### **React Query Cache**
```typescript
// Cache automático de arquivos
const { data: files } = useQuery({
  queryKey: ['files', workspacePath],
  queryFn: () => fileSystemService.listFiles(),
  staleTime: 5 * 60 * 1000 // 5 minutos
})
```

#### **Cache de Conteúdo**
```typescript
// Cache de conteúdo de arquivos
const { data: content } = useQuery({
  queryKey: ['file-content', filePath],
  queryFn: () => fileSystemService.readFile(filePath),
  staleTime: 2 * 60 * 1000 // 2 minutos
})
```

### 10.2 Cache de Status Git

```typescript
// Cache de status Git
const { data: gitStatus } = useQuery({
  queryKey: ['git-status', workspacePath],
  queryFn: () => gitService.checkGitStatus(),
  refetchInterval: 30000 // 30 segundos
})
```

## 📊 Métricas e Monitoramento

### 11.1 Métricas de Performance

#### **Tempo de Resposta**
- Carregamento inicial: < 3s
- Abertura de arquivo: < 500ms
- Salvamento: < 200ms
- Sincronização Git: < 3s

#### **Uso de Recursos**
- Memória: < 200MB
- CPU: < 10% em idle
- Disco: Otimizado para operações

### 11.2 Métricas de Qualidade

#### **Cobertura de Código**
- Meta: 80%+ cobertura
- Testes unitários: Componentes críticos
- Testes de integração: Fluxos principais

#### **Qualidade de Código**
- TypeScript: 100% tipado
- ESLint: Zero warnings
- Prettier: Formatação consistente

## 🚀 Estratégias de Deploy

### 12.1 Build Multiplataforma

#### **Configuração electron-builder**
```json
{
  "build": {
    "appId": "com.noto.app",
    "productName": "Noto",
    "directories": {
      "output": "dist-electron"
    },
    "files": [
      "dist/**/*",
      "electron/**/*",
      "node_modules/**/*"
    ],
    "mac": {
      "category": "public.app-category.productivity"
    },
    "win": {
      "target": "nsis"
    },
    "linux": {
      "target": "AppImage"
    }
  }
}
```

### 12.2 Processo de Release

1. **Desenvolvimento**: `npm run dev`
2. **Build**: `npm run build`
3. **Teste**: `npm run preview`
4. **Package**: `npm run electron:build`
5. **Distribuição**: Releases automáticos

## 🔮 Roadmap Arquitetural

### 13.1 Curto Prazo (1-2 meses)

#### **Melhorias de Performance**
- Implementar virtualização para listas grandes
- Otimizar renderização de preview
- Adicionar cache inteligente

#### **Qualidade**
- Implementar testes unitários
- Adicionar testes de integração
- Configurar CI/CD

### 13.2 Médio Prazo (3-6 meses)

#### **Funcionalidades Avançadas**
- Busca full-text com indexação
- Histórico de versões visual
- Sincronização automática
- Plugins e extensões

#### **Escalabilidade**
- Arquitetura de plugins
- Sistema de temas avançado
- Integração com serviços externos

### 13.3 Longo Prazo (6+ meses)

#### **Colaboração**
- Sincronização em tempo real
- Colaboração multi-usuário
- Resolução de conflitos avançada

#### **Ecosistema**
- Marketplace de plugins
- API pública para extensões
- Comunidade open source

---

**Documento aprovado para implementação**  
**Data**: Janeiro 2025  
**Responsável**: João Moraes 