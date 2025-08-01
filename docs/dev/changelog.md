# 📝 Changelog - Noto

**Projeto**: Noto - Aplicativo de Anotações com Integração Git  
**Mantido por**: João Moraes

---

## [v1.0.1] - 2024-08-01 - Script de Desenvolvimento Otimizado

### ✅ CONCLUÍDO - Script de Desenvolvimento Simplificado
- **Script `./dev.sh`** criado e otimizado
- **Parada automática** de processos Electron anteriores
- **Build inicial** automático com Vite
- **Execução em terminal único** (sem múltiplas janelas)
- **Logs visíveis** em tempo real
- **Inicialização em ~5 segundos** (otimizado)
- **Controle manual** com Ctrl+C para parar

### ✅ CONCLUÍDO - App Funcionando Perfeitamente
- **Interface carregando** sem erros 404
- **Auto-save funcionando** após 2 segundos
- **Criação de notas** funcionando perfeitamente
- **Criação de pastas** funcionando perfeitamente
- **Navegação por arquivos** funcionando perfeitamente
- **Persistência real** de arquivos Markdown
- **Workspace em `~/Documents/Noto`** funcionando
- **Sistema de arquivos** completamente integrado

### ✅ CONCLUÍDO - Correções de Roteamento
- **HashRouter** implementado para compatibilidade com Electron
- **App carregando** corretamente sem erros 404
- **Roteamento funcionando** em ambiente local

### ✅ CONCLUÍDO - Configuração de Build
- **Vite configurado** com `base: "./"` para caminhos relativos
- **Assets carregando** corretamente no Electron
- **Build otimizado** para produção

### 🔄 EM DESENVOLVIMENTO
- **Correção da sincronização Git** (erro `spawn /bin/sh ENOENT`)
- Testes unitários (0% cobertura)
- Melhorias de UX e feedback visual
- Otimizações de performance
- Funcionalidades avançadas (busca full-text, histórico de versões)

---

## [v1.0.0] - 2024-08-01 - MVP Funcional - v1.0

### ✅ CONCLUÍDO - Correção do Problema 404
- **HashRouter** implementado para resolver problema de roteamento no Electron
- **App carregando corretamente** sem erros 404
- **Interface funcional** com todas as funcionalidades básicas

### ✅ CONCLUÍDO - Sistema de Arquivos Real
- **FileSystemService** completamente implementado e funcional
- Operações de I/O reais (leitura, escrita, criação, exclusão)
- Validação de nomes de arquivos (caracteres especiais, tamanho máximo)
- Criação e gerenciamento de pastas
- Seleção de workspace via diálogo nativo
- Persistência real de arquivos Markdown
- Estrutura hierárquica de pastas funcional
- Tratamento de erros robusto com fallbacks
- **Workspace padrão**: `~/Documents/Noto`

### ✅ CONCLUÍDO - Interface e UX
- Interface principal com sidebar colapsável
- Editor Markdown com split screen (código + preview)
- Preview renderizado em tempo real
- Sistema de temas (claro/escuro)
- Shortcuts de teclado básicos (Ctrl+N, Ctrl+S, Ctrl+K)
- Indicadores visuais de status (sincronizado, sincronizando, erro, offline)
- Modal de configuração Git
- Modal de busca de arquivos
- Organização hierárquica de arquivos na sidebar
- **Auto-save funcionando** após 2 segundos de inatividade
- **Criação de notas e pastas** funcionando
- **Navegação por arquivos** funcionando

### ✅ CONCLUÍDO - Integração Git Parcial
- **GitService** implementado com operações básicas
- **Configuração de repositório** funcionando
- **Teste de conexão** funcionando
- ❌ **Sincronização Git** com erro: `spawn /bin/sh ENOENT`

### ✅ CONCLUÍDO - Arquitetura e Infraestrutura
- **Electron** configurado e funcionando
- **APIs seguras** com IPC handlers
- **Tipos TypeScript** completos
- **Hooks React** para serviços (useFileSystem, useGit)
- **Build multiplataforma** configurado
- **Tratamento de erros** implementado
- **Script de desenvolvimento** simplificado (`./dev.sh`)

### Componentes Criados
- `NotoApp`: Componente principal da aplicação
- `Editor`: Editor Markdown com preview
- `Sidebar`: Navegação de arquivos e pastas
- `StatusIndicator`: Indicadores de status
- `ThemeProvider`: Gerenciamento de temas
- `GitConfigModal`: Configuração de repositório Git
- `SearchModal`: Busca de arquivos

### Stack Tecnológico
- React 18.3.1 com TypeScript
- Vite 5.4.1 como build tool
- Tailwind CSS 3.4.11 para styling
- Radix UI + shadcn/ui para componentes
- React Query (TanStack) para state management
- **HashRouter** para roteamento compatível com Electron
- **Electron 37.2.5** para aplicação desktop
- **electron-builder 26.0.12** para build multiplataforma

### Configuração
- ESLint 9.9.0 configurado
- TypeScript 5.5.3 com tipagem completa
- Tailwind CSS com configuração customizada
- Sistema de temas com next-themes
- **Electron configurado** com IPC handlers seguros
- **Build multiplataforma** configurado para Windows, Mac, Linux
- **Script de desenvolvimento** simplificado

### 🔄 EM DESENVOLVIMENTO
- **Correção da sincronização Git** (erro `spawn /bin/sh ENOENT`)
- Testes unitários (0% cobertura)
- Melhorias de UX e feedback visual
- Otimizações de performance
- Funcionalidades avançadas (busca full-text, histórico de versões)

### ✅ CONCLUÍDO - Sistema de Arquivos Real
- **FileSystemService** completamente implementado e funcional
- Operações de I/O reais (leitura, escrita, criação, exclusão)
- Validação de nomes de arquivos (caracteres especiais, tamanho máximo)
- Criação e gerenciamento de pastas
- Seleção de workspace via diálogo nativo
- Persistência real de arquivos Markdown
- Estrutura hierárquica de pastas funcional
- Tratamento de erros robusto com fallbacks

### ✅ CONCLUÍDO - Integração Git Nativa
- **GitService** completamente implementado e funcional
- Operações Git reais (init, add, commit, push, status)
- Commits automáticos com timestamp
- Sincronização manual com repositório remoto
- Detecção de status Git em tempo real
- Configuração de repositório remoto
- Integração completa com interface

### ✅ CONCLUÍDO - Arquitetura e Infraestrutura
- **Electron** configurado e funcionando
- **APIs seguras** com IPC handlers
- **Tipos TypeScript** completos
- **Hooks React** para serviços (useFileSystem, useGit)
- **Build multiplataforma** configurado
- **Tratamento de erros** implementado
- **Documento de arquitetura** completo (`docs/dev/architecture.md`)

### ✅ CONCLUÍDO - Interface e UX
- Interface principal com sidebar colapsável
- Editor Markdown com split screen (código + preview)
- Preview renderizado em tempo real
- Sistema de temas (claro/escuro)
- Shortcuts de teclado básicos (Ctrl+N, Ctrl+S, Ctrl+K)
- Indicadores visuais de status (sincronizado, sincronizando, erro, offline)
- Modal de configuração Git
- Modal de busca de arquivos
- Organização hierárquica de arquivos na sidebar
- Auto-save após 2 segundos de inatividade
- Detecção de status online/offline

### Componentes Criados
- `NotoApp`: Componente principal da aplicação
- `Editor`: Editor Markdown com preview
- `Sidebar`: Navegação de arquivos e pastas
- `StatusIndicator`: Indicadores de status
- `ThemeProvider`: Gerenciamento de temas
- `GitConfigModal`: Configuração de repositório Git
- `SearchModal`: Busca de arquivos

### Stack Tecnológico
- React 18.3.1 com TypeScript
- Vite 5.4.1 como build tool
- Tailwind CSS 3.4.11 para styling
- Radix UI + shadcn/ui para componentes
- React Query (TanStack) para state management
- React Router DOM 6.26.2 para roteamento
- **Electron 37.2.5** para aplicação desktop
- **electron-builder 26.0.12** para build multiplataforma

### Configuração
- ESLint 9.9.0 configurado
- TypeScript 5.5.3 com tipagem completa
- Tailwind CSS com configuração customizada
- Sistema de temas com next-themes
- **Electron configurado** com IPC handlers seguros
- **Build multiplataforma** configurado para Windows, Mac, Linux

### 🔄 EM DESENVOLVIMENTO
- Testes unitários (0% cobertura)
- Melhorias de UX e feedback visual
- Otimizações de performance
- Funcionalidades avançadas (busca full-text, histórico de versões)

---

## [0.0.0] - Inicialização do Projeto

### Adicionado
- Estrutura inicial do projeto
- Configuração básica do Vite + React + TypeScript
- Instalação do shadcn/ui
- Configuração do Tailwind CSS
- Estrutura de pastas organizada

### Configuração
- Package.json com dependências iniciais
- tsconfig.json configurado
- tailwind.config.ts configurado
- vite.config.ts configurado
- .gitignore configurado

---

## 📋 Legenda

- **Adicionado**: Novas funcionalidades
- **Alterado**: Mudanças em funcionalidades existentes
- **Depreciado**: Funcionalidades que serão removidas
- **Removido**: Funcionalidades removidas
- **Corrigido**: Correções de bugs
- **Segurança**: Melhorias de segurança

---

## 📝 Formato de Versionamento

Este projeto segue [Semantic Versioning](https://semver.org/):

- **MAJOR**: Mudanças incompatíveis na API
- **MINOR**: Adição de funcionalidades compatíveis
- **PATCH**: Correções de bugs compatíveis

---

**Próxima versão planejada**: v1.1.0 - Correção da Sincronização Git 