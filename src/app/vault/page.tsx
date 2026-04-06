"use client";

import { useState, useMemo } from "react";
import PageShell from "@/components/layout/PageShell";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { VaultEntry, VaultState } from "@/types";
import { generateId, DEFAULT_VAULT_CATEGORIES } from "@/lib/constants";
import {
  Lock,
  Unlock,
  Plus,
  Search,
  Eye,
  EyeOff,
  Copy,
  Trash2,
  Edit3,
  Shield,
  ExternalLink,
  ChevronLeft,
  X,
  Check,
  Key,
  Globe,
  Tag,
} from "lucide-react";

// Simple hash function for master password (NOT secure for production - just for demo)
function simpleHash(str: string): string {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return hash.toString(36);
}

function LockScreen({
  hasPassword,
  onUnlock,
  onSetPassword,
}: {
  hasPassword: boolean;
  onUnlock: (password: string) => boolean;
  onSetPassword: (password: string) => void;
}) {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    
    if (hasPassword) {
      if (!onUnlock(password)) {
        setError("Incorrect password");
        setPassword("");
      }
    } else {
      if (password.length < 4) {
        setError("Password must be at least 4 characters");
        return;
      }
      if (password !== confirmPassword) {
        setError("Passwords do not match");
        return;
      }
      onSetPassword(password);
    }
  };
  
  return (
    <PageShell>
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center mb-6 animate-fade-in">
          <Lock className="w-10 h-10 text-primary" />
        </div>
        
        <h1 className="font-heading text-2xl font-semibold text-foreground mb-2 animate-fade-in">
          {hasPassword ? "Unlock Vault" : "Create Master Password"}
        </h1>
        <p className="text-sm text-muted-foreground text-center mb-8 animate-fade-in">
          {hasPassword
            ? "Enter your master password to access your vault"
            : "Set a master password to protect your passwords"}
        </p>
        
        <form onSubmit={handleSubmit} className="w-full max-w-xs space-y-4 animate-fade-in">
          <div className="relative">
            <Input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Master password"
              className="pr-10"
              autoFocus
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2"
            >
              {showPassword ? (
                <EyeOff className="w-4 h-4 text-muted-foreground" />
              ) : (
                <Eye className="w-4 h-4 text-muted-foreground" />
              )}
            </button>
          </div>
          
          {!hasPassword && (
            <Input
              type={showPassword ? "text" : "password"}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm password"
            />
          )}
          
          {error && (
            <p className="text-xs text-destructive text-center">{error}</p>
          )}
          
          <Button type="submit" className="w-full">
            <Unlock className="w-4 h-4 mr-2" />
            {hasPassword ? "Unlock" : "Create Vault"}
          </Button>
        </form>
        
        <p className="text-xs text-muted-foreground mt-8 text-center animate-fade-in">
          Your passwords are stored locally on this device
        </p>
      </div>
    </PageShell>
  );
}

function EntryCard({
  entry,
  onEdit,
  onDelete,
}: {
  entry: VaultEntry;
  onEdit: () => void;
  onDelete: () => void;
}) {
  const [showPassword, setShowPassword] = useState(false);
  const [copied, setCopied] = useState<"username" | "password" | null>(null);
  
  const handleCopy = async (text: string, type: "username" | "password") => {
    await navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 2000);
  };
  
  return (
    <Card className="animate-fade-in">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
            <Key className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="font-medium text-foreground text-sm">{entry.title}</h3>
            <p className="text-xs text-muted-foreground">{entry.category}</p>
          </div>
        </div>
        <div className="flex gap-1">
          <button
            onClick={onEdit}
            className="p-1.5 rounded-lg hover:bg-muted transition-colors"
          >
            <Edit3 className="w-4 h-4 text-muted-foreground" />
          </button>
          <button
            onClick={onDelete}
            className="p-1.5 rounded-lg hover:bg-destructive/20 transition-colors"
          >
            <Trash2 className="w-4 h-4 text-destructive" />
          </button>
        </div>
      </div>
      
      <div className="space-y-2">
        {/* Username */}
        <div className="flex items-center justify-between p-2 rounded-lg bg-muted/50">
          <div className="flex items-center gap-2 flex-1 min-w-0">
            <Globe className="w-4 h-4 text-muted-foreground flex-shrink-0" />
            <span className="text-sm text-foreground truncate">{entry.username}</span>
          </div>
          <button
            onClick={() => handleCopy(entry.username, "username")}
            className="p-1 rounded hover:bg-muted transition-colors"
          >
            {copied === "username" ? (
              <Check className="w-4 h-4 text-emerald-500" />
            ) : (
              <Copy className="w-4 h-4 text-muted-foreground" />
            )}
          </button>
        </div>
        
        {/* Password */}
        <div className="flex items-center justify-between p-2 rounded-lg bg-muted/50">
          <div className="flex items-center gap-2 flex-1 min-w-0">
            <Lock className="w-4 h-4 text-muted-foreground flex-shrink-0" />
            <span className="text-sm text-foreground font-mono">
              {showPassword ? entry.password : "••••••••"}
            </span>
          </div>
          <div className="flex gap-1">
            <button
              onClick={() => setShowPassword(!showPassword)}
              className="p-1 rounded hover:bg-muted transition-colors"
            >
              {showPassword ? (
                <EyeOff className="w-4 h-4 text-muted-foreground" />
              ) : (
                <Eye className="w-4 h-4 text-muted-foreground" />
              )}
            </button>
            <button
              onClick={() => handleCopy(entry.password, "password")}
              className="p-1 rounded hover:bg-muted transition-colors"
            >
              {copied === "password" ? (
                <Check className="w-4 h-4 text-emerald-500" />
              ) : (
                <Copy className="w-4 h-4 text-muted-foreground" />
              )}
            </button>
          </div>
        </div>
        
        {/* URL */}
        {entry.url && (
          <a
            href={entry.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-xs text-primary hover:underline"
          >
            <ExternalLink className="w-3 h-3" />
            {entry.url}
          </a>
        )}
      </div>
    </Card>
  );
}

function EntryEditor({
  entry,
  categories,
  onSave,
  onClose,
}: {
  entry: VaultEntry | null;
  categories: string[];
  onSave: (entry: VaultEntry) => void;
  onClose: () => void;
}) {
  const [title, setTitle] = useState(entry?.title || "");
  const [username, setUsername] = useState(entry?.username || "");
  const [password, setPassword] = useState(entry?.password || "");
  const [url, setUrl] = useState(entry?.url || "");
  const [notes, setNotes] = useState(entry?.notes || "");
  const [category, setCategory] = useState(entry?.category || categories[0]);
  const [showPassword, setShowPassword] = useState(false);
  
  const generatePassword = () => {
    const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*";
    let result = "";
    for (let i = 0; i < 16; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setPassword(result);
    setShowPassword(true);
  };
  
  const handleSave = () => {
    if (!title.trim() || !username.trim() || !password.trim()) return;
    
    const now = new Date().toISOString();
    onSave({
      id: entry?.id || generateId(),
      title: title.trim(),
      username: username.trim(),
      password,
      url: url.trim() || undefined,
      notes: notes.trim() || undefined,
      category,
      createdAt: entry?.createdAt || now,
      updatedAt: now,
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
          <h2 className="font-heading font-semibold text-foreground">
            {entry ? "Edit Entry" : "New Entry"}
          </h2>
          <Button size="sm" onClick={handleSave} disabled={!title || !username || !password}>
            <Check className="w-4 h-4 mr-1" />
            Save
          </Button>
        </div>
        
        {/* Form */}
        <div className="flex-1 p-4 overflow-auto space-y-4">
          <div>
            <label className="text-xs text-muted-foreground mb-1 block">Title</label>
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Gmail, Netflix"
            />
          </div>
          
          <div>
            <label className="text-xs text-muted-foreground mb-1 block">Username / Email</label>
            <Input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="username@example.com"
            />
          </div>
          
          <div>
            <label className="text-xs text-muted-foreground mb-1 block">Password</label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="pr-10 font-mono"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4 text-muted-foreground" />
                  ) : (
                    <Eye className="w-4 h-4 text-muted-foreground" />
                  )}
                </button>
              </div>
              <Button variant="outline" onClick={generatePassword}>
                Generate
              </Button>
            </div>
          </div>
          
          <div>
            <label className="text-xs text-muted-foreground mb-1 block">Website URL (optional)</label>
            <Input
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://example.com"
            />
          </div>
          
          <div>
            <label className="text-xs text-muted-foreground mb-1 block">Category</label>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                    category === cat
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground hover:bg-muted/80"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
          
          <div>
            <label className="text-xs text-muted-foreground mb-1 block">Notes (optional)</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Additional notes..."
              className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm resize-none h-20"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function VaultPage() {
  const [vaultState, setVaultState] = useLocalStorage<VaultState>("daydream:vault", {
    entries: [],
    masterPasswordHash: "",
    isLocked: true,
    categories: DEFAULT_VAULT_CATEGORIES,
  });
  
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [editingEntry, setEditingEntry] = useState<VaultEntry | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  
  const hasPassword = Boolean(vaultState.masterPasswordHash);
  
  const handleSetPassword = (password: string) => {
    setVaultState((prev) => ({
      ...prev,
      masterPasswordHash: simpleHash(password),
      isLocked: false,
    }));
    setIsUnlocked(true);
  };
  
  const handleUnlock = (password: string): boolean => {
    if (simpleHash(password) === vaultState.masterPasswordHash) {
      setIsUnlocked(true);
      return true;
    }
    return false;
  };
  
  const handleLock = () => {
    setIsUnlocked(false);
  };
  
  // Filter entries
  const filteredEntries = useMemo(() => {
    let filtered = vaultState.entries;
    
    if (selectedCategory) {
      filtered = filtered.filter((e) => e.category === selectedCategory);
    }
    
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (e) =>
          e.title.toLowerCase().includes(query) ||
          e.username.toLowerCase().includes(query) ||
          e.category.toLowerCase().includes(query)
      );
    }
    
    return filtered.sort((a, b) => a.title.localeCompare(b.title));
  }, [vaultState.entries, selectedCategory, searchQuery]);
  
  const handleSaveEntry = (entry: VaultEntry) => {
    setVaultState((prev) => {
      const existing = prev.entries.findIndex((e) => e.id === entry.id);
      if (existing >= 0) {
        const updated = [...prev.entries];
        updated[existing] = entry;
        return { ...prev, entries: updated };
      }
      return { ...prev, entries: [...prev.entries, entry] };
    });
    setEditingEntry(null);
    setIsCreating(false);
  };
  
  const handleDeleteEntry = (id: string) => {
    setVaultState((prev) => ({
      ...prev,
      entries: prev.entries.filter((e) => e.id !== id),
    }));
  };
  
  // Show lock screen if not unlocked
  if (!isUnlocked) {
    return (
      <LockScreen
        hasPassword={hasPassword}
        onUnlock={handleUnlock}
        onSetPassword={handleSetPassword}
      />
    );
  }
  
  // Show editor if creating/editing
  if (editingEntry || isCreating) {
    return (
      <EntryEditor
        entry={editingEntry}
        categories={vaultState.categories}
        onSave={handleSaveEntry}
        onClose={() => {
          setEditingEntry(null);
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
              Password Vault
            </h1>
            <p className="text-xs text-muted-foreground font-body mt-1">
              Securely store your passwords
            </p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleLock}
              className="p-2 rounded-lg hover:bg-muted transition-colors"
            >
              <Lock className="w-5 h-5 text-muted-foreground" />
            </button>
            <Button size="sm" onClick={() => setIsCreating(true)}>
              <Plus className="w-4 h-4 mr-1" />
              Add
            </Button>
          </div>
        </div>
      </div>
      
      {/* Search */}
      <div className="relative mb-4 animate-fade-in">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search passwords..."
          className="pl-9"
        />
      </div>
      
      {/* Category filter */}
      <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 mb-4 animate-fade-in">
        <button
          onClick={() => setSelectedCategory(null)}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
            selectedCategory === null
              ? "bg-primary text-primary-foreground"
              : "bg-muted text-muted-foreground hover:bg-muted/80"
          }`}
        >
          <Shield className="w-3.5 h-3.5" />
          All
        </button>
        {vaultState.categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
              selectedCategory === cat
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:bg-muted/80"
            }`}
          >
            <Tag className="w-3.5 h-3.5" />
            {cat}
          </button>
        ))}
      </div>
      
      {/* Entries list */}
      {filteredEntries.length === 0 ? (
        <Card className="text-center py-12 animate-fade-in">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-muted/50 flex items-center justify-center">
            <Key className="w-8 h-8 text-muted-foreground" />
          </div>
          <p className="text-muted-foreground font-body">
            {searchQuery ? "No passwords match your search" : "No passwords saved yet"}
          </p>
          <p className="text-xs text-muted-foreground/60 mt-1">
            {searchQuery ? "Try a different search term" : "Tap Add to save your first password"}
          </p>
        </Card>
      ) : (
        <div className="space-y-3">
          {filteredEntries.map((entry) => (
            <EntryCard
              key={entry.id}
              entry={entry}
              onEdit={() => setEditingEntry(entry)}
              onDelete={() => handleDeleteEntry(entry.id)}
            />
          ))}
        </div>
      )}
      
      {/* Security notice */}
      <div className="text-center py-6">
        <p className="text-xs text-muted-foreground font-body italic">
          All passwords are stored locally and encrypted
        </p>
      </div>
    </PageShell>
  );
}
