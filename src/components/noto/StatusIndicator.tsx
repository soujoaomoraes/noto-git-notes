import React from 'react'
import { cn } from '@/lib/utils'
import { Loader2, Wifi, WifiOff, Check, AlertTriangle, X } from 'lucide-react'

export type SyncStatus = 'synced' | 'syncing' | 'error' | 'offline' | 'modified'

interface StatusIndicatorProps {
  status: SyncStatus
  className?: string
  showText?: boolean
}

const statusConfig = {
  synced: {
    icon: Check,
    color: 'text-status-success',
    bgColor: 'bg-status-success-bg',
    text: 'Sincronizado',
    animate: false
  },
  syncing: {
    icon: Loader2,
    color: 'text-status-sync',
    bgColor: 'bg-accent',
    text: 'Sincronizando...',
    animate: true
  },
  error: {
    icon: X,
    color: 'text-status-error',
    bgColor: 'bg-status-error-bg',
    text: 'Erro na sincronização',
    animate: false
  },
  offline: {
    icon: WifiOff,
    color: 'text-status-offline',
    bgColor: 'bg-muted',
    text: 'Offline',
    animate: false
  },
  modified: {
    icon: AlertTriangle,
    color: 'text-status-warning',
    bgColor: 'bg-status-warning-bg',
    text: 'Modificado',
    animate: false
  }
}

export function StatusIndicator({ status, className, showText = false }: StatusIndicatorProps) {
  const config = statusConfig[status]
  const Icon = config.icon

  return (
    <div className={cn(
      'flex items-center gap-2 px-2 py-1 rounded-md text-xs font-medium',
      config.bgColor,
      className
    )}>
      <Icon 
        className={cn(
          'h-3 w-3',
          config.color,
          config.animate && 'animate-spin'
        )} 
      />
      {showText && (
        <span className={config.color}>
          {config.text}
        </span>
      )}
    </div>
  )
}