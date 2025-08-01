# 🚨 Problema: Sincronização Git - Erro `spawn /bin/sh ENOENT`

**Data**: Agosto 2024  
**Status**: ❌ Não Resolvido  
**Prioridade**: CRÍTICA

## 🎯 Descrição do Problema

### Erro Atual
```
[Renderer 3]: Failed to add files to Git: spawn /bin/sh ENOENT
```

### Contexto
- ✅ **Configuração Git**: Funcionando
- ✅ **Teste de conexão**: Funcionando  
- ❌ **Sincronização**: Falhando com erro `ENOENT`

## 🔍 Análise Técnica

### Causa Provável
O erro `ENOENT` (Error NO ENTry) indica que o processo não consegue encontrar o shell `/bin/sh` no ambiente do Electron.

### Possíveis Causas
1. **WSL2 Environment**: O Electron pode não ter acesso ao shell correto
2. **PATH Configuration**: Variável PATH não configurada corretamente
3. **Shell Detection**: Electron não detecta o shell padrão
4. **Permission Issues**: Permissões insuficientes para executar comandos

### Logs Relevantes
```
[Renderer 1]: Sincronizando com Git...
[Renderer 3]: Failed to add files to Git: spawn /bin/sh ENOENT
```

## 🛠️ Soluções Propostas

### Solução 1: Configurar Shell Explicitamente
```javascript
// electron/main.js
const { spawn } = require('child_process');

// Usar shell específico
const gitCommand = spawn('git', ['add', '.'], {
  shell: '/bin/bash',  // ou detectar dinamicamente
  cwd: workspacePath
});
```

### Solução 2: Detectar Shell Dinamicamente
```javascript
// Detectar shell disponível
function getAvailableShell() {
  const shells = ['/bin/bash', '/bin/sh', '/usr/bin/bash', '/usr/bin/sh'];
  for (const shell of shells) {
    if (fs.existsSync(shell)) {
      return shell;
    }
  }
  return '/bin/sh'; // fallback
}
```

### Solução 3: Usar Process.spawn com Opções
```javascript
// Usar opções completas
const gitCommand = spawn('git', ['add', '.'], {
  shell: true,
  cwd: workspacePath,
  env: { ...process.env, PATH: process.env.PATH }
});
```

## 📋 Plano de Ação

### Fase 1: Investigação (2-4 horas)
- [ ] Verificar shell disponível no WSL2
- [ ] Testar execução de comandos simples
- [ ] Verificar variáveis de ambiente
- [ ] Analisar logs detalhados

### Fase 2: Implementação (2-4 horas)
- [ ] Implementar detecção de shell
- [ ] Adicionar fallbacks
- [ ] Testar diferentes configurações
- [ ] Validar funcionamento

### Fase 3: Testes (1-2 horas)
- [ ] Testar sincronização manual
- [ ] Testar commits automáticos
- [ ] Testar push/pull
- [ ] Validar em diferentes ambientes

## 🔧 Implementação Sugerida

### 1. Modificar GitService
```typescript
// src/services/GitService.ts
private async executeGitCommand(command: string[], cwd: string): Promise<GitResult> {
  try {
    // Detectar shell disponível
    const shell = this.getAvailableShell();
    
    const result = await window.electronAPI.executeCommand({
      command: 'git',
      args: command,
      cwd: cwd,
      shell: shell
    });
    
    return result;
  } catch (error) {
    console.error('Git command failed:', error);
    return { success: false, error: error.message };
  }
}

private getAvailableShell(): string {
  // Implementar detecção de shell
  return '/bin/bash'; // ou detectar dinamicamente
}
```

### 2. Modificar IPC Handler
```javascript
// electron/main.js
ipcMain.handle('git:execute-command', async (event, { command, args, cwd, shell }) => {
  try {
    const result = await new Promise((resolve, reject) => {
      const process = spawn(command, args, {
        shell: shell || '/bin/bash',
        cwd: cwd,
        env: { ...process.env }
      });
      
      let stdout = '';
      let stderr = '';
      
      process.stdout.on('data', (data) => {
        stdout += data.toString();
      });
      
      process.stderr.on('data', (data) => {
        stderr += data.toString();
      });
      
      process.on('close', (code) => {
        if (code === 0) {
          resolve({ success: true, output: stdout });
        } else {
          reject(new Error(stderr || `Command failed with code ${code}`));
        }
      });
    });
    
    return result;
  } catch (error) {
    return { success: false, error: error.message };
  }
});
```

## 📊 Métricas de Sucesso

### Critérios de Aceitação
- [ ] Sincronização manual funcionando
- [ ] Commits automáticos funcionando
- [ ] Push/pull funcionando
- [ ] Sem erros `ENOENT`
- [ ] Logs limpos e informativos

### Testes Necessários
- [ ] Teste em WSL2
- [ ] Teste em ambiente Linux nativo
- [ ] Teste com diferentes shells
- [ ] Teste com repositórios remotos

## 🚨 Riscos e Mitigações

### Riscos
- **Shell não disponível**: Implementar múltiplos fallbacks
- **Permissões**: Verificar permissões antes de executar
- **Performance**: Adicionar timeout para comandos longos

### Mitigações
- **Fallbacks múltiplos**: Tentar diferentes shells
- **Logging detalhado**: Para debug e troubleshooting
- **Tratamento de erros**: Graceful degradation

---

**Próxima atualização**: Após implementação da correção 