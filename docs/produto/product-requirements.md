# Documento de Requisitos de Produto (PRD)

**Nome do Produto:** Noto  
**Responsável pelo Documento:** João Moraes  
**Versão:** 1.0  
**Última Atualização:** 22 de Julho de 2025

## 1. Visão Geral

### 1.1 Resumo
Noto é um aplicativo de anotações multiplataforma que permite aos usuários criar, editar e organizar notas em formato Markdown com integração direta ao GitHub. A plataforma oferece um editor integrado com preview em tempo real, organização por pastas e sincronização automática com repositórios Git, proporcionando controle total e versionamento das anotações.

### 1.2 Objetivos e Metas
- Criar um MVP funcional para criação e edição de notas em Markdown
- Implementar integração robusta com GitHub para backup e versionamento
- Oferecer uma interface elegante e intuitiva com foco em design
- Funcionar offline com sincronização posterior
- Estabelecer base para projeto open source
- Resolver a necessidade de centralizar todas as anotações em um único local

### 1.3 Métricas de Sucesso
- **Funcionalidade:** Criação e salvamento de notas com sucesso (100% das vezes)
- **Performance:** Tempo de sincronização com GitHub (< 3 segundos)
- **Confiabilidade:** Zero perda de dados/notas
- **Usabilidade:** Interface responsiva e intuitiva para edição Markdown

## 2. Personas de Usuário

### 2.1 Usuários Primários

**1. Desenvolvedor/Usuário Técnico (Usuário Principal)**
- **Necessidade:** Centralizar todas as anotações com controle de versão
- **Dor:** Falta de apps que integrem anotações com versionamento Git
- **Comportamento:** Prefere Markdown, valoriza backup automático e controle total

**2. Comunidade Open Source**
- **Necessidade:** Ferramenta de anotações personalizável e transparente
- **Dor:** Dependência de soluções proprietárias sem controle dos dados
- **Comportamento:** Contribui com código, documenta processos, compartilha conhecimento

## 3. Funcionalidades e Requisitos

### 3.1 Funcionalidades Principais

#### **Criação e Edição de Notas**

**MVP:**
- Editor Markdown integrado com split screen (código + preview)
- Preview renderizado em tempo real
- Organização por pastas/estrutura hierárquica
- Interface desktop elegante com foco em design

**Melhorias Futuras:**
- Tags para categorização
- Busca avançada no conteúdo
- Temas personalizáveis

#### **Integração Git/GitHub**

**MVP:**
- Git embarcado no aplicativo (sem necessidade de instalação externa)
- Configuração automática de repositório Git local
- Interface para conectar com GitHub/GitLab (credenciais/token)
- Criação automática de repositório remoto ou conexão com existente
- Botão manual para sincronização (commit e push automáticos)

**Melhorias Futuras:**
- Sincronização automática programada
- Histórico de versões visual (git log)
- Resolução de conflitos de merge

#### **Funcionalidade Offline**

**MVP:**
- Criação e edição offline
- Sincronização posterior quando conectado
- Armazenamento local das notas

**Melhorias Futuras:**
- Indicadores visuais de status de sincronização
- Queue de mudanças pendentes

#### **Organização e Navegação**

**MVP:**
- Lista de notas ordenada
- Estrutura de pastas básica
- Busca simples por título

**Melhorias Futuras:**
- Árvore de arquivos visual
- Busca full-text
- Favoritos e recentes

### 3.2 Requisitos Técnicos

#### **Plataforma**
- Aplicação desktop multiplataforma (Windows, Mac, Linux)
- Tecnologia sugerida: Electron ou similar
- Interface web responsiva

#### **Integração**
- Git embarcado no aplicativo (libgit2 ou similar)
- Suporte a repositórios via HTTPS/SSH
- Interface simplificada para configuração de credenciais

#### **Armazenamento**
- Armazenamento local para funcionamento offline
- Sincronização via Git com repositório remoto
- Backup automático das configurações locais

## 4. Requisitos Não-Funcionais

### 4.1 Performance
- Carregamento da aplicação em menos de 3 segundos
- Sincronização com GitHub em menos de 3 segundos
- Interface responsiva sem travamentos

### 4.2 Segurança
- Uso de SSH keys para autenticação Git (mais seguro)
- Armazenamento seguro das configurações de repositório
- Validação de certificados SSL/TLS para conexões HTTPS

### 4.3 Usabilidade
- Interface intuitiva sem necessidade de manual
- Feedback visual claro para todas as ações
- Design limpo e moderno

## 5. Cronograma e Marcos

### Fase 1 - MVP (Sem prazo definido)
- Interface básica de criação/edição
- Editor Markdown com preview
- Integração básica GitHub
- Funcionalidade offline

### Fase 2 - Melhorias
- Organização avançada
- Funcionalidades de busca
- Otimizações de performance

### Fase 3 - Open Source
- Documentação completa
- Guias de contribuição
- Release público

## 6. Riscos e Dependências

### 6.1 Riscos Técnicos
- **Baixo:** Complexidade de embarcamento do Git no aplicativo
- **Baixo:** Configuração inicial de credenciais do usuário
- **Médio:** Sincronização e resolução de conflitos

### 6.2 Dependências
- Bibliotecas Git nativas (libgit2)
- Conectividade para sincronização remota
- Credenciais válidas para GitHub/GitLab/etc.

## 7. Recursos Necessários

### 7.1 Equipe
- **Desenvolvedor:** João Moraes (desenvolvimento solo)
- **Design:** A ser definido ou templates existentes

### 7.2 Ferramentas e Tecnologias
- Ambiente de desenvolvimento (IDE)
- Conta GitHub para testes
- Ferramentas de build multiplataforma

## 8. Aprovações e Sign-offs

**Product Owner:** João Moraes ✅  
**Stakeholder Principal:** João Moraes ✅  

---

**Documento aprovado para início do desenvolvimento**  
**Data:** 22 de Julho de 2025