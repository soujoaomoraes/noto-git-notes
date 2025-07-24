import React, { useState, useEffect } from 'react'
import { Header, type GitStatus } from './Header'
import { FoldersSidebar, type FolderNode } from './FoldersSidebar'
import { NotesList, type Note } from './NotesList'
import { EditorPanel } from './EditorPanel'
import { GitConfigModal } from './GitConfigModal'
import { SearchModal } from './SearchModal'

// Mock data following the Figma design structure
const mockFolders: FolderNode[] = [
  {
    id: 'projects',
    name: 'Projects',
    level: 0,
    children: [
      {
        id: 'web-dev',
        name: 'Web Development',
        level: 1,
        children: [
          { id: 'react-components', name: 'React Components', level: 2 },
          { id: 'api-integration', name: 'API Integration', level: 2 }
        ]
      },
      { id: 'mobile-dev', name: 'Mobile Development', level: 1 }
    ]
  },
  {
    id: 'personal',
    name: 'Personal',
    level: 0
  },
  {
    id: 'work',
    name: 'Work',
    level: 0
  }
]

const mockNotes: Note[] = [
  {
    id: 'project-roadmap',
    title: 'Project Roadmap',
    content: `# Project Roadmap

## Phase 1: Research & Planning
- [x] Market analysis
- [x] Competitor research
- [x] Define MVP features
- [x] Create initial wireframes

## Phase 2: Design & Prototyping
- [ ] UI/UX design
- [ ] Interactive prototype
- [ ] User testing
- [ ] Design iterations

## Phase 3: Development
- [ ] Frontend setup
- [ ] Backend architecture
- [ ] Database design
- [ ] API development
- [ ] Core features implementation

## Phase 4: Testing & QA
- [ ] Unit testing
- [ ] Integration testing
- [ ] Performance testing
- [ ] Security audit

## Phase 5: Deployment & Launch
- [ ] Staging environment setup
- [ ] Production deployment
- [ ] Monitoring configuration`,
    lastModified: new Date('2024-01-15T10:25:00'),
    status: 'synced'
  },
  {
    id: 'meeting-notes',
    title: 'Meeting Notes',
    content: '# Team Meeting Notes\n\n## Action Items\n- Review project timeline\n- Update documentation',
    lastModified: new Date('2024-01-14T14:30:00'),
    status: 'pending'
  },
  {
    id: 'api-docs',
    title: 'API Documentation',
    content: '# API Documentation\n\n## Endpoints\n\n### Authentication\n- POST /auth/login\n- POST /auth/register',
    lastModified: new Date('2024-01-13T09:15:00'),
    status: 'error'
  }
]

export function NewNotoApp() {
  const [selectedFolder, setSelectedFolder] = useState('projects')
  const [selectedNote, setSelectedNote] = useState('project-roadmap')
  const [searchQuery, setSearchQuery] = useState('')
  const [gitStatus, setGitStatus] = useState<GitStatus>('synced')
  const [gitConfigOpen, setGitConfigOpen] = useState(false)
  const [searchModalOpen, setSearchModalOpen] = useState(false)
  const [notes, setNotes] = useState(mockNotes)

  // Find current note
  const currentNote = notes.find(note => note.id === selectedNote)

  // Get folder name for notes list
  const selectedFolderNode = findFolderById(mockFolders, selectedFolder)
  const folderName = selectedFolderNode?.name || 'All Notes'

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey) {
        switch (e.key) {
          case 'k':
            e.preventDefault()
            setSearchModalOpen(true)
            break
          case 'n':
            e.preventDefault()
            handleCreateNote()
            break
          case 's':
            if (e.shiftKey) {
              e.preventDefault()
              handleSync()
            }
            break
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  function findFolderById(folders: FolderNode[], id: string): FolderNode | null {
    for (const folder of folders) {
      if (folder.id === id) return folder
      if (folder.children) {
        const found = findFolderById(folder.children, id)
        if (found) return found
      }
    }
    return null
  }

  const handleSync = () => {
    if (gitStatus === 'offline') return
    
    setGitStatus('syncing')
    
    // Simulate sync process
    setTimeout(() => {
      const success = Math.random() > 0.2 // 80% success rate
      setGitStatus(success ? 'synced' : 'error')
    }, 2000)
  }

  const handleCreateNote = () => {
    const newNote: Note = {
      id: `note-${Date.now()}`,
      title: 'Untitled',
      content: '# New Note\n\nStart writing...',
      lastModified: new Date(),
      status: 'pending'
    }
    
    setNotes([newNote, ...notes])
    setSelectedNote(newNote.id)
  }

  const handleCreateFolder = () => {
    console.log('Creating new folder...')
  }

  const handleNoteContentChange = (content: string) => {
    if (!currentNote) return
    
    setNotes(notes.map(note => 
      note.id === currentNote.id 
        ? { ...note, content, lastModified: new Date(), status: 'pending' as const }
        : note
    ))
  }

  const handleNoteTitleChange = (title: string) => {
    if (!currentNote) return
    
    setNotes(notes.map(note => 
      note.id === currentNote.id 
        ? { ...note, title, lastModified: new Date(), status: 'pending' as const }
        : note
    ))
  }

  const handleFileSelect = (file: any) => {
    // Convert from old file structure to note
    setSelectedNote(file.id)
    setSearchModalOpen(false)
  }

  // Filter notes based on search
  const filteredNotes = searchQuery 
    ? notes.filter(note => 
        note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        note.content.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : notes

  return (
    <div className="h-screen flex flex-col bg-background">
      {/* Header */}
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        gitStatus={gitStatus}
        onSync={handleSync}
        onOpenSettings={() => setGitConfigOpen(true)}
      />

      {/* Main Content - 3 columns */}
      <div className="flex-1 flex overflow-hidden">
        {/* Folders Sidebar */}
        <FoldersSidebar
          folders={mockFolders}
          selectedFolder={selectedFolder}
          onFolderSelect={setSelectedFolder}
          onCreateFolder={handleCreateFolder}
        />

        {/* Notes List */}
        <NotesList
          folderName={folderName}
          notes={filteredNotes}
          selectedNote={selectedNote}
          onNoteSelect={setSelectedNote}
          onCreateNote={handleCreateNote}
        />

        {/* Editor Panel */}
        <EditorPanel
          note={currentNote}
          onContentChange={handleNoteContentChange}
          onTitleChange={handleNoteTitleChange}
        />
      </div>

      {/* Status Bar */}
      <div className="h-8 bg-sidebar-bg border-t border-border flex items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${
            gitStatus === 'synced' ? 'bg-status-synced' :
            gitStatus === 'syncing' ? 'bg-status-syncing animate-pulse' :
            gitStatus === 'pending' ? 'bg-status-pending' :
            gitStatus === 'error' ? 'bg-status-error' :
            'bg-status-offline'
          }`} />
          <span className="text-xs text-sidebar-foreground">
            {gitStatus === 'synced' && 'Synced'}
            {gitStatus === 'syncing' && 'Syncing...'}
            {gitStatus === 'pending' && 'Pending'}
            {gitStatus === 'error' && 'Error'}
            {gitStatus === 'offline' && 'Offline'}
          </span>
        </div>
        
        <div className="text-xs text-sidebar-foreground">
          {notes.length} notes • {mockFolders.length} folders
        </div>
      </div>

      {/* Modals */}
      <GitConfigModal
        open={gitConfigOpen}
        onOpenChange={setGitConfigOpen}
      />

      <SearchModal
        open={searchModalOpen}
        onOpenChange={setSearchModalOpen}
        files={[]} // Convert notes to files format for search
        onFileSelect={handleFileSelect}
      />
    </div>
  )
}