'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import { useSettingsStore } from '@/store';
import {
  Settings,
  Moon,
  Sun,
  Bell,
  Key,
  Database,
  Save,
  Shield,
  User,
  Palette,
} from 'lucide-react';

export default function SettingsPage() {
  const { settings, updateSettings } = useSettingsStore();
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <DashboardLayout>
      <div className="max-w-3xl mx-auto space-y-6 animate-fade-in">
        <div>
          <h1 className="text-2xl font-bold text-white">Settings</h1>
          <p className="text-surface-400 mt-1">Customize your RJA AI experience.</p>
        </div>

        {/* Appearance */}
        <Card>
          <div className="flex items-center gap-3 mb-6">
            <Palette className="w-5 h-5 text-blue-400" />
            <h2 className="text-lg font-semibold text-white">Appearance</h2>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-surface-300 mb-2">Theme</label>
              <div className="flex gap-3">
                <button
                  onClick={() => updateSettings({ theme: 'dark' })}
                  className={`flex items-center gap-2 px-4 py-3 rounded-xl border text-sm transition-all ${
                    settings.theme === 'dark'
                      ? 'border-blue-500 bg-blue-500/10 text-blue-400'
                      : 'border-surface-700 bg-surface-800 text-surface-400 hover:border-surface-600'
                  }`}
                >
                  <Moon className="w-4 h-4" />
                  Dark Mode
                </button>
                <button
                  onClick={() => updateSettings({ theme: 'light' })}
                  className={`flex items-center gap-2 px-4 py-3 rounded-xl border text-sm transition-all ${
                    settings.theme === 'light'
                      ? 'border-blue-500 bg-blue-500/10 text-blue-400'
                      : 'border-surface-700 bg-surface-800 text-surface-400 hover:border-surface-600'
                  }`}
                >
                  <Sun className="w-4 h-4" />
                  Light Mode
                </button>
              </div>
            </div>
            <Select
              label="Language"
              value={settings.language}
              onChange={(e) => updateSettings({ language: e.target.value })}
              options={[
                { value: 'en', label: 'English' },
                { value: 'es', label: 'Spanish' },
                { value: 'fr', label: 'French' },
                { value: 'de', label: 'German' },
                { value: 'ja', label: 'Japanese' },
              ]}
            />
          </div>
        </Card>

        {/* AI Configuration */}
        <Card>
          <div className="flex items-center gap-3 mb-6">
            <Database className="w-5 h-5 text-purple-400" />
            <h2 className="text-lg font-semibold text-white">AI Configuration</h2>
          </div>
          <div className="space-y-4">
            <Select
              label="Default AI Model"
              value={settings.defaultModel}
              onChange={(e) => updateSettings({ defaultModel: e.target.value })}
              options={[
                { value: 'llama-3', label: 'Llama 3 (Open Source)' },
                { value: 'qwen-2', label: 'Qwen 2 (Open Source)' },
                { value: 'mistral', label: 'Mistral (Open Source)' },
                { value: 'gpt-4', label: 'GPT-4 (OpenAI)' },
              ]}
            />
            <div>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.autoSave}
                  onChange={(e) => updateSettings({ autoSave: e.target.checked })}
                  className="w-4 h-4 rounded border-surface-600 bg-surface-800 text-blue-600"
                />
                <span className="text-sm text-surface-300">Auto-save projects</span>
              </label>
            </div>
          </div>
        </Card>

        {/* API Keys */}
        <Card>
          <div className="flex items-center gap-3 mb-6">
            <Key className="w-5 h-5 text-amber-400" />
            <h2 className="text-lg font-semibold text-white">API Keys</h2>
          </div>
          <div className="space-y-4">
            <Input
              label="OpenAI API Key"
              type="password"
              placeholder="sk-..."
              value={settings.apiKeys.openai || ''}
              onChange={(e) => updateSettings({ apiKeys: { ...settings.apiKeys, openai: e.target.value } })}
            />
            <Input
              label="Stability AI Key"
              type="password"
              placeholder="st-..."
              value={settings.apiKeys.stability || ''}
              onChange={(e) => updateSettings({ apiKeys: { ...settings.apiKeys, stability: e.target.value } })}
            />
            <Input
              label="Replicate API Key"
              type="password"
              placeholder="r-..."
              value={settings.apiKeys.replicate || ''}
              onChange={(e) => updateSettings({ apiKeys: { ...settings.apiKeys, replicate: e.target.value } })}
            />
          </div>
        </Card>

        {/* Notifications */}
        <Card>
          <div className="flex items-center gap-3 mb-6">
            <Bell className="w-5 h-5 text-emerald-400" />
            <h2 className="text-lg font-semibold text-white">Notifications</h2>
          </div>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={settings.notifications}
              onChange={(e) => updateSettings({ notifications: e.target.checked })}
              className="w-4 h-4 rounded border-surface-600 bg-surface-800 text-blue-600"
            />
            <span className="text-sm text-surface-300">Enable notifications</span>
          </label>
        </Card>

        {/* Security */}
        <Card>
          <div className="flex items-center gap-3 mb-6">
            <Shield className="w-5 h-5 text-red-400" />
            <h2 className="text-lg font-semibold text-white">Security</h2>
          </div>
          <div className="space-y-4">
            <Input label="Current Password" type="password" placeholder="Enter current password" />
            <Input label="New Password" type="password" placeholder="Enter new password" />
            <Input label="Confirm Password" type="password" placeholder="Confirm new password" />
          </div>
        </Card>

        {/* Save */}
        <div className="flex justify-end">
          <Button onClick={handleSave} leftIcon={saved ? undefined : <Save className="w-4 h-4" />}>
            {saved ? 'Settings Saved!' : 'Save Settings'}
          </Button>
        </div>
      </div>
    </DashboardLayout>
  );
}
