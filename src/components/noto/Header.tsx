import React from 'react'
import { cn } from '@/lib/utils'
import { Search, RefreshCw, Settings, Moon, Sun } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useTheme } from './ThemeProvider'

export type GitStatus = 'synced' | 'syncing' | 'pending' | 'error' | 'offline'

interface HeaderProps {
  searchQuery: string
  onSearchChange: (query: string) => void
  gitStatus: GitStatus
  onSync: () => void
  onOpenSettings: () => void
}

const statusConfig = {
  synced: {
    color: 'text-status-synced',
    text: 'Synced'
  },
  syncing: {
    color: 'text-status-syncing',
    text: 'Syncing...'
  },
  pending: {
    color: 'text-status-pending',
    text: 'Pending'
  },
  error: {
    color: 'text-status-error',
    text: 'Error'
  },
  offline: {
    color: 'text-status-offline',
    text: 'Offline'
  }
}

export function Header({ 
  searchQuery, 
  onSearchChange, 
  gitStatus, 
  onSync, 
  onOpenSettings 
}: HeaderProps) {
  const { theme, toggleTheme } = useTheme()
  const statusInfo = statusConfig[gitStatus]

  return (
    <div className="h-16 bg-header-bg border-b border-header-bg flex items-center justify-between px-6">
      {/* Logo */}
      <div className="flex items-center">
        <h1 className="text-xl font-semibold text-header-foreground">Noto</h1>
        <span className="ml-3 text-sm text-header-foreground/70">
          Organize your thoughts, sync with GitHub
        </span>
      </div>

      {/* Search */}
      <div className="flex-1 max-w-md mx-8">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-header-foreground/60" />
          <Input
            placeholder="Search notes..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-10 bg-header-foreground/10 border-header-foreground/20 text-header-foreground placeholder:text-header-foreground/60 focus:bg-header-foreground/15"
          />
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-3">
        {/* Git Status */}
        <div className="flex items-center gap-2">
          <div className={cn('w-2 h-2 rounded-full', {
            'bg-status-synced': gitStatus === 'synced',
            'bg-status-syncing animate-pulse': gitStatus === 'syncing',
            'bg-status-pending': gitStatus === 'pending',
            'bg-status-error': gitStatus === 'error',
            'bg-status-offline': gitStatus === 'offline'
          })} />
          <span className={cn('text-sm font-medium', statusInfo.color)}>
            {statusInfo.text}
          </span>
        </div>

        {/* Sync Button */}
        <Button
          variant="outline"
          size="sm"
          onClick={onSync}
          disabled={gitStatus === 'syncing' || gitStatus === 'offline'}
          className="bg-header-foreground/10 border-header-foreground/20 text-header-foreground hover:bg-header-foreground/15"
        >
          <RefreshCw className={cn('h-4 w-4 mr-2', {
            'animate-spin': gitStatus === 'syncing'
          })} />
          Sync
        </Button>

        {/* Theme Toggle */}
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleTheme}
          className="text-header-foreground hover:bg-header-foreground/10"
        >
          {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
        </Button>

        {/* Settings */}
        <Button
          variant="ghost"
          size="icon"
          onClick={onOpenSettings}
          className="text-header-foreground hover:bg-header-foreground/10"
        >
          <Settings className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}