import React from 'react'
import { cn } from '@/lib/utils'
import { FileText, Plus, Circle } from 'lucide-react'
import { Button } from '@/components/ui/button'

export interface Note {
  id: string
  title: string
  content: string
  lastModified: Date
  status: 'synced' | 'pending' | 'error'
}

interface NotesListProps {
  folderName?: string
  notes: Note[]
  selectedNote?: string
  onNoteSelect: (noteId: string) => void
  onCreateNote: () => void
}

function formatDate(date: Date): string {
  const now = new Date()
  const diff = now.getTime() - date.getTime()
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  
  if (days === 0) {
    const hours = Math.floor(diff / (1000 * 60 * 60))
    if (hours === 0) {
      const minutes = Math.floor(diff / (1000 * 60))
      return minutes < 1 ? 'Just now' : `${minutes} minutes ago`
    }
    return `${hours} hours ago`
  }
  if (days === 1) return 'Yesterday'
  if (days < 7) return `${days} days ago`
  return date.toLocaleDateString()
}

function getStatusColor(status: Note['status']): string {
  switch (status) {
    case 'synced':
      return 'text-status-synced'
    case 'pending':
      return 'text-status-pending'
    case 'error':
      return 'text-status-error'
    default:
      return 'text-status-offline'
  }
}

export function NotesList({
  folderName = 'All Notes',
  notes,
  selectedNote,
  onNoteSelect,
  onCreateNote
}: NotesListProps) {
  return (
    <div className="w-80 bg-notes-bg border-r border-notes-border flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-notes-border">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-medium text-foreground">
            Notes in {folderName}
          </h2>
          <Button
            variant="outline"
            size="sm"
            onClick={onCreateNote}
            className="h-8 px-3 text-xs"
          >
            <Plus className="h-3 w-3 mr-1" />
            New Note
          </Button>
        </div>
      </div>

      {/* Notes List */}
      <div className="flex-1 overflow-y-auto">
        {notes.length === 0 ? (
          <div className="p-6 text-center">
            <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
            <p className="text-sm text-muted-foreground mb-4">
              No notes in this folder
            </p>
            <Button variant="outline" size="sm" onClick={onCreateNote}>
              <Plus className="h-4 w-4 mr-2" />
              Create your first note
            </Button>
          </div>
        ) : (
          <div className="p-2 space-y-1">
            {notes.map((note) => {
              const isSelected = selectedNote === note.id
              const preview = note.content
                .replace(/^#+ /gm, '')
                .replace(/\*\*(.*?)\*\*/g, '$1')
                .replace(/\*(.*?)\*/g, '$1')
                .substring(0, 100)

              return (
                <div
                  key={note.id}
                  className={cn(
                    'p-3 rounded-md cursor-pointer transition-colors border',
                    isSelected
                      ? 'bg-notes-selected border-notes-selected-border'
                      : 'border-transparent hover:bg-accent'
                  )}
                  onClick={() => onNoteSelect(note.id)}
                >
                  <div className="flex items-start justify-between mb-2">
                    <h3 className={cn(
                      'font-medium text-sm truncate',
                      isSelected ? 'text-notes-selected-border' : 'text-foreground'
                    )}>
                      {note.title}
                    </h3>
                    <Circle className={cn(
                      'h-2 w-2 mt-1 ml-2 flex-shrink-0',
                      getStatusColor(note.status)
                    )} />
                  </div>
                  
                  <p className="text-xs text-muted-foreground mb-2 line-clamp-2">
                    {preview}...
                  </p>
                  
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>Last edited: {formatDate(note.lastModified)}</span>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}