'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Badge from '@/components/ui/Badge';
import Modal from '@/components/ui/Modal';
import { useProjectStore } from '@/store';
import { generateId } from '@/lib/utils';
import type { Project, ProjectType } from '@/types';
import {
  FolderKanban,
  Plus,
  Video,
  Image,
  Briefcase,
  Code,
  Search,
  MoreHorizontal,
  Archive,
  Trash2,
} from 'lucide-react';

const typeConfig: Record<ProjectType, { icon: React.ReactNode; color: string; bg: string }> = {
  video: { icon: <Video className="w-5 h-5" />, color: 'text-blue-400', bg: 'bg-blue-500/10' },
  image: { icon: <Image className="w-5 h-5" />, color: 'text-purple-400', bg: 'bg-purple-500/10' },
  business: { icon: <Briefcase className="w-5 h-5" />, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
  coding: { icon: <Code className="w-5 h-5" />, color: 'text-amber-400', bg: 'bg-amber-500/10' },
  research: { icon: <Search className="w-5 h-5" />, color: 'text-cyan-400', bg: 'bg-cyan-500/10' },
};

export default function ProjectsPage() {
  const { projects, addProject } = useProjectStore();
  const [showNewProject, setShowNewProject] = useState(false);
  const [search, setSearch] = useState('');
  const [newTitle, setNewTitle] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [newType, setNewType] = useState<ProjectType>('video');

  const filtered = projects.filter(p =>
    p.title.toLowerCase().includes(search.toLowerCase()) ||
    p.description.toLowerCase().includes(search.toLowerCase())
  );

  const handleCreate = () => {
    if (!newTitle.trim()) return;
    const project: Project = {
      id: generateId(),
      title: newTitle,
      description: newDescription,
      type: newType,
      status: 'active',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      userId: 'demo-user',
    };
    addProject(project);
    setNewTitle('');
    setNewDescription('');
    setShowNewProject(false);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">Projects</h1>
            <p className="text-surface-400 mt-1">Organize your AI work into projects.</p>
          </div>
          <Button onClick={() => setShowNewProject(true)} leftIcon={<Plus className="w-4 h-4" />}>
            New Project
          </Button>
        </div>

        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search projects..."
            className="w-full pl-10 pr-4 py-2.5 bg-surface-800 border border-surface-700 rounded-xl text-white placeholder:text-surface-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          />
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-16">
            <FolderKanban className="w-16 h-16 mx-auto mb-4 text-surface-600" />
            <h3 className="text-lg font-medium text-white mb-2">No projects yet</h3>
            <p className="text-surface-400 mb-6">Create your first project to get started.</p>
            <Button onClick={() => setShowNewProject(true)} leftIcon={<Plus className="w-4 h-4" />}>
              Create Project
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((project) => {
              const config = typeConfig[project.type];
              return (
                <Card key={project.id} hover glow>
                  <div className="flex items-start justify-between mb-3">
                    <div className={`p-2.5 rounded-xl ${config.bg}`}>
                      <div className={config.color}>{config.icon}</div>
                    </div>
                    <Badge variant={
                      project.status === 'active' ? 'success' :
                      project.status === 'completed' ? 'info' : 'default'
                    } size="sm">
                      {project.status}
                    </Badge>
                  </div>
                  <h3 className="text-base font-semibold text-white mb-1">{project.title}</h3>
                  <p className="text-xs text-surface-400 line-clamp-2 mb-3">{project.description}</p>
                  <div className="flex items-center justify-between pt-3 border-t border-surface-700/50">
                    <Badge variant={
                      project.type === 'video' ? 'info' :
                      project.type === 'image' ? 'success' :
                      project.type === 'coding' ? 'warning' :
                      project.type === 'business' ? 'default' : 'info'
                    } size="sm">
                      {project.type}
                    </Badge>
                    <span className="text-xs text-surface-500">{new Date(project.createdAt).toLocaleDateString()}</span>
                  </div>
                </Card>
              );
            })}
          </div>
        )}

        <Modal isOpen={showNewProject} onClose={() => setShowNewProject(false)} title="Create Project" size="lg">
          <div className="space-y-4">
            <Input label="Project Title" value={newTitle} onChange={(e) => setNewTitle(e.target.value)} placeholder="My Amazing Project" />
            <div>
              <label className="block text-sm font-medium text-surface-300 mb-1.5">Description</label>
              <textarea
                value={newDescription}
                onChange={(e) => setNewDescription(e.target.value)}
                rows={3}
                placeholder="What is this project about?"
                className="w-full px-4 py-2.5 bg-surface-800 border border-surface-700 rounded-xl text-white placeholder:text-surface-500 focus:outline-none focus:ring-2 focus:ring-blue-500/40 resize-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-surface-300 mb-1.5">Project Type</label>
              <div className="grid grid-cols-3 gap-2">
                {(Object.keys(typeConfig) as ProjectType[]).map(type => {
                  const config = typeConfig[type];
                  return (
                    <button
                      key={type}
                      onClick={() => setNewType(type)}
                      className={`p-3 rounded-xl border text-sm font-medium transition-all ${
                        newType === type
                          ? 'border-blue-500 bg-blue-500/10 text-blue-400'
                          : 'border-surface-700 bg-surface-800 text-surface-400 hover:border-surface-600'
                      }`}
                    >
                      <div className="flex flex-col items-center gap-1">
                        <span className={config.color}>{config.icon}</span>
                        <span className="capitalize">{type}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="flex justify-end gap-3 pt-2">
              <Button variant="secondary" onClick={() => setShowNewProject(false)}>Cancel</Button>
              <Button onClick={handleCreate}>Create Project</Button>
            </div>
          </div>
        </Modal>
      </div>
    </DashboardLayout>
  );
}
