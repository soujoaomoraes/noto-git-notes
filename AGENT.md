# 🤖 Guia do Agente para o Projeto Noto

Este documento serve como um guia para o agente de IA que trabalha neste repositório. Ele resume a arquitetura, as convenções e as tarefas pendentes para garantir um desenvolvimento consistente e alinhado com os objetivos do projeto.

## 🎯 Visão Geral do Projeto

**Noto** é um aplicativo de anotações desktop multiplataforma (Windows, Mac, Linux) construído com Electron e React. O seu principal diferencial é a integração nativa com Git/GitHub para versionamento e backup de notas escritas em Markdown.

- **Stack Principal**: Electron, React, TypeScript, Vite, Tailwind CSS.
- **Arquitetura**: Processo principal (Electron/Node.js) para operações de sistema (arquivos, Git) e um processo de renderização (React) para a UI. A comunicação é feita via IPC.
- **Estado Atual**: MVP funcional com editor, gerenciamento de arquivos e UI. A funcionalidade de sincronização com Git está implementada, mas apresenta um erro crítico.

## 🛠️ Workflow de Desenvolvimento

1.  **Instalar Dependências**:
    ```bash
    npm install
    ```
2.  **Iniciar Ambiente de Desenvolvimento**:
    O script `dev.sh` inicia o processo do Vite e do Electron simultaneamente.
    ```bash
    ./dev.sh
    ```
3.  **Scripts Importantes**:
    - `npm run lint`: Executar o linter para garantir a qualidade do código.
    - `npm run build`: Construir a aplicação web.
    - `npm run electron:build`: Construir a aplicação desktop.

## 📄 Convenções

-   **Commits**: Seguir o padrão [Conventional Commits](https://www.conventionalcommits.org/).
    - `feat:` para novas funcionalidades.
    - `fix:` для correções de bugs.
    - `docs:` para alterações na documentação.
    - `refactor:` para refatoração de código.
    - `test:` para adição ou modificação de testes.
    - `chore:` para tarefas de manutenção (ex: atualizar dependências).
-   **Código**: Manter 100% de tipagem com TypeScript. O estilo de código é gerenciado pelo ESLint e Prettier.
-   **Branches**: Criar branches para cada nova funcionalidade ou correção (`feature/nome-da-feature`, `fix/descricao-do-bug`).

## ✅ To-Do List (Priorizado)

Esta é a lista de tarefas a serem executadas, baseada no `docs/dev/todo.md`.

### 🔥 Fase 1: Estabilização e Correções Críticas

1.  **Criar uma nova branch de desenvolvimento**: Isolar as novas alterações da `main`.
2.  **Corrigir o bug de sincronização com o Git**:
    - **Problema**: Erro `spawn /bin/sh ENOENT` ao executar comandos Git a partir do Electron.
    - **Ação**: Investigar a causa raiz do erro no `GitService.ts` e no processo principal do Electron (`electron/main.js`). A hipótese é que o shell não está sendo encontrado corretamente no ambiente de produção do Electron. Implementar uma correção robusta que funcione em diferentes sistemas operacionais.
3.  **Configurar o Ambiente de Testes**:
    - **Ação**: Instalar e configurar Jest e React Testing Library.
    - **Objetivo**: Preparar o projeto para a criação de testes unitários e de integração.
4.  **Escrever Testes Unitários Críticos**:
    - **Ação**: Criar testes para os serviços `FileSystemService` e `GitService` para garantir que as operações de core estão funcionando como esperado após a correção.

### 🔶 Fase 2: Melhorias de UX e Funcionalidades

5.  **Melhorar o Feedback Visual**:
    - **Ação**: Implementar notificações (toasts) para operações como salvar, sincronizar e erros.
6.  **Otimizar a Performance**:
    - **Ação**: Otimizar a renderização do preview do Markdown para evitar lentidão com notas grandes.

### 🔵 Fase 3: Funcionalidades Avançadas

7.  **Implementar Busca Full-Text**:
    - **Ação**: Permitir que o usuário busque pelo conteúdo das notas, não apenas pelos títulos.
8.  **Adicionar Histórico Visual de Versões**:
    - **Ação**: Criar uma interface para visualizar o `git log` e comparar versões de uma nota.
