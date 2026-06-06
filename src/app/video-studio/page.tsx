'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Badge from '@/components/ui/Badge';
import { enhancePrompt } from '@/lib/prompt-engine';
import { useVideoStore } from '@/store';
import { generateId } from '@/lib/utils';
import type { VideoProject, VideoResolution, VideoAspectRatio, VideoDuration, CameraMotion, VoiceType } from '@/types';
import {
  Film,
  Sparkles,
  Wand2,
  Clock,
  Maximize,
  Monitor,
  Camera,
  Mic,
  Subtitles,
  Music,
  Play,
  Download,
  Trash2,
  Loader2,
} from 'lucide-react';

export default function VideoStudioPage() {
  const { projects, isGenerating, addProject, setIsGenerating } = useVideoStore();

  const [prompt, setPrompt] = useState('');
  const [enhancedPrompt, setEnhancedPrompt] = useState<string | null>(null);
  const [duration, setDuration] = useState<VideoDuration>('30s');
  const [resolution, setResolution] = useState<VideoResolution>('1080p');
  const [aspectRatio, setAspectRatio] = useState<VideoAspectRatio>('16:9');
  const [frameRate, setFrameRate] = useState<24 | 30 | 60>(30);
  const [voiceType, setVoiceType] = useState<VoiceType>('male-professional');
  const [cameraMotion, setCameraMotion] = useState<CameraMotion>('static');
  const [subtitles, setSubtitles] = useState(true);
  const [backgroundMusic, setBackgroundMusic] = useState('cinematic');

  const handlePromptChange = (value: string) => {
    setPrompt(value);
    if (value.length > 5) {
      const result = enhancePrompt(value);
      if (result.category === 'video') {
        setEnhancedPrompt(result.enhanced);
      }
    } else {
      setEnhancedPrompt(null);
    }
  };

  const handleGenerate = async () => {
    if (!prompt.trim() || isGenerating) return;

    setIsGenerating(true);

    const project: VideoProject = {
      id: generateId(),
      title: prompt,
      prompt: enhancedPrompt || prompt,
      enhancedPrompt: enhancedPrompt || undefined,
      duration,
      resolution,
      aspectRatio,
      frameRate,
      voiceType,
      cameraMotion,
      subtitles,
      backgroundMusic,
      status: 'generating',
      createdAt: new Date().toISOString(),
      userId: 'demo-user',
    };

    addProject(project);

    // Simulate generation
    setTimeout(() => {
      setIsGenerating(false);
      project.status = 'completed';
      project.outputUrl = '#';
      project.thumbnailUrl = '#';
    }, 3000);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">AI Video Studio</h1>
            <p className="text-surface-400 mt-1">Generate cinematic videos with AI — just describe what you want.</p>
          </div>
        </div>

        {/* Generator */}
        <Card>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Prompt input */}
            <div className="lg:col-span-2 space-y-4">
              <div>
                <label className="block text-sm font-medium text-surface-300 mb-1.5">Video Prompt</label>
                <textarea
                  value={prompt}
                  onChange={(e) => handlePromptChange(e.target.value)}
                  placeholder="Describe your video... (e.g., 'Make a lion video')"
                  rows={4}
                  className="w-full px-4 py-3 bg-surface-800 border border-surface-700 rounded-xl text-white placeholder:text-surface-500 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500/50 transition-all resize-none"
                />
              </div>

              {enhancedPrompt && (
                <div className="p-3 rounded-xl bg-blue-500/5 border border-blue-500/20">
                  <div className="flex items-start gap-3">
                    <Wand2 className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" />
                    <div className="flex-1">
                      <p className="text-xs text-blue-400 font-medium mb-1">AI-Enhanced Prompt:</p>
                      <p className="text-sm text-blue-200/80">{enhancedPrompt}</p>
                    </div>
                    <Button size="sm" variant="ghost" onClick={() => setPrompt(enhancedPrompt)}>
                      <Sparkles className="w-3 h-3 mr-1" />
                      Use
                    </Button>
                  </div>
                </div>
              )}
            </div>

            {/* Controls */}
            <div className="space-y-4">
              <Select
                label="Duration"
                value={duration}
                onChange={(e) => setDuration(e.target.value as VideoDuration)}
                options={[
                  { value: '15s', label: '15 Seconds' },
                  { value: '30s', label: '30 Seconds' },
                  { value: '60s', label: '60 Seconds' },
                  { value: '120s', label: '2 Minutes' },
                  { value: 'custom', label: 'Custom' },
                ]}
              />
              <Select
                label="Resolution"
                value={resolution}
                onChange={(e) => setResolution(e.target.value as VideoResolution)}
                options={[
                  { value: '720p', label: '720p HD' },
                  { value: '1080p', label: '1080p Full HD' },
                  { value: '2K', label: '2K QHD' },
                  { value: '4K', label: '4K Ultra HD' },
                ]}
              />
              <Select
                label="Aspect Ratio"
                value={aspectRatio}
                onChange={(e) => setAspectRatio(e.target.value as VideoAspectRatio)}
                options={[
                  { value: '16:9', label: '16:9 Landscape' },
                  { value: '9:16', label: '9:16 Portrait' },
                  { value: '1:1', label: '1:1 Square' },
                  { value: '4:3', label: '4:3 Classic' },
                ]}
              />
            </div>
          </div>

          {/* Advanced controls */}
          <div className="mt-6 pt-6 border-t border-surface-700">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Select
                label="Frame Rate"
                value={String(frameRate)}
                onChange={(e) => setFrameRate(Number(e.target.value) as 24 | 30 | 60)}
                options={[
                  { value: '24', label: '24 fps (Cinematic)' },
                  { value: '30', label: '30 fps (Standard)' },
                  { value: '60', label: '60 fps (Smooth)' },
                ]}
              />
              <Select
                label="Voice Type"
                value={voiceType}
                onChange={(e) => setVoiceType(e.target.value as VoiceType)}
                options={[
                  { value: 'male-professional', label: 'Male (Professional)' },
                  { value: 'male-deep', label: 'Male (Deep)' },
                  { value: 'female-warm', label: 'Female (Warm)' },
                  { value: 'female-energetic', label: 'Female (Energetic)' },
                ]}
              />
              <Select
                label="Camera Motion"
                value={cameraMotion}
                onChange={(e) => setCameraMotion(e.target.value as CameraMotion)}
                options={[
                  { value: 'static', label: 'Static' },
                  { value: 'pan-left', label: 'Pan Left' },
                  { value: 'pan-right', label: 'Pan Right' },
                  { value: 'zoom-in', label: 'Zoom In' },
                  { value: 'zoom-out', label: 'Zoom Out' },
                  { value: 'tracking', label: 'Tracking' },
                ]}
              />
              <Select
                label="Background Music"
                value={backgroundMusic}
                onChange={(e) => setBackgroundMusic(e.target.value)}
                options={[
                  { value: 'none', label: 'None' },
                  { value: 'cinematic', label: 'Cinematic' },
                  { value: 'upbeat', label: 'Upbeat' },
                  { value: 'ambient', label: 'Ambient' },
                  { value: 'dramatic', label: 'Dramatic' },
                ]}
              />
            </div>

            <div className="flex items-center gap-6 mt-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={subtitles}
                  onChange={(e) => setSubtitles(e.target.checked)}
                  className="w-4 h-4 rounded border-surface-600 bg-surface-800 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-sm text-surface-300">Generate Subtitles</span>
              </label>
            </div>
          </div>

          {/* Generate button */}
          <div className="mt-6 flex justify-end">
            <Button
              size="lg"
              onClick={handleGenerate}
              isLoading={isGenerating}
              disabled={!prompt.trim()}
              leftIcon={<Film className="w-5 h-5" />}
            >
              {isGenerating ? 'Generating Video...' : 'Generate Video'}
            </Button>
          </div>
        </Card>

        {/* Recent videos */}
        <div>
          <h2 className="text-lg font-semibold text-white mb-4">Recent Videos</h2>
          {projects.length === 0 ? (
            <div className="text-center py-12 text-surface-500">
              <Film className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>No videos generated yet. Create your first video above.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {projects.map((project) => (
                <Card key={project.id} hover>
                  <div className="aspect-video rounded-xl bg-surface-700 mb-3 flex items-center justify-center">
                    {project.status === 'completed' ? (
                      <div className="w-full h-full rounded-xl bg-gradient-to-br from-blue-600/20 to-purple-600/20 flex items-center justify-center">
                        <Play className="w-12 h-12 text-blue-400 opacity-50" />
                      </div>
                    ) : project.status === 'generating' ? (
                      <Loader2 className="w-8 h-8 text-blue-400 animate-spin" />
                    ) : (
                      <Film className="w-8 h-8 text-surface-500" />
                    )}
                  </div>
                  <h3 className="text-sm font-medium text-white truncate">{project.title}</h3>
                  <div className="flex items-center gap-2 mt-2">
                    <Badge variant={project.status === 'completed' ? 'success' : project.status === 'generating' ? 'warning' : 'default'} size="sm">
                      {project.status}
                    </Badge>
                    <span className="text-xs text-surface-500">{project.resolution}</span>
                    <span className="text-xs text-surface-500">{project.duration}</span>
                  </div>
                  {project.status === 'completed' && (
                    <div className="flex items-center gap-2 mt-3">
                      <Button size="sm" variant="secondary" className="flex-1">
                        <Play className="w-3 h-3 mr-1" />
                        Play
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
