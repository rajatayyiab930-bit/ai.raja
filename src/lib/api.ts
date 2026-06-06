import type {
  User,
  ChatSession,
  Message,
  VideoProject,
  ImageProject,
  ResearchNote,
  PromptTemplate,
  RJAFile,
  Folder,
  Project,
  DashboardStats,
  UserSettings,
  AIAssistantRole,
  AIResponse,
} from '@/types';
import { generateId } from './utils';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

async function fetchAPI<T>(
  endpoint: string,
  options?: RequestInit
): Promise<T> {
  const res = await fetch(`${API_BASE}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
    ...options,
  });

  if (!res.ok) {
    throw new Error(`API Error: ${res.status} ${res.statusText}`);
  }

  return res.json();
}

// ===== Auth API =====
export const authAPI = {
  login: async (email: string, password: string) =>
    fetchAPI<{ user: User; token: string }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),

  register: async (name: string, email: string, password: string) =>
    fetchAPI<{ user: User; token: string }>('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password }),
    }),

  getProfile: () => fetchAPI<User>('/auth/profile'),

  updateProfile: (data: Partial<User>) =>
    fetchAPI<User>('/auth/profile', {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
};

// ===== Chat API =====
export const chatAPI = {
  getSessions: () => fetchAPI<ChatSession[]>('/chat/sessions'),

  getSession: (id: string) => fetchAPI<ChatSession>(`/chat/sessions/${id}`),

  sendMessage: async (
    message: string,
    role: AIAssistantRole,
    sessionId?: string
  ): Promise<AIResponse> => {
    return fetchAPI<AIResponse>('/chat/message', {
      method: 'POST',
      body: JSON.stringify({ message, role, sessionId }),
    });
  },

  createSession: (title: string) =>
    fetchAPI<ChatSession>('/chat/sessions', {
      method: 'POST',
      body: JSON.stringify({ title }),
    }),

  deleteSession: (id: string) =>
    fetchAPI<void>(`/chat/sessions/${id}`, { method: 'DELETE' }),
};

// ===== Video API =====
export const videoAPI = {
  list: () => fetchAPI<VideoProject[]>('/videos'),

  get: (id: string) => fetchAPI<VideoProject>(`/videos/${id}`),

  create: (data: Partial<VideoProject>) =>
    fetchAPI<VideoProject>('/videos', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  update: (id: string, data: Partial<VideoProject>) =>
    fetchAPI<VideoProject>(`/videos/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  delete: (id: string) =>
    fetchAPI<void>(`/videos/${id}`, { method: 'DELETE' }),

  generate: (id: string) =>
    fetchAPI<{ status: string; outputUrl?: string }>(`/videos/${id}/generate`, {
      method: 'POST',
    }),
};

// ===== Image API =====
export const imageAPI = {
  list: () => fetchAPI<ImageProject[]>('/images'),

  get: (id: string) => fetchAPI<ImageProject>(`/images/${id}`),

  create: (data: Partial<ImageProject>) =>
    fetchAPI<ImageProject>('/images', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  update: (id: string, data: Partial<ImageProject>) =>
    fetchAPI<ImageProject>(`/images/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  delete: (id: string) =>
    fetchAPI<void>(`/images/${id}`, { method: 'DELETE' }),

  generate: (id: string) =>
    fetchAPI<{ status: string; outputUrl?: string }>(`/images/${id}/generate`, {
      method: 'POST',
    }),

  enhance: (id: string) =>
    fetchAPI<{ status: string; outputUrl?: string }>(`/images/${id}/enhance`, {
      method: 'POST',
    }),
};

// ===== Research API =====
export const researchAPI = {
  getNotes: () => fetchAPI<ResearchNote[]>('/research'),

  getNote: (id: string) => fetchAPI<ResearchNote>(`/research/${id}`),

  createNote: (data: Partial<ResearchNote>) =>
    fetchAPI<ResearchNote>('/research', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  updateNote: (id: string, data: Partial<ResearchNote>) =>
    fetchAPI<ResearchNote>(`/research/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  deleteNote: (id: string) =>
    fetchAPI<void>(`/research/${id}`, { method: 'DELETE' }),

  search: (query: string) =>
    fetchAPI<{ results: ResearchNote[] }>(`/research/search?q=${encodeURIComponent(query)}`),
};

// ===== Prompt Library API =====
export const promptAPI = {
  list: () => fetchAPI<PromptTemplate[]>('/prompts'),

  get: (id: string) => fetchAPI<PromptTemplate>(`/prompts/${id}`),

  create: (data: Partial<PromptTemplate>) =>
    fetchAPI<PromptTemplate>('/prompts', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  update: (id: string, data: Partial<PromptTemplate>) =>
    fetchAPI<PromptTemplate>(`/prompts/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  delete: (id: string) =>
    fetchAPI<void>(`/prompts/${id}`, { method: 'DELETE' }),
};

// ===== File API =====
export const fileAPI = {
  list: (folderId?: string) =>
    fetchAPI<{ files: RJAFile[]; folders: Folder[] }>(
      `/files${folderId ? `?folderId=${folderId}` : ''}`
    ),

  upload: async (file: File, folderId?: string): Promise<RJAFile> => {
    const formData = new FormData();
    formData.append('file', file);
    if (folderId) formData.append('folderId', folderId);

    const res = await fetch(`${API_BASE}/files/upload`, {
      method: 'POST',
      body: formData,
    });

    if (!res.ok) throw new Error('Upload failed');
    return res.json();
  },

  delete: (id: string) =>
    fetchAPI<void>(`/files/${id}`, { method: 'DELETE' }),

  createFolder: (name: string, parentId?: string) =>
    fetchAPI<Folder>('/files/folders', {
      method: 'POST',
      body: JSON.stringify({ name, parentId }),
    }),
};

// ===== Project API =====
export const projectAPI = {
  list: () => fetchAPI<Project[]>('/projects'),

  get: (id: string) => fetchAPI<Project>(`/projects/${id}`),

  create: (data: Partial<Project>) =>
    fetchAPI<Project>('/projects', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  update: (id: string, data: Partial<Project>) =>
    fetchAPI<Project>(`/projects/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  delete: (id: string) =>
    fetchAPI<void>(`/projects/${id}`, { method: 'DELETE' }),
};

// ===== Dashboard API =====
export const dashboardAPI = {
  getStats: () => fetchAPI<DashboardStats>('/dashboard/stats'),
};

// ===== Settings API =====
export const settingsAPI = {
  get: () => fetchAPI<UserSettings>('/settings'),

  update: (data: Partial<UserSettings>) =>
    fetchAPI<UserSettings>('/settings', {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
};

// ===== Mock API for demo mode =====
const mockDelay = () => new Promise(resolve => setTimeout(resolve, 800));

export const mockAPI = {
  generateVideo: async (prompt: string): Promise<VideoProject> => {
    await mockDelay();
    return {
      id: generateId(),
      title: prompt,
      prompt,
      enhancedPrompt: prompt,
      duration: '30s',
      resolution: '1080p',
      aspectRatio: '16:9',
      frameRate: 30,
      voiceType: 'male-professional',
      cameraMotion: 'static',
      subtitles: true,
      backgroundMusic: 'cinematic',
      status: 'completed',
      outputUrl: '/assets/sample-video.mp4',
      thumbnailUrl: '/assets/sample-thumbnail.jpg',
      createdAt: new Date().toISOString(),
      userId: 'demo-user',
    };
  },

  generateImage: async (prompt: string): Promise<ImageProject> => {
    await mockDelay();
    return {
      id: generateId(),
      title: prompt,
      prompt,
      enhancedPrompt: prompt,
      quality: '4K',
      style: 'realistic',
      width: 1920,
      height: 1080,
      status: 'completed',
      outputUrl: '/assets/sample-image.png',
      createdAt: new Date().toISOString(),
      userId: 'demo-user',
    };
  },

  getDashboardStats: async (): Promise<DashboardStats> => {
    await mockDelay(500);
    return {
      videosCreated: 12,
      imagesCreated: 48,
      projectsCreated: 7,
      storageUsed: 2_456_000_000,
      storageLimit: 10_737_418_240,
      recentActivity: [
        { id: '1', type: 'video', action: 'created', title: 'Mountain Landscape', timestamp: new Date().toISOString() },
        { id: '2', type: 'image', action: 'generated', title: 'Sunset Portrait', timestamp: new Date(Date.now() - 3600000).toISOString() },
        { id: '3', type: 'project', action: 'updated', title: 'Marketing Campaign', timestamp: new Date(Date.now() - 7200000).toISOString() },
      ],
    };
  },

  getChatResponse: async (message: string, role: AIAssistantRole): Promise<AIResponse> => {
    await mockDelay(1500);
    const { generateAIResponse } = await import('./ai-brain');
    return generateAIResponse(message, role, []);
  },
};
