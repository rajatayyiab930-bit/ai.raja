'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Badge from '@/components/ui/Badge';
import { generateId } from '@/lib/utils';
import type { PromptTemplate } from '@/types';
import {
  BookTemplate,
  Search,
  Plus,
  Copy,
  Check,
  Sparkles,
  Star,
  Clock,
} from 'lucide-react';

const defaultPrompts: PromptTemplate[] = [
  { id: '1', title: 'Cinematic Video', content: 'A cinematic shot of [subject] with dramatic lighting, shallow depth of field, professional color grading, 4K resolution, smooth motion, epic atmosphere.', category: 'video', tags: ['cinematic', 'professional'], isPublic: true, usageCount: 234, createdAt: new Date().toISOString(), userId: 'system' },
  { id: '2', title: 'Product Photography', content: 'Professional product photography of [product] on a clean background, studio lighting, sharp focus, commercial style, high-end look, 8K detail.', category: 'image', tags: ['product', 'commercial'], isPublic: true, usageCount: 189, createdAt: new Date().toISOString(), userId: 'system' },
  { id: '3', title: 'Code Review Prompt', content: 'Review this [language] code for bugs, performance issues, security vulnerabilities, and best practices. Suggest specific improvements with code examples.', category: 'code', tags: ['code-review', 'best-practices'], isPublic: true, usageCount: 156, createdAt: new Date().toISOString(), userId: 'system' },
  { id: '4', title: 'Market Research', content: 'Conduct comprehensive market research on [industry/niche]. Include market size, growth trends, key players, customer demographics, competitive analysis, and strategic recommendations.', category: 'research', tags: ['market', 'business'], isPublic: true, usageCount: 98, createdAt: new Date().toISOString(), userId: 'system' },
  { id: '5', title: 'Social Media Post', content: 'Write an engaging social media post about [topic] for [platform]. Use attention-grabbing hook, valuable insights, clear call-to-action, and relevant hashtags. Tone: [professional/casual/funny].', category: 'text', tags: ['social-media', 'marketing'], isPublic: true, usageCount: 312, createdAt: new Date().toISOString(), userId: 'system' },
  { id: '6', title: 'YouTube Shorts Script', content: 'Create a fast-paced YouTube Shorts script about [topic]. Hook in first 3 seconds, concise information delivery, engaging visuals description, call to action. Duration: 30-60 seconds.', category: 'video', tags: ['shorts', 'viral'], isPublic: true, usageCount: 145, createdAt: new Date().toISOString(), userId: 'system' },
];

const categories = [
  { value: 'all', label: 'All Templates' },
  { value: 'video', label: 'Video' },
  { value: 'image', label: 'Image' },
  { value: 'code', label: 'Code' },
  { value: 'research', label: 'Research' },
  { value: 'text', label: 'Text' },
  { value: 'business', label: 'Business' },
];

export default function PromptLibraryPage() {
  const [prompts, setPrompts] = useState<PromptTemplate[]>(defaultPrompts);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filtered = prompts.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.content.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === 'all' || p.category === category;
    return matchesSearch && matchesCategory;
  });

  const handleCopy = async (prompt: PromptTemplate) => {
    await navigator.clipboard.writeText(prompt.content);
    setCopiedId(prompt.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">Prompt Library</h1>
            <p className="text-surface-400 mt-1">Professional prompts optimized by AI. Copy, use, and create.</p>
          </div>
          <Button leftIcon={<Plus className="w-4 h-4" />}>Create Prompt</Button>
        </div>

        {/* Filters */}
        <div className="flex gap-4 items-center">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search prompts..."
              className="w-full pl-10 pr-4 py-2.5 bg-surface-800 border border-surface-700 rounded-xl text-white placeholder:text-surface-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            />
          </div>
          <div className="flex gap-2">
            {categories.map(cat => (
              <button
                key={cat.value}
                onClick={() => setCategory(cat.value)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                  category === cat.value
                    ? 'bg-blue-600 text-white'
                    : 'bg-surface-800 text-surface-400 hover:text-white hover:bg-surface-700'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Prompt grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((prompt) => (
            <Card key={prompt.id} hover glow>
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Badge variant={
                    prompt.category === 'video' ? 'info' :
                    prompt.category === 'image' ? 'success' :
                    prompt.category === 'code' ? 'warning' : 'default'
                  } size="sm">
                    {prompt.category}
                  </Badge>
                  {prompt.usageCount > 100 && (
                    <Badge variant="info" size="sm">
                      <Star className="w-2.5 h-2.5 mr-1" />
                      Popular
                    </Badge>
                  )}
                </div>
                <div className="flex items-center gap-1 text-xs text-surface-500">
                  <Clock className="w-3 h-3" />
                  {prompt.usageCount} uses
                </div>
              </div>
              <h3 className="text-sm font-semibold text-white mb-2">{prompt.title}</h3>
              <p className="text-xs text-surface-400 line-clamp-3 mb-3">{prompt.content}</p>
              <div className="flex items-center gap-2 mb-3 flex-wrap">
                {prompt.tags.map(tag => (
                  <span key={tag} className="px-2 py-0.5 rounded-md bg-surface-700 text-xs text-surface-400">
                    #{tag}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-2 pt-3 border-t border-surface-700/50">
                <Button
                  size="sm"
                  variant="secondary"
                  className="flex-1"
                  onClick={() => handleCopy(prompt)}
                  leftIcon={copiedId === prompt.id ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                >
                  {copiedId === prompt.id ? 'Copied!' : 'Copy Prompt'}
                </Button>
                <Button size="sm" variant="ghost">
                  <Sparkles className="w-3 h-3 text-blue-400" />
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
