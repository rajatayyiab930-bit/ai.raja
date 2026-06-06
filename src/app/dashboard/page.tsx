'use client';

import { useEffect, useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import { cn, formatBytes } from '@/lib/utils';
import { useDashboardStore } from '@/store';
import { mockAPI } from '@/lib/api';
import {
  Film,
  Image,
  FolderKanban,
  HardDrive,
  TrendingUp,
  Clock,
  Sparkles,
  ArrowRight,
  Zap,
  Brain,
} from 'lucide-react';
import Link from 'next/link';

const quickActions = [
  { label: 'Create Video', href: '/video-studio', icon: Film, color: 'from-blue-600 to-blue-800' },
  { label: 'Generate Image', href: '/image-studio', icon: Image, color: 'from-purple-600 to-purple-800' },
  { label: 'Start Research', href: '/research', icon: Brain, color: 'from-emerald-600 to-emerald-800' },
  { label: 'AI Chat', href: '/chat', icon: Sparkles, color: 'from-amber-600 to-amber-800' },
];

export default function DashboardPage() {
  const { stats, isLoading, setStats, setLoading } = useDashboardStore();

  useEffect(() => {
    setLoading(true);
    mockAPI.getDashboardStats().then((data) => {
      setStats(data);
    });
  }, [setStats, setLoading]);

  const statCards = [
    { label: 'Videos Created', value: stats?.videosCreated ?? 0, icon: Film, color: 'text-blue-400', bg: 'bg-blue-500/10' },
    { label: 'Images Created', value: stats?.imagesCreated ?? 0, icon: Image, color: 'text-purple-400', bg: 'bg-purple-500/10' },
    { label: 'Projects Created', value: stats?.projectsCreated ?? 0, icon: FolderKanban, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
    { label: 'Storage Used', value: stats ? formatBytes(stats.storageUsed) : '0 B', icon: HardDrive, color: 'text-amber-400', bg: 'bg-amber-500/10' },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8 animate-fade-in">
        {/* Welcome header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">Welcome to RJA AI</h1>
            <p className="text-surface-400 mt-1">Your ultimate AI ecosystem is ready.</p>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-500/10 border border-blue-500/20">
            <Zap className="w-4 h-4 text-blue-400" />
            <span className="text-sm text-blue-400 font-medium">Pro Plan</span>
          </div>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {statCards.map((stat) => (
            <Card key={stat.label} glow hover>
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-surface-400">{stat.label}</p>
                  <p className="text-2xl font-bold text-white mt-1">{stat.value}</p>
                </div>
                <div className={cn('p-3 rounded-xl', stat.bg)}>
                  <stat.icon className={cn('w-5 h-5', stat.color)} />
                </div>
              </div>
              <div className="mt-4 flex items-center gap-1 text-xs text-surface-500">
                <TrendingUp className="w-3 h-3" />
                <span>+12% this week</span>
              </div>
            </Card>
          ))}
        </div>

        {/* Quick actions */}
        <div>
          <h2 className="text-lg font-semibold text-white mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {quickActions.map((action) => (
              <Link key={action.label} href={action.href}>
                <Card hover className="group relative overflow-hidden">
                  <div className={cn('absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br', action.color)} />
                  <div className="relative z-10">
                    <div className={cn('w-12 h-12 rounded-xl flex items-center justify-center bg-white/10 backdrop-blur-sm mb-3')}>
                      <action.icon className="w-6 h-6 text-white" />
                    </div>
                    <p className="text-white font-medium">{action.label}</p>
                    <div className="flex items-center gap-1 mt-2 text-white/60 text-sm">
                      <span>Get started</span>
                      <ArrowRight className="w-3 h-3" />
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>

        {/* Recent activity */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-white">Recent Activity</h2>
            <Badge variant="info" size="sm">
              <Clock className="w-3 h-3 mr-1" />
              Live
            </Badge>
          </div>
          <div className="space-y-3">
            {stats?.recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-center gap-4 p-3 rounded-xl bg-surface-800/50 hover:bg-surface-800 transition-colors">
                <div className={cn(
                  'w-10 h-10 rounded-xl flex items-center justify-center',
                  activity.type === 'video' && 'bg-blue-500/10 text-blue-400',
                  activity.type === 'image' && 'bg-purple-500/10 text-purple-400',
                  activity.type === 'project' && 'bg-emerald-500/10 text-emerald-400',
                  activity.type === 'research' && 'bg-amber-500/10 text-amber-400',
                  activity.type === 'file' && 'bg-surface-700 text-surface-300'
                )}>
                  {activity.type === 'video' && <Film className="w-5 h-5" />}
                  {activity.type === 'image' && <Image className="w-5 h-5" />}
                  {activity.type === 'project' && <FolderKanban className="w-5 h-5" />}
                  {activity.type === 'research' && <Brain className="w-5 h-5" />}
                  {activity.type === 'file' && <HardDrive className="w-5 h-5" />}
                </div>
                <div className="flex-1">
                  <p className="text-sm text-white">
                    <span className="capitalize">{activity.action}</span>{' '}
                    <span className="text-surface-400">{activity.title}</span>
                  </p>
                  <p className="text-xs text-surface-500 mt-0.5">
                    {new Date(activity.timestamp).toLocaleTimeString()}
                  </p>
                </div>
                <Badge variant={activity.type === 'video' ? 'info' : activity.type === 'image' ? 'success' : 'default'} size="sm">
                  {activity.type}
                </Badge>
              </div>
            ))}
          </div>
        </Card>

        {/* AI Brain Status */}
        <Card className="bg-gradient-to-r from-blue-600/5 to-purple-600/5 border-blue-500/10">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
              <Brain className="w-7 h-7 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-white font-semibold">AI Self-Improvement Active</h3>
              <p className="text-sm text-surface-400 mt-1">
                RJA AI is automatically enhancing prompts, optimizing outputs, and improving response quality.
              </p>
            </div>
            <Badge variant="success" size="md">
              <Zap className="w-3 h-3 mr-1" />
              Active
            </Badge>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
}
