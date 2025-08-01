# 📋 Regras de Negócio - Noto

**Projeto**: Noto - Aplicativo de Anotações com Integração Git  
**Versão**: 1.0  
**Última atualização**: Janeiro 2025

---

## 🎯 Visão Geral

Este documento define as regras de negócio específicas do sistema Noto, incluindo validações, cálculos, políticas e restrições que o aplicativo deve seguir.

---

## 📚 Índice por Domínio

- [Arquivos e Pastas](#arquivos-e-pastas)
- [Editor Markdown](#editor-markdown)
- [Integração Git](#integração-git)
- [Sincronização](#sincronização)
- [Interface e UX](#interface-e-ux)
- [Segurança](#segurança)

---

## 📁 Arquivos e Pastas

### RN001 - Validação de Nomes de Arquivos
- **Descrição**: Regras para nomes válidos de arquivos e pastas
- **Regras**:
  - Nomes não podem conter caracteres especiais: `< > : " | ? * \ /`
  - Tamanho máximo: 255 caracteres
  - Não pode ser vazio ou apenas espaços
  - Não pode começar ou terminar com ponto (.)
- **Exceções**:
  - Arquivos de sistema (.git, .DS_Store) são ignorados automaticamente
- **Validações**:
  - Sanitizar entrada do usuário
  - Remover espaços extras no início e fim
  - Converter para UTF-8 válido

### RN002 - Estrutura de Pastas
- **Descrição**: Limitações da estrutura hierárquica
- **Regras**:
  - Máximo 10 níveis de profundidade
  - Não pode criar pasta com nome duplicado no mesmo nível
  - Pastas não podem ser movidas para dentro de si mesmas
- **Restrições**:
  - Não pode criar pasta em localização inválida
  - Não pode mover arquivo para pasta inexistente

### RN003 - Operações de Arquivo
- **Descrição**: Regras para operações de arquivo
- **Regras**:
  - Arquivos Markdown devem ter extensão `.md`
  - Tamanho máximo por arquivo: 10MB
  - Encoding padrão: UTF-8
- **Validações**:
  - Verificar permissões de escrita antes de salvar
  - Validar integridade do arquivo após salvamento
  - Backup automático antes de operações críticas

---

## ✏️ Editor Markdown

### RN004 - Auto-Save
- **Descrição**: Comportamento do salvamento automático
- **Regras**:
  - Salvar automaticamente após 2 segundos de inatividade
  - Salvar imediatamente ao perder foco do editor
  - Salvar antes de fechar aplicação
- **Exceções**:
  - Não salvar se arquivo não foi modificado
  - Não salvar se não há permissão de escrita
- **Validações**:
  - Verificar se salvamento foi bem-sucedido
  - Notificar usuário em caso de erro

### RN005 - Preview em Tempo Real
- **Descrição**: Renderização do preview Markdown
- **Regras**:
  - Renderizar preview em menos de 500ms
  - Atualizar preview após digitação (debounce de 300ms)
  - Manter scroll sincronizado entre editor e preview
- **Restrições**:
  - Não renderizar arquivos maiores que 1MB no preview
  - Limitar complexidade de elementos renderizados

### RN006 - Formatação Markdown
- **Descrição**: Atalhos de teclado para formatação
- **Regras**:
  - Ctrl+B: Negrito (**texto**)
  - Ctrl+I: Itálico (*texto*)
  - Ctrl+K: Link [texto](url)
  - Ctrl+Shift+B: Código (`texto`)
  - Ctrl+Shift+I: Lista item (- item)
- **Validações**:
  - Verificar se atalho não conflita com sistema
  - Aplicar formatação apenas em texto selecionado

---

## 🔗 Integração Git

### RN007 - Configuração de Repositório
- **Descrição**: Regras para configuração Git
- **Regras**:
  - Apenas um repositório Git ativo por sessão
  - Repositório local criado automaticamente no workspace
  - Conexão remota opcional (GitHub/GitLab)
- **Validações**:
  - Verificar se Git está disponível no sistema
  - Validar URL do repositório remoto
  - Testar credenciais antes de configurar

### RN008 - Commits Automáticos
- **Descrição**: Regras para commits automáticos
- **Regras**:
  - Commit automático após cada salvamento
  - Mensagem padrão: "Auto-save: YYYY-MM-DD HH:mm:ss"
  - Commit apenas se há mudanças
- **Exceções**:
  - Não fazer commit se repositório não está configurado
  - Não fazer commit se não há conexão com remoto
- **Validações**:
  - Verificar se commit foi bem-sucedido
  - Rollback em caso de erro

### RN009 - Operações Git
- **Descrição**: Regras para operações Git básicas
- **Regras**:
  - `git init`: Criar repositório local automaticamente
  - `git add`: Adicionar todos os arquivos modificados
  - `git commit`: Commit com timestamp automático
  - `git push`: Push manual via botão
- **Restrições**:
  - Não fazer push se não há commits pendentes
  - Não fazer push se credenciais são inválidas
  - Não fazer push se repositório remoto não existe

---

## 🔄 Sincronização

### RN010 - Status de Sincronização
- **Descrição**: Indicadores visuais de status
- **Regras**:
  - **Verde**: Sincronizado com remoto
  - **Amarelo**: Pendente sincronização
  - **Vermelho**: Erro de sincronização
  - **Cinza**: Offline
  - **Spinner**: Processando
- **Validações**:
  - Atualizar status em tempo real
  - Verificar conectividade antes de sincronizar

### RN011 - Sincronização Manual
- **Descrição**: Regras para sincronização manual
- **Regras**:
  - Botão de sincronização disponível sempre
  - Sincronização só ocorre com conexão ativa
  - Timeout de 30 segundos para operações
- **Exceções**:
  - Não sincronizar se não há repositório configurado
  - Não sincronizar se não há mudanças locais
- **Validações**:
  - Verificar conflitos antes de push
  - Notificar usuário sobre conflitos

### RN012 - Funcionalidade Offline
- **Descrição**: Comportamento offline
- **Regras**:
  - Funcionar offline para criação e edição
  - Salvar localmente sem sincronização
  - Sincronizar quando conexão for restaurada
- **Restrições**:
  - Não tentar sincronizar quando offline
  - Manter fila de operações pendentes

---

## 🎨 Interface e UX

### RN013 - Atalhos de Teclado
- **Descrição**: Atalhos globais da aplicação
- **Regras**:
  - Ctrl+N: Nova nota
  - Ctrl+S: Salvar (feedback visual)
  - Ctrl+K: Abrir busca
  - Ctrl+Shift+S: Sincronizar
  - Ctrl+Shift+N: Nova pasta
- **Validações**:
  - Verificar conflitos com sistema operacional
  - Aplicar atalhos apenas quando apropriado

### RN014 - Feedback Visual
- **Descrição**: Indicadores de status e progresso
- **Regras**:
  - Mostrar indicador de salvamento durante auto-save
  - Mostrar progresso durante sincronização
  - Notificar erros com toast
  - Confirmar ações destrutivas
- **Restrições**:
  - Não bloquear interface durante operações
  - Timeout de 5 segundos para operações

### RN015 - Responsividade
- **Descrição**: Comportamento em diferentes tamanhos
- **Regras**:
  - Sidebar colapsável em telas pequenas
  - Preview ocultável em telas muito pequenas
  - Interface adaptável a diferentes resoluções
- **Validações**:
  - Testar em resoluções mínimas: 1024x768
  - Manter funcionalidade em modo mobile

---

## 🔒 Segurança

### RN016 - Validação de Entrada
- **Descrição**: Sanitização de dados de entrada
- **Regras**:
  - Sanitizar nomes de arquivos
  - Validar URLs de repositórios
  - Escapar caracteres especiais em Markdown
- **Restrições**:
  - Não permitir injeção de código
  - Não permitir path traversal
  - Validar tamanho de entrada

### RN017 - Armazenamento de Credenciais
- **Descrição**: Segurança de credenciais Git
- **Regras**:
  - Armazenar tokens de forma segura
  - Não logar credenciais
  - Criptografar dados sensíveis
- **Validações**:
  - Verificar validade de tokens
  - Renovar tokens expirados

### RN018 - Permissões de Arquivo
- **Descrição**: Controle de acesso a arquivos
- **Regras**:
  - Verificar permissões antes de operações
  - Não sobrescrever arquivos sem confirmação
  - Manter backup de arquivos críticos
- **Validações**:
  - Testar permissões de escrita
  - Verificar espaço em disco disponível

---

## 📊 Cálculos e Fórmulas

### RN019 - Cálculo de Tamanho de Arquivo
```
Tamanho em KB = (conteúdo.length * 2) / 1024
Tamanho em MB = Tamanho em KB / 1024
```

### RN020 - Cálculo de Tempo de Auto-Save
```
Tempo de inatividade = Data atual - Última digitação
Auto-save = Tempo de inatividade >= 2000ms
```

### RN021 - Cálculo de Status de Sincronização
```
Status = {
  'synced': Último commit === Último push,
  'syncing': Operação Git em andamento,
  'error': Erro na última operação Git,
  'offline': Sem conexão com internet
}
```

---

## 🚨 Exceções e Tratamento de Erros

### RN022 - Tratamento de Erros de I/O
- **Descrição**: Como lidar com erros de arquivo
- **Regras**:
  - Tentar 3 vezes antes de falhar
  - Notificar usuário sobre erro
  - Manter backup local
- **Ações**:
  - Log detalhado do erro
  - Sugerir soluções ao usuário

### RN023 - Conflitos de Merge
- **Descrição**: Resolução de conflitos Git
- **Regras**:
  - Detectar conflitos automaticamente
  - Notificar usuário sobre conflitos
  - Manter versão local como padrão
- **Ações**:
  - Mostrar diff dos conflitos
  - Permitir escolha manual

### RN024 - Falhas de Rede
- **Descrição**: Comportamento em falhas de rede
- **Regras**:
  - Continuar funcionando offline
  - Tentar reconectar automaticamente
  - Manter fila de operações
- **Ações**:
  - Notificar sobre status offline
  - Sincronizar quando reconectar

---

**Documento aprovado para implementação**  
**Responsável**: João Moraes  
**Data**: Janeiro 2025 