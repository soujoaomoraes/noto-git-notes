import React, { useState, useEffect } from 'react'
import { cn } from '@/lib/utils'
import {
  Dialog,
  DialogContent,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Search, FileText, Clock, ArrowRight } from 'lucide-react'
import type { FileNode } from './Sidebar'

interface SearchResult {
  file: FileNode
  matchedContent: string
  lastModified: Date
}

interface SearchModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  files: FileNode[]
  onFileSelect: (file: FileNode) => void
}

export function SearchModal({ open, onOpenChange, files, onFileSelect }: SearchModalProps) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<SearchResult[]>([])
  const [selectedIndex, setSelectedIndex] = useState(0)

  // Mock search implementation
  useEffect(() => {
    if (!query.trim()) {
      setResults([])
      return
    }

    const searchResults: SearchResult[] = []
    
    const searchInFiles = (fileList: FileNode[]) => {
      fileList.forEach(file => {
        if (file.type === 'file') {
          if (file.name.toLowerCase().includes(query.toLowerCase())) {
            searchResults.push({
              file,
              matchedContent: `Conteúdo da nota que contém "${query}"...`,
              lastModified: file.modified || new Date()
            })
          }
        } else if (file.children) {
          searchInFiles(file.children)
        }
      })
    }

    searchInFiles(files)
    setResults(searchResults.slice(0, 10)) // Limit to 10 results
    setSelectedIndex(0)
  }, [query, files])

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!open) return

      switch (e.key) {
        case 'ArrowDown':
          e.preventDefault()
          setSelectedIndex(prev => Math.min(prev + 1, results.length - 1))
          break
        case 'ArrowUp':
          e.preventDefault()
          setSelectedIndex(prev => Math.max(prev - 1, 0))
          break
        case 'Enter':
          e.preventDefault()
          if (results[selectedIndex]) {
            handleSelectFile(results[selectedIndex].file)
          }
          break
        case 'Escape':
          e.preventDefault()
          onOpenChange(false)
          break
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [open, results, selectedIndex, onOpenChange])

  const handleSelectFile = (file: FileNode) => {
    onFileSelect(file)
    onOpenChange(false)
    setQuery('')
  }

  const formatDate = (date: Date) => {
    const now = new Date()
    const diff = now.getTime() - date.getTime()
    const days = Math.floor(diff / (1000 * 60 * 60 * 24))
    
    if (days === 0) return 'Hoje'
    if (days === 1) return 'Ontem'
    if (days < 7) return `${days} dias atrás`
    return date.toLocaleDateString('pt-BR')
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] p-0 gap-0">
        {/* Search Input */}
        <div className="flex items-center gap-3 p-4 border-b">
          <Search className="h-5 w-5 text-muted-foreground" />
          <Input
            placeholder="Buscar notas por título ou conteúdo..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="border-none shadow-none focus-visible:ring-0 text-base"
            autoFocus
          />
          <Badge variant="secondary" className="text-xs">
            {results.length} {results.length === 1 ? 'resultado' : 'resultados'}
          </Badge>
        </div>

        {/* Results */}
        <div className="max-h-[400px] overflow-y-auto">
          {query && results.length === 0 && (
            <div className="p-8 text-center text-muted-foreground">
              <Search className="h-8 w-8 mx-auto mb-3 opacity-50" />
              <p>Nenhuma nota encontrada para "{query}"</p>
            </div>
          )}

          {results.map((result, index) => (
            <div
              key={result.file.id}
              className={cn(
                'flex items-start gap-3 p-4 cursor-pointer transition-colors hover:bg-accent',
                selectedIndex === index && 'bg-accent'
              )}
              onClick={() => handleSelectFile(result.file)}
            >
              <FileText className="h-5 w-5 text-muted-foreground mt-0.5 flex-shrink-0" />
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-medium text-sm truncate">{result.file.name}</h4>
                  <Badge variant="outline" className="text-xs">
                    {result.file.path}
                  </Badge>
                </div>
                
                <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
                  {result.matchedContent}
                </p>
                
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {formatDate(result.lastModified)}
                  </div>
                </div>
              </div>

              {selectedIndex === index && (
                <ArrowRight className="h-4 w-4 text-primary flex-shrink-0 mt-1" />
              )}
            </div>
          ))}
        </div>

        {/* Footer */}
        {query && (
          <div className="p-3 border-t bg-muted/30 text-xs text-muted-foreground flex items-center justify-between">
            <span>Use ↑↓ para navegar, Enter para selecionar</span>
            <span>Esc para fechar</span>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}