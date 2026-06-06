'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Sparkles, ArrowRight, Video, Image, Search, MessageSquare, Brain, Zap } from 'lucide-react';

export default function HomePage() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => router.push('/dashboard'), 2000);
    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="min-h-screen bg-surface-900 flex flex-col items-center justify-center relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-600/5 via-transparent to-transparent" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />

      {/* Animated grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.03)_1px,transparent_1px)] bg-[size:64px_64px]" />

      <div className="relative z-10 text-center">
        {/* Logo */}
        <div className="flex items-center justify-center mb-8">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-600 to-blue-800 shadow-2xl shadow-blue-600/30 flex items-center justify-center animate-float">
            <Sparkles className="w-10 h-10 text-white" />
          </div>
        </div>

        <h1 className="text-6xl font-bold text-white mb-4 tracking-tight">
          RJA <span className="text-gradient">AI</span>
        </h1>
        <p className="text-xl text-surface-400 mb-8 max-w-lg">
          Ultimate AI Ecosystem — Your personal AI operating system
        </p>

        {/* Features preview */}
        <div className="flex items-center justify-center gap-6 mb-12">
          {[
            { icon: Video, label: 'Video Studio' },
            { icon: Image, label: 'Image Studio' },
            { icon: Search, label: 'Research' },
            { icon: MessageSquare, label: 'AI Chat' },
            { icon: Brain, label: 'Smart Prompts' },
            { icon: Zap, label: 'AI Brain' },
          ].map(({ icon: Icon, label }) => (
            <div key={label} className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 rounded-xl bg-surface-800 border border-surface-700 flex items-center justify-center">
                <Icon className="w-5 h-5 text-blue-400" />
              </div>
              <span className="text-xs text-surface-500">{label}</span>
            </div>
          ))}
        </div>

        {/* Loading indicator */}
        <div className="flex items-center justify-center gap-2 text-surface-500">
          <div className="typing-dot" />
          <div className="typing-dot" />
          <div className="typing-dot" />
        </div>
        <p className="text-sm text-surface-500 mt-3">Initializing AI Ecosystem...</p>
      </div>
    </div>
  );
}
