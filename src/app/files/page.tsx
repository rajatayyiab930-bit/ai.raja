'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import { useFileStore } from '@/store';
import { formatBytes, generateId } from '@/lib/utils';
import type { RJAFile, Folder } from '@/types';
import {
  Folder as FolderIcon,
  File,
  Upload,
  Plus,
  Download,
  Trash2,
  Image,
  Film,
  FileText,
  Music,
  Archive,
  Search,
} from 'lucide-react';

const fileTypeIcons: Record<string, React.ReactNode> = {
  image: <Image className="w-5 h-5 text-purple-400" />,
  video: <Film className="w-5 h-5 text-blue-400" />,
  document: <FileText className="w-5 h-5 text-amber-400" />,
  audio: <Music className="w-5 h-5 text-emerald-400" />,
  archive: <Archive className="w-5 h-5 text-red-400" />,
};

export default function FilesPage() {
  const { files, folders, currentFolder, addFile, addFolder, setCurrentFolder } = useFileStore();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredFiles = files.filter(f =>
    f.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleUpload = () => {
    const mockFile: RJAFile = {
      id: generateId(),
      name: `file-${files.length + 1}.png`,
      type: 'image/png',
      size: Math.random() * 5000000,
      url: '#',
      folderId: currentFolder?.id,
      createdAt: new Date().toISOString(),
      userId: 'demo-user',
    };
    addFile(mockFile);
  };

  const handleNewFolder = () => {
    const folder: Folder = {
      id: generateId(),
      name: `New Folder ${folders.length + 1}`,
      parentId: currentFolder?.id,
      createdAt: new Date().toISOString(),
      userId: 'demo-user',
    };
    addFolder(folder);
  };

  const getFileIcon = (type: string) => {
    const category = type.split('/')[0];
    return fileTypeIcons[category] || <File className="w-5 h-5 text-surface-400" />;
  };

  return (
    <DashboardLayout>
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">File Manager</h1>
            <p className="text-surface-400 mt-1">Manage your AI-generated assets and uploaded files.</p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="secondary" onClick={handleNewFolder} leftIcon={<Plus className="w-4 h-4" />}>
              New Folder
            </Button>
            <Button onClick={handleUpload} leftIcon={<Upload className="w-4 h-4" />}>
              Upload
            </Button>
          </div>
        </div>

        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm">
          <button
            onClick={() => setCurrentFolder(null)}
            className="text-blue-400 hover:text-blue-300 transition-colors"
          >
            Root
          </button>
          {currentFolder && (
            <>
              <span className="text-surface-600">/</span>
              <span className="text-white">{currentFolder.name}</span>
            </>
          )}
        </div>

        {/* Search */}
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search files..."
            className="w-full pl-10 pr-4 py-2.5 bg-surface-800 border border-surface-700 rounded-xl text-white placeholder:text-surface-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          />
        </div>

        {/* Folders */}
        {folders.length > 0 && (
          <div>
            <h2 className="text-sm font-medium text-surface-400 mb-3">Folders</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
              {folders.map((folder) => (
                <button
                  key={folder.id}
                  onClick={() => setCurrentFolder(folder)}
                  className="p-4 rounded-xl bg-surface-800 border border-surface-700 hover:border-surface-600 hover:bg-surface-750 transition-all text-center group"
                >
                  <FolderIcon className="w-8 h-8 text-blue-400 mx-auto mb-2" />
                  <p className="text-xs text-surface-300 truncate">{folder.name}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Files grid */}
        {filteredFiles.length === 0 ? (
          <div className="text-center py-16">
            <File className="w-16 h-16 mx-auto mb-4 text-surface-600" />
            <h3 className="text-lg font-medium text-white mb-2">No files yet</h3>
            <p className="text-surface-400 mb-6">Upload files or generate content to see them here.</p>
            <Button onClick={handleUpload} leftIcon={<Upload className="w-4 h-4" />}>Upload File</Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {filteredFiles.map((file) => (
              <div
                key={file.id}
                className="flex items-center gap-3 p-3 rounded-xl bg-surface-800 border border-surface-700 hover:border-surface-600 transition-all group"
              >
                {getFileIcon(file.type)}
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-white truncate">{file.name}</p>
                  <p className="text-xs text-surface-500">{formatBytes(file.size)}</p>
                </div>
                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="p-1.5 rounded-lg hover:bg-surface-700 text-surface-400 hover:text-white">
                    <Download className="w-3.5 h-3.5" />
                  </button>
                  <button className="p-1.5 rounded-lg hover:bg-surface-700 text-red-400">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Storage info */}
        <Card>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-medium text-white">Storage</h3>
            <span className="text-xs text-surface-400">2.3 GB / 10 GB used</span>
          </div>
          <div className="w-full h-2 bg-surface-700 rounded-full overflow-hidden">
            <div className="w-[23%] h-full bg-gradient-to-r from-blue-500 to-blue-600 rounded-full" />
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
}
