"use client";

import { useState, useMemo } from "react";
import PageShell from "@/components/layout/PageShell";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { QuickNote, NoteFolder, NoteColor } from "@/types";
import { generateId, NOTE_COLORS } from "@/lib/constants";
import {
  Plus,
  Search,
  Pin,
  Trash2,
  Edit3,
  FolderPlus,
  Folder,
  ChevronLeft,
  X,
  StickyNote,
  Check,
} from "lucide-react";

const COLOR_CLASSES: Record<NoteColor, { bg: string; border: string; hover: string }> = {
  default: { bg: "bg-card", border: "border-border", hover: "hover:bg-muted/50" },
  pink: { bg: "bg-pink-50", border: "border-pink-200", hover: "hover:bg-pink-100" },
  peach: { bg: "bg-orange-50", border: "border-orange-200", hover: "hover:bg-orange-100" },
  mint: { bg: "bg-emerald-50", border: "border-emerald-200", hover: "hover:bg-emerald-100" },
  lavender: { bg: "bg-purple-50", border: "border-purple-200", hover: "hover:bg-purple-100" },
  cream: { bg: "bg-amber-50", border: "border-amber-200", hover: "hover:bg-amber-100" },
};

function NoteCard({
  note,
  onEdit,
  onDelete,
  onTogglePin,
}: {
  note: QuickNote;
  onEdit: () => void;
  onDelete: () => void;
  onTogglePin: () => void;
}) {
  const colorClasses = COLOR_CLASSES[note.color];
  
  return (
    <div
      className={`note-card p-4 rounded-xl border ${colorClasses.bg} ${colorClasses.border} ${colorClasses.hover} cursor-pointer transition-all relative group`}
      onClick={onEdit}
    >
      {note.isPinned && (
        <div className="absolute -top-2 -right-2 w-6 h-6 bg-primary rounded-full flex items-center justify-center shadow-sm">
          <Pin className="w-3 h-3 text-primary-foreground" />
        </div>
      )}
      
      <h3 className="font-medium text-foreground text-sm mb-2 line-clamp-1">
        {note.title || "Untitled"}
      </h3>
      <p className="text-xs text-muted-foreground line-clamp-4 whitespace-pre-wrap">
        {note.content || "No content"}
      </p>
      
      <div className="flex items-center justify-between mt-3 pt-2 border-t border-border/50">
        <span className="text-[10px] text-muted-foreground">
          {new Date(note.updatedAt).toLocaleDateString()}
        </span>
        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={(e) => { e.stopPropagation(); onTogglePin(); }}
            className="p-1 rounded hover:bg-muted/50 transition-colors"
          >
            <Pin className={`w-3 h-3 ${note.isPinned ? "text-primary" : "text-muted-foreground"}`} />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); onDelete(); }}
            className="p-1 rounded hover:bg-destructive/20 transition-colors"
          >
            <Trash2 className="w-3 h-3 text-destructive" />
          </button>
        </div>
      </div>
    </div>
  );
}

function NoteEditor({
  note,
  onSave,
  onClose,
}: {
  note: QuickNote | null;
  onSave: (note: QuickNote) => void;
  onClose: () => void;
}) {
  const [title, setTitle] = useState(note?.title || "");
  const [content, setContent] = useState(note?.content || "");
  const [color, setColor] = useState<NoteColor>(note?.color || "default");
  
  const handleSave = () => {
    const now = new Date().toISOString();
    onSave({
      id: note?.id || generateId(),
      title,
      content,
      color,
      isPinned: note?.isPinned || false,
      createdAt: note?.createdAt || now,
      updatedAt: now,
      folderId: note?.folderId,
    });
  };
  
  return (
    <div className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm">
      <div className="h-full flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <button onClick={onClose} className="p-2 -ml-2 rounded-lg hover:bg-muted transition-colors">
            <ChevronLeft className="w-5 h-5 text-foreground" />
          </button>
          <Button size="sm" onClick={handleSave}>
            <Check className="w-4 h-4 mr-1" />
            Save
          </Button>
        </div>
        
        {/* Color picker */}
        <div className="flex gap-2 p-4 border-b border-border overflow-x-auto">
          {NOTE_COLORS.map((c) => (
            <button
              key={c.color}
              onClick={() => setColor(c.color)}
              className={`w-8 h-8 rounded-full border-2 transition-all flex-shrink-0 ${
                COLOR_CLASSES[c.color].bg
              } ${
                color === c.color ? "border-primary scale-110" : "border-transparent"
              }`}
            />
          ))}
        </div>
        
        {/* Editor */}
        <div className="flex-1 p-4 overflow-auto">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Note title..."
            className="w-full text-xl font-heading font-semibold text-foreground bg-transparent border-none outline-none mb-4 placeholder:text-muted-foreground/50"
          />
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Start writing..."
            className="w-full h-full min-h-[300px] text-sm text-foreground bg-transparent border-none outline-none resize-none placeholder:text-muted-foreground/50 leading-relaxed"
          />
        </div>
      </div>
    </div>
  );
}

function FolderSelector({
  folders,
  selectedFolderId,
  onSelect,
  onCreateFolder,
}: {
  folders: NoteFolder[];
  selectedFolderId: string | null;
  onSelect: (folderId: string | null) => void;
  onCreateFolder: (name: string) => void;
}) {
  const [isCreating, setIsCreating] = useState(false);
  const [newFolderName, setNewFolderName] = useState("");
  
  const handleCreate = () => {
    if (newFolderName.trim()) {
      onCreateFolder(newFolderName.trim());
      setNewFolderName("");
      setIsCreating(false);
    }
  };
  
  return (
    <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4">
      <button
        onClick={() => onSelect(null)}
        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
          selectedFolderId === null
            ? "bg-primary text-primary-foreground"
            : "bg-muted text-muted-foreground hover:bg-muted/80"
        }`}
      >
        <StickyNote className="w-3.5 h-3.5" />
        All Notes
      </button>
      
      {folders.map((folder) => (
        <button
          key={folder.id}
          onClick={() => onSelect(folder.id)}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
            selectedFolderId === folder.id
              ? "bg-primary text-primary-foreground"
              : "bg-muted text-muted-foreground hover:bg-muted/80"
          }`}
        >
          <Folder className="w-3.5 h-3.5" />
          {folder.name}
        </button>
      ))}
      
      {isCreating ? (
        <div className="flex items-center gap-1">
          <input
            type="text"
            value={newFolderName}
            onChange={(e) => setNewFolderName(e.target.value)}
            placeholder="Folder name"
            className="w-24 px-2 py-1 text-xs rounded-lg border border-border bg-background"
            autoFocus
            onKeyDown={(e) => e.key === "Enter" && handleCreate()}
          />
          <button onClick={handleCreate} className="p-1 text-primary">
            <Check className="w-4 h-4" />
          </button>
          <button onClick={() => setIsCreating(false)} className="p-1 text-muted-foreground">
            <X className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <button
          onClick={() => setIsCreating(true)}
          className="flex items-center gap-1 px-3 py-1.5 rounded-full text-xs text-muted-foreground hover:bg-muted transition-all whitespace-nowrap"
        >
          <FolderPlus className="w-3.5 h-3.5" />
          New Folder
        </button>
      )}
    </div>
  );
}

export default function NotesPage() {
  const [notes, setNotes] = useLocalStorage<QuickNote[]>("daydream:notes", []);
  const [folders, setFolders] = useLocalStorage<NoteFolder[]>("daydream:note-folders", []);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFolderId, setSelectedFolderId] = useState<string | null>(null);
  const [editingNote, setEditingNote] = useState<QuickNote | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  
  // Filter and sort notes
  const filteredNotes = useMemo(() => {
    let filtered = notes;
    
    // Filter by folder
    if (selectedFolderId) {
      filtered = filtered.filter((n) => n.folderId === selectedFolderId);
    }
    
    // Filter by search
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (n) =>
          n.title.toLowerCase().includes(query) ||
          n.content.toLowerCase().includes(query)
      );
    }
    
    // Sort: pinned first, then by updated date
    return filtered.sort((a, b) => {
      if (a.isPinned && !b.isPinned) return -1;
      if (!a.isPinned && b.isPinned) return 1;
      return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
    });
  }, [notes, selectedFolderId, searchQuery]);
  
  const handleSaveNote = (note: QuickNote) => {
    setNotes((prev) => {
      const existing = prev.findIndex((n) => n.id === note.id);
      if (existing >= 0) {
        const updated = [...prev];
        updated[existing] = note;
        return updated;
      }
      return [note, ...prev];
    });
    setEditingNote(null);
    setIsCreating(false);
  };
  
  const handleDeleteNote = (id: string) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  };
  
  const handleTogglePin = (id: string) => {
    setNotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isPinned: !n.isPinned } : n))
    );
  };
  
  const handleCreateFolder = (name: string) => {
    const newFolder: NoteFolder = {
      id: generateId(),
      name,
      icon: "folder",
      color: "default",
      createdAt: new Date().toISOString(),
    };
    setFolders((prev) => [...prev, newFolder]);
  };
  
  const pinnedNotes = filteredNotes.filter((n) => n.isPinned);
  const unpinnedNotes = filteredNotes.filter((n) => !n.isPinned);
  
  if (editingNote || isCreating) {
    return (
      <NoteEditor
        note={editingNote}
        onSave={handleSaveNote}
        onClose={() => {
          setEditingNote(null);
          setIsCreating(false);
        }}
      />
    );
  }
  
  return (
    <PageShell>
      <div className="mb-6 animate-fade-in">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-heading text-2xl font-semibold text-foreground">
              Quick Notes
            </h1>
            <p className="text-xs text-muted-foreground font-body mt-1">
              Capture thoughts, ideas, and inspiration
            </p>
          </div>
          <Button size="sm" onClick={() => setIsCreating(true)}>
            <Plus className="w-4 h-4 mr-1" />
            New
          </Button>
        </div>
      </div>
      
      {/* Search */}
      <div className="relative mb-4 animate-fade-in">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search notes..."
          className="pl-9"
        />
      </div>
      
      {/* Folder tabs */}
      <div className="mb-4 animate-fade-in">
        <FolderSelector
          folders={folders}
          selectedFolderId={selectedFolderId}
          onSelect={setSelectedFolderId}
          onCreateFolder={handleCreateFolder}
        />
      </div>
      
      {/* Notes grid */}
      {filteredNotes.length === 0 ? (
        <Card className="text-center py-12 animate-fade-in">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-muted/50 flex items-center justify-center">
            <StickyNote className="w-8 h-8 text-muted-foreground" />
          </div>
          <p className="text-muted-foreground font-body">
            {searchQuery ? "No notes match your search" : "No notes yet"}
          </p>
          <p className="text-xs text-muted-foreground/60 mt-1">
            {searchQuery ? "Try a different search term" : "Tap the + button to create your first note"}
          </p>
        </Card>
      ) : (
        <div className="space-y-4 animate-fade-in">
          {/* Pinned section */}
          {pinnedNotes.length > 0 && (
            <div>
              <p className="text-xs text-muted-foreground font-medium mb-2 flex items-center gap-1">
                <Pin className="w-3 h-3" /> Pinned
              </p>
              <div className="grid grid-cols-2 gap-3">
                {pinnedNotes.map((note) => (
                  <NoteCard
                    key={note.id}
                    note={note}
                    onEdit={() => setEditingNote(note)}
                    onDelete={() => handleDeleteNote(note.id)}
                    onTogglePin={() => handleTogglePin(note.id)}
                  />
                ))}
              </div>
            </div>
          )}
          
          {/* Other notes */}
          {unpinnedNotes.length > 0 && (
            <div>
              {pinnedNotes.length > 0 && (
                <p className="text-xs text-muted-foreground font-medium mb-2">Other Notes</p>
              )}
              <div className="grid grid-cols-2 gap-3">
                {unpinnedNotes.map((note) => (
                  <NoteCard
                    key={note.id}
                    note={note}
                    onEdit={() => setEditingNote(note)}
                    onDelete={() => handleDeleteNote(note.id)}
                    onTogglePin={() => handleTogglePin(note.id)}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </PageShell>
  );
}
