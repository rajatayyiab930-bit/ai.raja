'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Select from '@/components/ui/Select';
import Badge from '@/components/ui/Badge';
import { enhancePrompt } from '@/lib/prompt-engine';
import { useImageStore } from '@/store';
import { generateId } from '@/lib/utils';
import type { ImageProject, ImageQuality, ImageStyle } from '@/types';
import {
  Image,
  Sparkles,
  Wand2,
  Download,
  Trash2,
  Loader2,
  ZoomIn,
  Palette,
} from 'lucide-react';

const styleOptions = [
  { value: 'realistic', label: 'Realistic' },
  { value: 'cinematic', label: 'Cinematic' },
  { value: 'anime', label: 'Anime' },
  { value: 'digital-art', label: 'Digital Art' },
  { value: 'oil-painting', label: 'Oil Painting' },
  { value: '3d-render', label: '3D Render' },
  { value: 'sketch', label: 'Sketch' },
  { value: 'pixel-art', label: 'Pixel Art' },
];

const qualityOptions = [
  { value: 'HD', label: 'HD (1920x1080)' },
  { value: '2K', label: '2K (2560x1440)' },
  { value: '4K', label: '4K (3840x2160)' },
  { value: 'Ultra HD', label: 'Ultra HD (7680x4320)' },
];

export default function ImageStudioPage() {
  const { projects, isGenerating, addProject, setIsGenerating } = useImageStore();

  const [prompt, setPrompt] = useState('');
  const [enhancedPrompt, setEnhancedPrompt] = useState<string | null>(null);
  const [quality, setQuality] = useState<ImageQuality>('4K');
  const [style, setStyle] = useState<ImageStyle>('realistic');

  const handlePromptChange = (value: string) => {
    setPrompt(value);
    if (value.length > 5) {
      const result = enhancePrompt(value);
      if (result.category === 'image') {
        setEnhancedPrompt(result.enhanced);
      }
    } else {
      setEnhancedPrompt(null);
    }
  };

  const handleGenerate = () => {
    if (!prompt.trim() || isGenerating) return;

    setIsGenerating(true);

    const project: ImageProject = {
      id: generateId(),
      title: prompt,
      prompt: enhancedPrompt || prompt,
      enhancedPrompt: enhancedPrompt || undefined,
      quality,
      style,
      width: quality === 'HD' ? 1920 : quality === '2K' ? 2560 : quality === '4K' ? 3840 : 7680,
      height: quality === 'HD' ? 1080 : quality === '2K' ? 1440 : quality === '4K' ? 2160 : 4320,
      status: 'generating',
      createdAt: new Date().toISOString(),
      userId: 'demo-user',
    };

    addProject(project);

    setTimeout(() => {
      setIsGenerating(false);
      project.status = 'completed';
      project.outputUrl = '#';
    }, 2000);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">AI Image Studio</h1>
            <p className="text-surface-400 mt-1">Generate stunning images with AI — from HD to Ultra HD.</p>
          </div>
        </div>

        <Card>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-4">
              <div>
                <label className="block text-sm font-medium text-surface-300 mb-1.5">Image Prompt</label>
                <textarea
                  value={prompt}
                  onChange={(e) => handlePromptChange(e.target.value)}
                  placeholder="Describe the image you want to generate..."
                  rows={4}
                  className="w-full px-4 py-3 bg-surface-800 border border-surface-700 rounded-xl text-white placeholder:text-surface-500 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500/50 transition-all resize-none"
                />
              </div>

              {enhancedPrompt && (
                <div className="p-3 rounded-xl bg-purple-500/5 border border-purple-500/20">
                  <div className="flex items-start gap-3">
                    <Wand2 className="w-4 h-4 text-purple-400 mt-0.5 flex-shrink-0" />
                    <div className="flex-1">
                      <p className="text-xs text-purple-400 font-medium mb-1">AI-Enhanced Prompt:</p>
                      <p className="text-sm text-purple-200/80">{enhancedPrompt}</p>
                    </div>
                    <Button size="sm" variant="ghost" onClick={() => setPrompt(enhancedPrompt)}>
                      <Sparkles className="w-3 h-3 mr-1" />
                      Use
                    </Button>
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-4">
              <Select
                label="Quality"
                value={quality}
                onChange={(e) => setQuality(e.target.value as ImageQuality)}
                options={qualityOptions}
              />
              <Select
                label="Style"
                value={style}
                onChange={(e) => setStyle(e.target.value as ImageStyle)}
                options={styleOptions}
              />
            </div>
          </div>

          <div className="mt-6 flex justify-end">
            <Button
              size="lg"
              onClick={handleGenerate}
              isLoading={isGenerating}
              disabled={!prompt.trim()}
              leftIcon={<Image className="w-5 h-5" />}
            >
              {isGenerating ? 'Generating Image...' : 'Generate Image'}
            </Button>
          </div>
        </Card>

        <div>
          <h2 className="text-lg font-semibold text-white mb-4">Recent Images</h2>
          {projects.length === 0 ? (
            <div className="text-center py-12 text-surface-500">
              <Image className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>No images generated yet. Create your first image above.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {projects.map((project) => (
                <Card key={project.id} hover>
                  <div className="aspect-square rounded-xl bg-surface-700 mb-3 flex items-center justify-center">
                    {project.status === 'completed' ? (
                      <div className="w-full h-full rounded-xl bg-gradient-to-br from-purple-600/20 to-pink-600/20 flex items-center justify-center">
                        <Image className="w-12 h-12 text-purple-400 opacity-50" />
                      </div>
                    ) : project.status === 'generating' ? (
                      <Loader2 className="w-8 h-8 text-purple-400 animate-spin" />
                    ) : (
                      <Image className="w-8 h-8 text-surface-500" />
                    )}
                  </div>
                  <h3 className="text-sm font-medium text-white truncate">{project.title}</h3>
                  <div className="flex items-center gap-2 mt-2">
                    <Badge variant={project.status === 'completed' ? 'success' : project.status === 'generating' ? 'warning' : 'default'} size="sm">
                      {project.status}
                    </Badge>
                    <span className="text-xs text-surface-500">{project.quality}</span>
                    <span className="text-xs text-surface-500">{project.style}</span>
                  </div>
                  {project.status === 'completed' && (
                    <div className="flex items-center gap-2 mt-3">
                      <Button size="sm" variant="secondary" className="flex-1">
                        <ZoomIn className="w-3 h-3 mr-1" />
                        View
                      </Button>
                      <Button size="sm" variant="ghost">
                        <Download className="w-3 h-3" />
                      </Button>
                      <Button size="sm" variant="ghost">
                        <Trash2 className="w-3 h-3" />
                      </Button>
                    </div>
                  )}
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
