// ===== User Types =====
export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  role: 'user' | 'admin';
  createdAt: string;
  storageUsed: number;
  storageLimit: number;
}

// ===== Chat Types =====
export interface Message {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
  metadata?: Record<string, unknown>;
}

export interface ChatSession {
  id: string;
  title: string;
  messages: Message[];
  model: string;
  createdAt: string;
  updatedAt: string;
  userId: string;
}

// ===== AI Assistant Types =====
export type AIAssistantRole =
  | 'Research Expert'
  | 'Software Engineer'
  | 'AI Engineer'
  | 'Video Creator'
  | 'Graphic Designer'
  | 'Prompt Engineer'
  | 'Content Writer'
  | 'Business Consultant'
  | 'Data Analyst';

export interface AIResponse {
  content: string;
  role: AIAssistantRole;
  suggestions?: string[];
  improvedPrompt?: string;
  confidence: number;
}

// ===== Video Studio Types =====
export type VideoResolution = '720p' | '1080p' | '2K' | '4K';
export type VideoAspectRatio = '16:9' | '9:16' | '1:1' | '4:3';
export type VideoDuration = '15s' | '30s' | '60s' | '120s' | 'custom';
export type CameraMotion = 'static' | 'pan-left' | 'pan-right' | 'zoom-in' | 'zoom-out' | 'dolly' | 'tracking';
export type VoiceType = 'male-deep' | 'male-professional' | 'female-warm' | 'female-energetic' | 'celebrity' | 'custom';

export interface VideoProject {
  id: string;
  title: string;
  prompt: string;
  enhancedPrompt?: string;
  duration: VideoDuration;
  resolution: VideoResolution;
  aspectRatio: VideoAspectRatio;
  frameRate: 24 | 30 | 60;
  voiceType: VoiceType;
  cameraMotion: CameraMotion;
  subtitles: boolean;
  backgroundMusic: string;
  status: 'draft' | 'generating' | 'completed' | 'failed';
  outputUrl?: string;
  thumbnailUrl?: string;
  createdAt: string;
  userId: string;
}

// ===== Image Studio Types =====
export type ImageQuality = 'HD' | '2K' | '4K' | 'Ultra HD';
export type ImageStyle = 'realistic' | 'cinematic' | 'anime' | 'digital-art' | 'oil-painting' | '3d-render' | 'sketch' | 'pixel-art';

export interface ImageProject {
  id: string;
  title: string;
  prompt: string;
  enhancedPrompt?: string;
  quality: ImageQuality;
  style: ImageStyle;
  width: number;
  height: number;
  status: 'draft' | 'generating' | 'completed' | 'failed';
  outputUrl?: string;
  createdAt: string;
  userId: string;
}

// ===== Research Types =====
export interface ResearchNote {
  id: string;
  title: string;
  content: string;
  sources: ResearchSource[];
  tags: string[];
  createdAt: string;
  updatedAt: string;
  userId: string;
}

export interface ResearchSource {
  url: string;
  title: string;
  snippet: string;
  relevance: number;
}

// ===== Prompt Library Types =====
export interface PromptTemplate {
  id: string;
  title: string;
  content: string;
  category: 'video' | 'image' | 'text' | 'code' | 'research' | 'business';
  tags: string[];
  isPublic: boolean;
  usageCount: number;
  createdAt: string;
  userId: string;
}

// ===== File Types =====
export interface RJAFile {
  id: string;
  name: string;
  type: string;
  size: number;
  url: string;
  folderId?: string;
  createdAt: string;
  userId: string;
}

export interface Folder {
  id: string;
  name: string;
  parentId?: string;
  createdAt: string;
  userId: string;
}

// ===== Project Types =====
export type ProjectType = 'video' | 'image' | 'business' | 'coding' | 'research';

export interface Project {
  id: string;
  title: string;
  description: string;
  type: ProjectType;
  status: 'active' | 'archived' | 'completed';
  thumbnailUrl?: string;
  createdAt: string;
  updatedAt: string;
  userId: string;
}

// ===== Dashboard Types =====
export interface DashboardStats {
  videosCreated: number;
  imagesCreated: number;
  projectsCreated: number;
  storageUsed: number;
  storageLimit: number;
  recentActivity: ActivityItem[];
}

export interface ActivityItem {
  id: string;
  type: 'video' | 'image' | 'project' | 'research' | 'file';
  action: string;
  title: string;
  timestamp: string;
}

// ===== Settings Types =====
export interface UserSettings {
  theme: 'dark' | 'light' | 'system';
  language: string;
  notifications: boolean;
  autoSave: boolean;
  defaultModel: string;
  apiKeys: {
    openai?: string;
    stability?: string;
    replicate?: string;
  };
}

// ===== AI Self-Improvement =====
export interface QualityCheck {
  accurate: boolean;
  useful: boolean;
  canImprove: boolean;
  betterPrompt?: string;
  betterFormat?: string;
  score: number;
}
