'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Badge from '@/components/ui/Badge';
import Modal from '@/components/ui/Modal';
import { useResearchStore } from '@/store';
import { generateId } from '@/lib/utils';
import type { ResearchNote } from '@/types';
import {
  Search,
  BookOpen,
  Plus,
  FileText,
  Download,
  Trash2,
  ExternalLink,
  Globe,
  Lightbulb,
} from 'lucide-react';

export default function ResearchPage() {
  const { notes, activeNote, addNote, setActiveNote } = useResearchStore();
  const [showNewNote, setShowNewNote] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');

  const handleCreateNote = () => {
    if (!newTitle.trim()) return;
    const note: ResearchNote = {
      id: generateId(),
      title: newTitle,
      content: newContent,
      sources: [],
      tags: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      userId: 'demo-user',
    };
    addNote(note);
    setNewTitle('');
    setNewContent('');
    setShowNewNote(false);
  };

  const filteredNotes = notes.filter(n =>
    n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    n.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <DashboardLayout>
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">Research Center</h1>
            <p className="text-surface-400 mt-1">Search, analyze, and organize information intelligently.</p>
          </div>
          <Button onClick={() => setShowNewNote(true)} leftIcon={<Plus className="w-4 h-4" />}>
            New Research
          </Button>
        </div>

        {/* Search */}
        <div className="flex gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search research notes..."
              className="w-full pl-10 pr-4 py-3 bg-surface-800 border border-surface-700 rounded-xl text-white placeholder:text-surface-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            />
          </div>
          <Button variant="secondary" leftIcon={<Globe className="w-4 h-4" />}>
            Web Search
          </Button>
        </div>

        {/* Research notes grid */}
        {filteredNotes.length === 0 ? (
          <div className="text-center py-20">
            <BookOpen className="w-16 h-16 mx-auto mb-4 text-surface-600" />
            <h3 className="text-lg font-medium text-white mb-2">No research notes yet</h3>
            <p className="text-surface-400 mb-6">Start your first research project.</p>
            <Button onClick={() => setShowNewNote(true)} leftIcon={<Plus className="w-4 h-4" />}>
              Create Research Note
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredNotes.map((note) => (
              <Card
                key={note.id}
                hover
                onClick={() => setActiveNote(note)}
                className={activeNote?.id === note.id ? 'border-blue-500/30' : ''}
              >
                <div className="flex items-start justify-between mb-3">
                  <FileText className="w-5 h-5 text-blue-400" />
                  <Badge variant="info" size="sm">{note.sources.length} sources</Badge>
                </div>
                <h3 className="text-sm font-medium text-white mb-2">{note.title}</h3>
                <p className="text-xs text-surface-400 line-clamp-3">{note.content}</p>
                <div className="flex items-center justify-between mt-4 pt-3 border-t border-surface-700/50">
                  <span className="text-xs text-surface-500">{new Date(note.createdAt).toLocaleDateString()}</span>
                  <div className="flex items-center gap-1">
                    <Button size="sm" variant="ghost"><ExternalLink className="w-3 h-3" /></Button>
                    <Button size="sm" variant="ghost"><Trash2 className="w-3 h-3 text-red-400" /></Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* Active note detail */}
        {activeNote && (
          <Card className="border-blue-500/20">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="text-xl font-bold text-white">{activeNote.title}</h2>
                <p className="text-xs text-surface-500 mt-1">
                  Created {new Date(activeNote.createdAt).toLocaleDateString()}
                  {' | '}{activeNote.sources.length} sources
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Button size="sm" variant="secondary" leftIcon={<Download className="w-3 h-3" />}>
                  Export PDF
                </Button>
                <Button size="sm" variant="ghost"><Trash2 className="w-3 h-3 text-red-400" /></Button>
              </div>
            </div>
            <div className="prose prose-invert max-w-none">
              <p className="text-sm text-surface-300 leading-relaxed">{activeNote.content}</p>
            </div>
            {activeNote.sources.length > 0 && (
              <div className="mt-6 pt-4 border-t border-surface-700">
                <h4 className="text-sm font-medium text-white mb-3 flex items-center gap-2">
                  <Globe className="w-4 h-4 text-blue-400" />
                  Sources
                </h4>
                <div className="space-y-2">
                  {activeNote.sources.map((source, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-surface-400">
                      <ExternalLink className="w-3 h-3" />
                      <span>{source.title}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </Card>
        )}

        {/* New note modal */}
        <Modal isOpen={showNewNote} onClose={() => setShowNewNote(false)} title="New Research Note" size="lg">
          <div className="space-y-4">
            <Input
              label="Title"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Research topic..."
            />
            <div>
              <label className="block text-sm font-medium text-surface-300 mb-1.5">Content</label>
              <textarea
                value={newContent}
                onChange={(e) => setNewContent(e.target.value)}
                rows={8}
                placeholder="Write your research findings..."
                className="w-full px-4 py-3 bg-surface-800 border border-surface-700 rounded-xl text-white placeholder:text-surface-500 focus:outline-none focus:ring-2 focus:ring-blue-500/40 resize-none"
              />
            </div>
            <div className="flex justify-end gap-3">
              <Button variant="secondary" onClick={() => setShowNewNote(false)}>Cancel</Button>
              <Button onClick={handleCreateNote}>Create Note</Button>
            </div>
          </div>
        </Modal>
      </div>
    </DashboardLayout>
  );
}
