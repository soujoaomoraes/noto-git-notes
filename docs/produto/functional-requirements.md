# FRD - Noto - Aplicativo de Anotações com Integração Git

**Projeto:** Noto  
**Autor:** João Moraes  
**Versão:** 1.0  
**Data:** 23 de Julho de 2025

---

## 1. Objetivo

Desenvolver um aplicativo desktop multiplataforma para criação, edição e organização de notas em formato Markdown com integração direta ao GitHub, oferecendo editor com preview em tempo real, organização hierárquica por pastas, funcionalidade offline e sincronização automática via Git para controle de versão e backup das anotações.

---

## 2. Escopo

**Incluído:**
- Editor Markdown com split screen (código + preview em tempo real)
- Sistema de organização por pastas com estrutura hierárquica
- Integração Git embarcada (sem dependência externa)
- Configuração e conexão com repositórios GitHub/GitLab
- Funcionalidade offline com sincronização posterior
- Interface desktop elegante e responsiva
- Shortcuts de teclado para formatação Markdown
- Sistema de busca por título de notas
- Sincronização manual via botão

**Fora de escopo:**
- Aplicativo mobile
- Colaboração em tempo real entre usuários
- Sincronização automática programada
- Resolução visual de conflitos de merge
- Sistema de tags avançado
- Temas personalizáveis
- Busca full-text no conteúdo

---

## 3. Requisitos Funcionais

| ID   | Requisito |
|------|-----------|
| RF01 | O sistema deve permitir criar novas notas em formato Markdown |
| RF02 | O sistema deve permitir editar notas existentes com editor de texto |
| RF03 | O sistema deve exibir preview renderizado em tempo real da nota Markdown |
| RF04 | O sistema deve permitir salvar notas localmente |
| RF05 | O sistema deve permitir criar, renomear e excluir pastas |
| RF06 | O sistema deve permitir organizar notas em estrutura hierárquica de pastas |
| RF07 | O sistema deve permitir acesso direto às pastas via sistema de arquivos |
| RF08 | O sistema deve permitir buscar notas por título |
| RF09 | O sistema deve listar todas as notas ordenadas por data de modificação |
| RF10 | O sistema deve configurar repositório Git local automaticamente |
| RF11 | O sistema deve permitir configuração de conexão com repositório remoto |
| RF12 | O sistema deve permitir sincronização manual com repositório remoto |
| RF13 | O sistema deve realizar commit automático das mudanças |
| RF14 | O sistema deve funcionar offline para criação e edição |
| RF15 | O sistema deve implementar shortcuts de teclado para formatação |
| RF16 | O sistema deve exibir indicadores visuais de status da aplicação |
| RF17 | O sistema deve permitir exclusão de notas |
| RF18 | O sistema deve permitir renomeação de notas |

---

## 4. Regras de Negócio

- Todas as notas devem ser salvas automaticamente após 2 segundos de inatividade
- Nomes de arquivos não podem conter caracteres especiais: `< > : " | ? * \ /`
- Tamanho máximo de nome de arquivo: 255 caracteres
- A estrutura de pastas não pode exceder 10 níveis de profundidade
- Commits automáticos devem incluir timestamp no formato: "Auto-save: YYYY-MM-DD HH:mm:ss"
- Apenas um repositório Git pode estar ativo por sessão
- Arquivos temporários e de sistema (.git, .DS_Store, etc.) não devem aparecer na interface
- Sincronização só pode ocorrer com conexão de internet ativa

---

## 5. Fluxo de Uso

### 5.1 Fluxo Principal - Criação de Nota
1. Usuário abre o aplicativo Noto
2. Sistema exibe interface principal com lista de notas
3. Usuário clica em "Nova Nota" ou usa shortcut Ctrl+N
4. Sistema abre editor Markdown em split screen
5. Usuário digita conteúdo Markdown no painel esquerdo
6. Sistema renderiza preview em tempo real no painel direito
7. Sistema salva automaticamente após 2 segundos de inatividade
8. Sistema realiza commit automático local

### 5.2 Fluxo Alternativo - Configuração Git
1. Usuário acessa configurações Git
2. Sistema exibe tela de configuração única
3. Usuário informa URL do repositório remoto
4. Usuário informa credenciais (token/SSH)
5. Sistema testa conexão
6. Sistema configura repositório remoto
7. Sistema confirma configuração bem-sucedida

### 5.3 Fluxo de Sincronização
1. Usuário clica no botão "Sincronizar"
2. Sistema verifica conexão com internet
3. Sistema realiza push das mudanças locais
4. Sistema atualiza indicador de status
5. Sistema exibe feedback de sucesso/erro

---

## 6. Critérios de Aceitação

- Editor deve renderizar preview Markdown em menos de 500ms após digitação
- Sistema deve salvar notas automaticamente sem intervenção do usuário
- Aplicação deve inicializar em menos de 3 segundos
- Sincronização com repositório remoto deve ocorrer em menos de 3 segundos
- Interface deve ser responsiva e não travar durante operações
- Shortcuts de teclado devem funcionar conforme especificado
- Sistema deve funcionar offline mantendo todas as funcionalidades de edição
- Zero perda de dados durante operações normais
- Estrutura de pastas deve refletir organização do sistema de arquivos
- Busca deve retornar resultados em menos de 1 segundo

---

## 7. Dependências

- Biblioteca libgit2 ou similar para funcionalidades Git embarcadas
- Framework Electron ou similar para aplicação desktop multiplataforma
- Biblioteca de renderização Markdown (marked.js ou similar)
- Componente de editor de código com syntax highlighting
- Conectividade de internet para sincronização remota
- Credenciais válidas de acesso ao repositório remoto (token ou SSH)

---

## 8. Validações

- **Nome de arquivo:** Não pode conter `< > : " | ? * \ /`, máximo 255 caracteres
- **Estrutura de pastas:** Máximo 10 níveis de profundidade
- **Conexão Git:** Validar URL e credenciais antes de configurar
- **Conteúdo Markdown:** Validar sintaxe básica para preview
- **Duplicação:** Não permitir notas com mesmo nome na mesma pasta
- **Caracteres especiais:** Sanitizar entrada para prevenir problemas no sistema de arquivos
- **Tamanho de arquivo:** Limite de 10MB por nota para performance
- **Conectividade:** Verificar conexão antes de tentar sincronização

---

## 9. Integrações

### 9.1 Git/GitHub
- **Endpoint:** API GitHub v4 (GraphQL) para criação de repositórios
- **Protocolo:** HTTPS ou SSH para operações Git
- **Autenticação:** Token de acesso pessoal ou chave SSH

### 9.2 Sistema de Arquivos Local
- **Interface:** APIs nativas do sistema operacional para manipulação de arquivos
- **Monitoramento:** File system watchers para detectar mudanças externas

### 9.3 Bibliotecas Integradas
- **libgit2:** Para operações Git (clone, commit, push, pull)
- **Markdown Parser:** Para renderização do preview
- **Code Editor:** Para edição com syntax highlighting

---

## 10. Especificações Técnicas Adicionais

### 10.1 Shortcuts de Teclado
- **Ctrl+N:** Nova nota
- **Ctrl+S:** Salvar (visual feedback)
- **Ctrl+B:** Negrito (**texto**)
- **Ctrl+I:** Itálico (*texto*)
- **Ctrl+K:** Link [texto](url)
- **Ctrl+F:** Buscar
- **Ctrl+Shift+S:** Sincronizar

### 10.2 Indicadores Visuais
- **Verde:** Sincronizado
- **Amarelo:** Pendente sincronização
- **Vermelho:** Erro de sincronização
- **Cinza:** Offline
- **Spinner:** Processando/Salvando

### 10.3 Estrutura de Dados
```
/noto-workspace/
├── .git/
├── notes/
│   ├── pasta1/
│   │   └── nota1.md
│   └── nota2.md
└── .noto/
    └── config.json
```