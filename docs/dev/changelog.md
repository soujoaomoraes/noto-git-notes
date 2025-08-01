# 📝 Changelog - Noto

**Projeto**: Noto - Aplicativo de Anotações com Integração Git  
**Mantido por**: João Moraes

---

## [Unreleased] - MVP Funcional - Pronto para Produção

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

**Próxima versão planejada**: v0.1.0 - MVP Funcional com Testes 