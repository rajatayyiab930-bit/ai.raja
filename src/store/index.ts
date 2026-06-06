import { create } from 'zustand';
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
} from '@/types';

// ===== Auth Store =====
interface AuthStore {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (user: User, token: string) => void;
  logout: () => void;
  setUser: (user: User) => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  token: null,
  isAuthenticated: false,
  login: (user, token) => set({ user, token, isAuthenticated: true }),
  logout: () => set({ user: null, token: null, isAuthenticated: false }),
  setUser: (user) => set({ user }),
}));

// ===== Theme Store =====
interface ThemeStore {
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  setTheme: (theme: 'dark' | 'light') => void;
}

export const useThemeStore = create<ThemeStore>((set) => ({
  theme: 'dark',
  toggleTheme: () => set((state) => ({ theme: state.theme === 'dark' ? 'light' : 'dark' })),
  setTheme: (theme) => set({ theme }),
}));

// ===== Chat Store =====
interface ChatStore {
  sessions: ChatSession[];
  activeSession: ChatSession | null;
  messages: Message[];
  isTyping: boolean;
  activeRole: AIAssistantRole;
  setSessions: (sessions: ChatSession[]) => void;
  setActiveSession: (session: ChatSession | null) => void;
  setMessages: (messages: Message[]) => void;
  addMessage: (message: Message) => void;
  setIsTyping: (typing: boolean) => void;
  setActiveRole: (role: AIAssistantRole) => void;
}

export const useChatStore = create<ChatStore>((set) => ({
  sessions: [],
  activeSession: null,
  messages: [],
  isTyping: false,
  activeRole: 'AI Engineer',
  setSessions: (sessions) => set({ sessions }),
  setActiveSession: (session) => set({ activeSession: session }),
  setMessages: (messages) => set({ messages }),
  addMessage: (message) => set((state) => ({ messages: [...state.messages, message] })),
  setIsTyping: (isTyping) => set({ isTyping }),
  setActiveRole: (activeRole) => set({ activeRole }),
}));

// ===== Dashboard Store =====
interface DashboardStore {
  stats: DashboardStats | null;
  isLoading: boolean;
  setStats: (stats: DashboardStats) => void;
  setLoading: (loading: boolean) => void;
}

export const useDashboardStore = create<DashboardStore>((set) => ({
  stats: null,
  isLoading: true,
  setStats: (stats) => set({ stats, isLoading: false }),
  setLoading: (isLoading) => set({ isLoading }),
}));

// ===== Video Store =====
interface VideoStore {
  projects: VideoProject[];
  activeProject: VideoProject | null;
  isGenerating: boolean;
  setProjects: (projects: VideoProject[]) => void;
  addProject: (project: VideoProject) => void;
  setActiveProject: (project: VideoProject | null) => void;
  setIsGenerating: (generating: boolean) => void;
}

export const useVideoStore = create<VideoStore>((set) => ({
  projects: [],
  activeProject: null,
  isGenerating: false,
  setProjects: (projects) => set({ projects }),
  addProject: (project) => set((state) => ({ projects: [project, ...state.projects] })),
  setActiveProject: (project) => set({ activeProject: project }),
  setIsGenerating: (isGenerating) => set({ isGenerating }),
}));

// ===== Image Store =====
interface ImageStore {
  projects: ImageProject[];
  activeProject: ImageProject | null;
  isGenerating: boolean;
  setProjects: (projects: ImageProject[]) => void;
  addProject: (project: ImageProject) => void;
  setActiveProject: (project: ImageProject | null) => void;
  setIsGenerating: (generating: boolean) => void;
}

export const useImageStore = create<ImageStore>((set) => ({
  projects: [],
  activeProject: null,
  isGenerating: false,
  setProjects: (projects) => set({ projects }),
  addProject: (project) => set((state) => ({ projects: [project, ...state.projects] })),
  setActiveProject: (project) => set({ activeProject: project }),
  setIsGenerating: (isGenerating) => set({ isGenerating }),
}));

// ===== Research Store =====
interface ResearchStore {
  notes: ResearchNote[];
  activeNote: ResearchNote | null;
  setNotes: (notes: ResearchNote[]) => void;
  addNote: (note: ResearchNote) => void;
  setActiveNote: (note: ResearchNote | null) => void;
}

export const useResearchStore = create<ResearchStore>((set) => ({
  notes: [],
  activeNote: null,
  setNotes: (notes) => set({ notes }),
  addNote: (note) => set((state) => ({ notes: [note, ...state.notes] })),
  setActiveNote: (note) => set({ activeNote: note }),
}));

// ===== File Store =====
interface FileStore {
  files: RJAFile[];
  folders: Folder[];
  currentFolder: Folder | null;
  setFiles: (files: RJAFile[]) => void;
  setFolders: (folders: Folder[]) => void;
  addFile: (file: RJAFile) => void;
  addFolder: (folder: Folder) => void;
  setCurrentFolder: (folder: Folder | null) => void;
  removeFile: (id: string) => void;
}

export const useFileStore = create<FileStore>((set) => ({
  files: [],
  folders: [],
  currentFolder: null,
  setFiles: (files) => set({ files }),
  setFolders: (folders) => set({ folders }),
  addFile: (file) => set((state) => ({ files: [...state.files, file] })),
  addFolder: (folder) => set((state) => ({ folders: [...state.folders, folder] })),
  setCurrentFolder: (folder) => set({ currentFolder: folder }),
  removeFile: (id) => set((state) => ({ files: state.files.filter(f => f.id !== id) })),
}));

// ===== Project Store =====
interface ProjectStore {
  projects: Project[];
  activeProject: Project | null;
  setProjects: (projects: Project[]) => void;
  addProject: (project: Project) => void;
  setActiveProject: (project: Project | null) => void;
}

export const useProjectStore = create<ProjectStore>((set) => ({
  projects: [],
  activeProject: null,
  setProjects: (projects) => set({ projects }),
  addProject: (project) => set((state) => ({ projects: [project, ...state.projects] })),
  setActiveProject: (project) => set({ activeProject: project }),
}));

// ===== Settings Store =====
interface SettingsStore {
  settings: UserSettings;
  setSettings: (settings: UserSettings) => void;
  updateSettings: (data: Partial<UserSettings>) => void;
}

export const useSettingsStore = create<SettingsStore>((set) => ({
  settings: {
    theme: 'dark',
    language: 'en',
    notifications: true,
    autoSave: true,
    defaultModel: 'llama-3',
    apiKeys: {},
  },
  setSettings: (settings) => set({ settings }),
  updateSettings: (data) => set((state) => ({ settings: { ...state.settings, ...data } })),
}));
