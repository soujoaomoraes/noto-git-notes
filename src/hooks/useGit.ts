import { useState, useEffect, useCallback } from 'react'
import { gitService } from '@/services/GitService'
import { GitStatus } from '@/types/electron'

export function useGit() {
  const [gitStatus, setGitStatus] = useState<GitStatus>({
    isRepository: false,
    hasChanges: false,
    stagedFiles: [],
    unstagedFiles: [],
    untrackedFiles: []
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [isInitialized, setIsInitialized] = useState(false)

  // Verificar status do Git
  const checkGitStatus = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      
      const status = await gitService.checkGitStatus()
      setGitStatus(status)
      setIsInitialized(status.isRepository)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao verificar status do Git')
      console.error('Error checking Git status:', err)
    } finally {
      setLoading(false)
    }
  }, [])

  // Inicializar repositório Git
  const initializeRepository = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      
      const success = await gitService.initializeRepository()
      if (success) {
        setIsInitialized(true)
        await checkGitStatus()
      }
      return success
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao inicializar repositório Git')
      console.error('Error initializing Git repository:', err)
      return false
    } finally {
      setLoading(false)
    }
  }, [checkGitStatus])

  // Fazer commit automático
  const autoCommit = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      
      const success = await gitService.autoCommit()
      if (success) {
        await checkGitStatus()
      }
      return success
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao fazer commit')
      console.error('Error auto-committing:', err)
      return false
    } finally {
      setLoading(false)
    }
  }, [checkGitStatus])

  // Sincronizar com repositório remoto
  const sync = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      
      const success = await gitService.sync()
      if (success) {
        await checkGitStatus()
      }
      return success
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao sincronizar')
      console.error('Error syncing:', err)
      return false
    } finally {
      setLoading(false)
    }
  }, [checkGitStatus])

  // Adicionar repositório remoto
  const addRemote = useCallback(async (name: string, url: string) => {
    try {
      setLoading(true)
      setError(null)
      
      const success = await gitService.addRemote(name, url)
      if (success) {
        await checkGitStatus()
      }
      return success
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao adicionar repositório remoto')
      console.error('Error adding remote:', err)
      return false
    } finally {
      setLoading(false)
    }
  }, [checkGitStatus])

  // Verificar se há mudanças
  const hasChanges = useCallback(async () => {
    try {
      const hasChanges = await gitService.hasChanges()
      return hasChanges
    } catch (err) {
      console.error('Error checking for changes:', err)
      return false
    }
  }, [])

  // Verificar se é um repositório
  const isRepository = useCallback(async () => {
    try {
      const isRepo = await gitService.isRepository()
      return isRepo
    } catch (err) {
      console.error('Error checking if repository:', err)
      return false
    }
  }, [])

  // Verificar status na inicialização
  useEffect(() => {
    checkGitStatus()
  }, [checkGitStatus])

  return {
    gitStatus,
    loading,
    error,
    isInitialized,
    checkGitStatus,
    initializeRepository,
    autoCommit,
    sync,
    addRemote,
    hasChanges,
    isRepository,
    clearError: () => setError(null)
  }
} 