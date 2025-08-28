import React, { useState, useCallback, useEffect } from 'react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { 
  Save, 
  FileText, 
  GitBranch,
  RotateCcw,
  Maximize2,
  Minimize2
} from 'lucide-react'
import { StatusIndicator } from './StatusIndicator'
import { useGit } from '@/hooks/useGit'

interface EditorProps {
  fileName?: string
  content?: string
  onChange?: (content: string) => void
  onSave?: () => void
  onSync?: () => void
  className?: string
}

export function Editor({
  fileName = 'Untitled',
  content = '',
  onChange,
  onSave,
  onSync,
  className
}: EditorProps) {
  const { syncStatus } = useGit()
  const [localContent, setLocalContent] = useState(content)
  const [isPreviewMode, setIsPreviewMode] = useState(false)
  const [saveTimeout, setSaveTimeout] = useState<NodeJS.Timeout>()
  const [lastSaved, setLastSaved] = useState<Date>()

  // Auto-save functionality
  const handleContentChange = useCallback((newContent: string) => {
    setLocalContent(newContent)
    onChange?.(newContent)
    
    // Clear existing timeout
    if (saveTimeout) {
      clearTimeout(saveTimeout)
    }
    
    // Set new auto-save timeout (2 seconds)
    const timeout = setTimeout(async () => {
      try {
        await onSave?.()
        setLastSaved(new Date())
      } catch (error) {
        console.error('Erro no auto-save:', error)
      }
    }, 2000)
    
    setSaveTimeout(timeout)
  }, [onChange, onSave, saveTimeout])

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey) {
        switch (e.key) {
          case 's':
            e.preventDefault()
            onSave?.()
            setLastSaved(new Date())
            break
          case 'n':
            e.preventDefault()
            // New file - would be handled by parent
            break
          case 'b':
            if (e.shiftKey) {
              e.preventDefault()
              // Bold text
              insertFormatting('**', '**')
            }
            break
          case 'i':
            if (e.shiftKey) {
              e.preventDefault()
              // Italic text
              insertFormatting('*', '*')
            }
            break
          case 'k':
            if (e.shiftKey) {
              e.preventDefault()
              // Link
              insertFormatting('[', '](url)')
            }
            break
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onSave])

  const insertFormatting = (before: string, after: string) => {
    const textarea = document.querySelector('textarea') as HTMLTextAreaElement
    if (!textarea) return

    const start = textarea.selectionStart
    const end = textarea.selectionEnd
    const selectedText = localContent.substring(start, end)
    const newContent = 
      localContent.substring(0, start) + 
      before + selectedText + after + 
      localContent.substring(end)
    
    handleContentChange(newContent)
    
    // Reset cursor position
    setTimeout(() => {
      textarea.selectionStart = start + before.length
      textarea.selectionEnd = end + before.length
      textarea.focus()
    }, 0)
  }

  // Simple markdown to HTML conversion for preview
  const renderMarkdown = (md: string) => {
    return md
      .replace(/^# (.*$)/gim, '<h1>$1</h1>')
      .replace(/^## (.*$)/gim, '<h2>$1</h2>')
      .replace(/^### (.*$)/gim, '<h3>$1</h3>')
      .replace(/\*\*(.*)\*\*/gim, '<strong>$1</strong>')
      .replace(/\*(.*)\*/gim, '<em>$1</em>')
      .replace(/!\[([^\]]*)\]\(([^\)]*)\)/gim, '<img alt="$1" src="$2" />')
      .replace(/\[([^\]]*)\]\(([^\)]*)\)/gim, '<a href="$2">$1</a>')
      .replace(/\n/gim, '<br>')
  }

  return (
    <div className={cn('flex flex-col h-full bg-surface', className)}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-editor-border bg-surface-secondary">
        <div className="flex items-center gap-3">
          <FileText className="h-5 w-5 text-muted-foreground" />
          <span className="font-medium text-foreground">{fileName}</span>
          <StatusIndicator status={syncStatus} showText />
        </div>

        <div className="flex items-center gap-2">
          {lastSaved && (
            <span className="text-xs text-muted-foreground">
              Salvo {lastSaved.toLocaleTimeString()}
            </span>
          )}
          
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsPreviewMode(!isPreviewMode)}
          >
            {isPreviewMode ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
            {isPreviewMode ? 'Editor' : 'Preview'}
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={onSave}
          >
            <Save className="h-4 w-4 mr-2" />
            Salvar
          </Button>

          <Button
            variant="default"
            size="sm"
            onClick={onSync}
            disabled={syncStatus === 'syncing'}
          >
            <GitBranch className="h-4 w-4 mr-2" />
            Sincronizar
          </Button>
        </div>
      </div>

      {/* Editor Content */}
      <div className="flex-1 flex">
        {/* Editor Panel */}
        {!isPreviewMode && (
          <div className="flex-1 flex flex-col">
            <div className="p-4 border-b border-editor-border bg-surface-secondary">
              <div className="flex gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => insertFormatting('**', '**')}
                  className="text-xs"
                >
                  <strong>B</strong>
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => insertFormatting('*', '*')}
                  className="text-xs"
                >
                  <em>I</em>
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => insertFormatting('[', '](url)')}
                  className="text-xs"
                >
                  Link
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => insertFormatting('# ', '')}
                  className="text-xs"
                >
                  H1
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => insertFormatting('## ', '')}
                  className="text-xs"
                >
                  H2
                </Button>
              </div>
            </div>
            
            <textarea
              value={localContent}
              onChange={(e) => handleContentChange(e.target.value)}
              placeholder="Comece a escrever sua nota em Markdown..."
              className="flex-1 p-6 bg-editor-bg text-foreground font-mono text-sm resize-none border-none outline-none focus:ring-0"
              style={{ fontFamily: 'ui-monospace, SFMono-Regular, "SF Mono", Monaco, Consolas, "Liberation Mono", "Courier New", monospace' }}
            />
          </div>
        )}

        {/* Preview Panel */}
        {isPreviewMode && (
          <div className="flex-1 bg-surface-secondary border-l border-editor-border">
            <div className="p-4 border-b border-editor-border">
              <h3 className="text-sm font-medium text-muted-foreground">Preview</h3>
            </div>
            <div 
              className="p-6 prose prose-sm max-w-none overflow-y-auto h-full"
              dangerouslySetInnerHTML={{ __html: renderMarkdown(localContent) }}
            />
          </div>
        )}

        {/* Split View */}
        {!isPreviewMode && (
          <div className="flex-1 bg-surface-secondary border-l border-editor-border">
            <div className="p-4 border-b border-editor-border">
              <h3 className="text-sm font-medium text-muted-foreground">Preview</h3>
            </div>
            <div 
              className="p-6 prose prose-sm max-w-none overflow-y-auto h-full"
              dangerouslySetInnerHTML={{ __html: renderMarkdown(localContent) }}
            />
          </div>
        )}
      </div>
    </div>
  )
}