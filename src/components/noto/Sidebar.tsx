import React, { useState } from 'react'
import { cn } from '@/lib/utils'
import { 
  ChevronRight, 
  FileText, 
  Folder, 
  FolderOpen, 
  Plus,
  Search,
  Settings,
  Moon,
  Sun
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { StatusIndicator, type SyncStatus } from './StatusIndicator'
import { useTheme } from './ThemeProvider'

export interface FileNode {
  id: string
  name: string
  type: 'file' | 'folder'
  children?: FileNode[]
  path: string
  status?: SyncStatus
  modified?: Date
}

interface SidebarProps {
  files: FileNode[]
  activeFile?: string
  onFileSelect: (file: FileNode) => void
  onCreateFile: () => void
  onCreateFolder: () => void
  onGitConfig: () => void
  collapsed?: boolean
  onToggleCollapse?: () => void
}

function FileTreeItem({ 
  node, 
  level = 0, 
  activeFile, 
  onFileSelect 
}: { 
  node: FileNode
  level?: number
  activeFile?: string
  onFileSelect: (file: FileNode) => void
}) {
  const [expanded, setExpanded] = useState(true)
  const isActive = activeFile === node.id
  const hasChildren = node.children && node.children.length > 0

  return (
    <div>
      <div 
        className={cn(
          'flex items-center gap-2 px-3 py-2 cursor-pointer rounded-md transition-colors',
          'hover:bg-sidebar-hover',
          isActive && 'bg-sidebar-active text-primary-foreground',
          level > 0 && 'ml-4'
        )}
        style={{ paddingLeft: `${12 + level * 16}px` }}
        onClick={() => {
          if (node.type === 'folder') {
            setExpanded(!expanded)
          } else {
            onFileSelect(node)
          }
        }}
      >
        {node.type === 'folder' && hasChildren && (
          <ChevronRight 
            className={cn(
              'h-4 w-4 transition-transform',
              expanded && 'rotate-90'
            )} 
          />
        )}
        
        {node.type === 'folder' ? (
          expanded ? (
            <FolderOpen className="h-4 w-4 text-sidebar-foreground/80" />
          ) : (
            <Folder className="h-4 w-4 text-sidebar-foreground/80" />
          )
        ) : (
          <FileText className="h-4 w-4 text-sidebar-foreground/80" />
        )}
        
        <span className="flex-1 text-sm font-medium truncate">
          {node.name}
        </span>

        {node.type === 'file' && node.status && (
          <StatusIndicator status={node.status} />
        )}
      </div>

      {node.type === 'folder' && expanded && hasChildren && (
        <div>
          {node.children?.map((child) => (
            <FileTreeItem
              key={child.id}
              node={child}
              level={level + 1}
              activeFile={activeFile}
              onFileSelect={onFileSelect}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export function Sidebar({
  files,
  activeFile,
  onFileSelect,
  onCreateFile,
  onCreateFolder,
  onGitConfig,
  collapsed = false
}: SidebarProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const { theme, toggleTheme } = useTheme()

  const filteredFiles = files.filter(file => 
    file.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  if (collapsed) {
    return (
      <div className="w-14 bg-gradient-sidebar border-r border-sidebar-hover/50 flex flex-col items-center py-4 gap-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={onCreateFile}
          className="text-sidebar-foreground hover:bg-sidebar-hover"
        >
          <Plus className="h-4 w-4" />
        </Button>
        
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleTheme}
          className="text-sidebar-foreground hover:bg-sidebar-hover"
        >
          {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
        </Button>
      </div>
    )
  }

  return (
    <div className="w-80 bg-gradient-sidebar border-r border-sidebar-hover/50 flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-sidebar-hover/50">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-xl font-bold text-sidebar-foreground">Noto</h1>
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            className="text-sidebar-foreground hover:bg-sidebar-hover"
          >
            {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </Button>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-sidebar-foreground/60" />
          <Input
            placeholder="Buscar notas..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-sidebar-hover/30 border-sidebar-hover text-sidebar-foreground placeholder:text-sidebar-foreground/60"
          />
        </div>
      </div>

      {/* Actions */}
      <div className="p-4 border-b border-sidebar-hover/50">
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={onCreateFile}
            className="flex-1 bg-transparent border-sidebar-hover text-sidebar-foreground hover:bg-sidebar-hover"
          >
            <Plus className="h-4 w-4 mr-2" />
            Nova Nota
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={onCreateFolder}
            className="bg-transparent border-sidebar-hover text-sidebar-foreground hover:bg-sidebar-hover"
          >
            <Folder className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* File Tree */}
      <div className="flex-1 overflow-y-auto py-2">
        {filteredFiles.map((file) => (
          <FileTreeItem
            key={file.id}
            node={file}
            activeFile={activeFile}
            onFileSelect={onFileSelect}
          />
        ))}
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-sidebar-hover/50">
        <Button
          variant="ghost"
          size="sm"
          onClick={onGitConfig}
          className="w-full justify-start text-sidebar-foreground hover:bg-sidebar-hover"
        >
          <Settings className="h-4 w-4 mr-2" />
          Configuração Git
        </Button>
      </div>
    </div>
  )
}