import React, { useState } from 'react'
import { cn } from '@/lib/utils'
import { ChevronRight, Folder, FolderOpen, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'

export interface FolderNode {
  id: string
  name: string
  children?: FolderNode[]
  level: number
}

interface FoldersSidebarProps {
  folders: FolderNode[]
  selectedFolder?: string
  onFolderSelect: (folderId: string) => void
  onCreateFolder: () => void
}

function FolderItem({ 
  folder, 
  selectedFolder, 
  onFolderSelect 
}: { 
  folder: FolderNode
  selectedFolder?: string
  onFolderSelect: (folderId: string) => void
}) {
  const [expanded, setExpanded] = useState(true)
  const isSelected = selectedFolder === folder.id
  const hasChildren = folder.children && folder.children.length > 0

  return (
    <div>
      <div 
        className={cn(
          'flex items-center gap-2 px-3 py-2 cursor-pointer rounded text-sm transition-colors',
          'hover:bg-sidebar-hover',
          isSelected && 'bg-sidebar-selected text-sidebar-selected-text font-medium'
        )}
        style={{ paddingLeft: `${12 + folder.level * 16}px` }}
        onClick={() => {
          onFolderSelect(folder.id)
          if (hasChildren) {
            setExpanded(!expanded)
          }
        }}
      >
        {hasChildren && (
          <ChevronRight 
            className={cn(
              'h-4 w-4 transition-transform text-sidebar-foreground/60',
              expanded && 'rotate-90'
            )} 
          />
        )}
        
        {expanded && hasChildren ? (
          <FolderOpen className="h-4 w-4 text-sidebar-foreground/80" />
        ) : (
          <Folder className="h-4 w-4 text-sidebar-foreground/80" />
        )}
        
        <span className="flex-1 truncate">
          {folder.name}
        </span>
      </div>

      {hasChildren && expanded && (
        <div>
          {folder.children?.map((child) => (
            <FolderItem
              key={child.id}
              folder={child}
              selectedFolder={selectedFolder}
              onFolderSelect={onFolderSelect}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export function FoldersSidebar({
  folders,
  selectedFolder,
  onFolderSelect,
  onCreateFolder
}: FoldersSidebarProps) {
  return (
    <div className="w-72 bg-sidebar-bg border-r border-border flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-medium text-sidebar-foreground uppercase tracking-wide">
            Folders
          </h2>
          <Button
            variant="ghost"
            size="icon"
            onClick={onCreateFolder}
            className="h-6 w-6 text-sidebar-foreground hover:bg-sidebar-hover"
          >
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Folders Tree */}
      <div className="flex-1 overflow-y-auto py-2">
        {folders.map((folder) => (
          <FolderItem
            key={folder.id}
            folder={folder}
            selectedFolder={selectedFolder}
            onFolderSelect={onFolderSelect}
          />
        ))}
      </div>
    </div>
  )
}