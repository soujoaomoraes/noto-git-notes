import React, { useState, useEffect } from 'react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { 
  Bold, 
  Italic, 
  Link, 
  List, 
  ListOrdered, 
  Code, 
  Quote,
  Heading1,
  Heading2,
  Heading3
} from 'lucide-react'

interface EditorPanelProps {
  note?: {
    id: string
    title: string
    content: string
  }
  onContentChange?: (content: string) => void
  onTitleChange?: (title: string) => void
}

export function EditorPanel({ note, onContentChange, onTitleChange }: EditorPanelProps) {
  const [content, setContent] = useState(note?.content || '')
  const [title, setTitle] = useState(note?.title || '')

  useEffect(() => {
    setContent(note?.content || '')
    setTitle(note?.title || '')
  }, [note])

  const handleContentChange = (newContent: string) => {
    setContent(newContent)
    onContentChange?.(newContent)
  }

  const handleTitleChange = (newTitle: string) => {
    setTitle(newTitle)
    onTitleChange?.(newTitle)
  }

  const insertText = (before: string, after: string = '') => {
    const textarea = document.querySelector('textarea') as HTMLTextAreaElement
    if (!textarea) return

    const start = textarea.selectionStart
    const end = textarea.selectionEnd
    const selectedText = content.substring(start, end)
    const newContent = 
      content.substring(0, start) + 
      before + selectedText + after + 
      content.substring(end)
    
    handleContentChange(newContent)
    
    setTimeout(() => {
      textarea.focus()
      textarea.selectionStart = start + before.length
      textarea.selectionEnd = end + before.length
    }, 0)
  }

  // Simple markdown to HTML conversion for preview
  const renderMarkdown = (md: string) => {
    if (!md) return '<p class="text-muted-foreground">Start writing your note...</p>'
    
    return md
      .replace(/^### (.*$)/gim, '<h3 class="text-lg font-semibold mb-3 mt-6">$1</h3>')
      .replace(/^## (.*$)/gim, '<h2 class="text-xl font-semibold mb-4 mt-6">$1</h2>')
      .replace(/^# (.*$)/gim, '<h1 class="text-2xl font-bold mb-4 mt-6">$1</h1>')
      .replace(/\*\*(.*?)\*\*/gim, '<strong class="font-semibold">$1</strong>')
      .replace(/\*(.*?)\*/gim, '<em class="italic">$1</em>')
      .replace(/!\[([^\]]*)\]\(([^\)]*)\)/gim, '<img alt="$1" src="$2" class="max-w-full rounded-md my-4" />')
      .replace(/\[([^\]]*)\]\(([^\)]*)\)/gim, '<a href="$2" class="text-primary hover:underline">$1</a>')
      .replace(/`([^`]*)`/gim, '<code class="bg-muted px-1.5 py-0.5 rounded text-sm font-mono">$1</code>')
      .replace(/^> (.*$)/gim, '<blockquote class="border-l-4 border-border pl-4 italic text-muted-foreground my-4">$1</blockquote>')
      .replace(/^- (.*$)/gim, '<li class="ml-4">$1</li>')
      .replace(/(<li.*<\/li>)/gim, '<ul class="list-disc list-inside space-y-1 my-4">$1</ul>')
      .replace(/^\d+\. (.*$)/gim, '<li class="ml-4">$1</li>')
      .replace(/\n\n/gim, '</p><p class="mb-4">')
      .replace(/\n/gim, '<br>')
      .replace(/^(?!<[h|u|b|p])(.+)/gim, '<p class="mb-4">$1</p>')
  }

  if (!note) {
    return (
      <div className="flex-1 flex items-center justify-center bg-editor-bg">
        <div className="text-center">
          <div className="w-16 h-16 bg-muted rounded-lg flex items-center justify-center mx-auto mb-4">
            <Code className="h-8 w-8 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-medium text-foreground mb-2">
            Select a note to start editing
          </h3>
          <p className="text-muted-foreground">
            Choose a note from the sidebar or create a new one
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex-1 flex flex-col bg-editor-bg">
      {/* Header */}
      <div className="p-4 border-b border-editor-border">
        <input
          type="text"
          value={title}
          onChange={(e) => handleTitleChange(e.target.value)}
          className="text-lg font-semibold bg-transparent border-none outline-none w-full text-foreground placeholder:text-muted-foreground"
          placeholder="Untitled"
        />
        <p className="text-xs text-muted-foreground mt-1">
          Last edited: 5 minutes ago
        </p>
      </div>

      {/* Toolbar */}
      <div className="p-3 border-b border-editor-border bg-editor-toolbar">
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => insertText('**', '**')}
            className="h-8 w-8 p-0"
          >
            <Bold className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => insertText('*', '*')}
            className="h-8 w-8 p-0"
          >
            <Italic className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => insertText('[', '](url)')}
            className="h-8 w-8 p-0"
          >
            <Link className="h-4 w-4" />
          </Button>
          
          <div className="w-px h-6 bg-border mx-2" />
          
          <Button
            variant="ghost"
            size="sm"
            onClick={() => insertText('# ', '')}
            className="h-8 w-8 p-0"
          >
            <Heading1 className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => insertText('## ', '')}
            className="h-8 w-8 p-0"
          >
            <Heading2 className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => insertText('### ', '')}
            className="h-8 w-8 p-0"
          >
            <Heading3 className="h-4 w-4" />
          </Button>
          
          <div className="w-px h-6 bg-border mx-2" />
          
          <Button
            variant="ghost"
            size="sm"
            onClick={() => insertText('- ', '')}
            className="h-8 w-8 p-0"
          >
            <List className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => insertText('1. ', '')}
            className="h-8 w-8 p-0"
          >
            <ListOrdered className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => insertText('`', '`')}
            className="h-8 w-8 p-0"
          >
            <Code className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => insertText('> ', '')}
            className="h-8 w-8 p-0"
          >
            <Quote className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Editor Split View */}
      <div className="flex-1 flex">
        {/* Markdown Editor */}
        <div className="flex-1 flex flex-col border-r border-editor-border">
          <textarea
            value={content}
            onChange={(e) => handleContentChange(e.target.value)}
            placeholder="Start writing your note in Markdown..."
            className="flex-1 p-6 bg-transparent border-none outline-none resize-none font-mono text-sm text-foreground placeholder:text-muted-foreground leading-relaxed"
            style={{ 
              fontFamily: 'ui-monospace, SFMono-Regular, "SF Mono", Monaco, Consolas, "Liberation Mono", "Courier New", monospace'
            }}
          />
        </div>

        {/* Preview */}
        <div className="flex-1 flex flex-col">
          <div className="p-4 border-b border-editor-border bg-editor-toolbar">
            <h3 className="text-sm font-medium text-foreground">Preview (updates in real-time)</h3>
          </div>
          <div 
            className="flex-1 p-6 overflow-y-auto prose prose-sm max-w-none"
            dangerouslySetInnerHTML={{ __html: renderMarkdown(content) }}
          />
        </div>
      </div>
    </div>
  )
}