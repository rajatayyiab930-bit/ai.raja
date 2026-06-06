'use client';

import { useState, useRef, useEffect } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import { useChatStore } from '@/store';
import { mockAPI } from '@/lib/api';
import { enhancePrompt, analyzePrompt } from '@/lib/prompt-engine';
import { getAvailableRoles, getRoleContext } from '@/lib/ai-brain';
import { generateId } from '@/lib/utils';
import type { Message, AIAssistantRole } from '@/types';
import {
  Send,
  Bot,
  User,
  Sparkles,
  Brain,
  Wand2,
  RefreshCw,
  Copy,
  Check,
  TrendingUp,
  Lightbulb,
  Zap,
  ChevronDown,
  Loader2,
} from 'lucide-react';

const roleIcons: Record<AIAssistantRole, string> = {
  'Research Expert': '🔬',
  'Software Engineer': '💻',
  'AI Engineer': '🤖',
  'Video Creator': '🎬',
  'Graphic Designer': '🎨',
  'Prompt Engineer': '✨',
  'Content Writer': '✍️',
  'Business Consultant': '💼',
  'Data Analyst': '📊',
};

export default function ChatPage() {
  const {
    messages,
    isTyping,
    activeRole,
    setMessages,
    addMessage,
    setIsTyping,
    setActiveRole,
  } = useChatStore();

  const [input, setInput] = useState('');
  const [showRoles, setShowRoles] = useState(false);
  const [improvedPrompt, setImprovedPrompt] = useState<string | null>(null);
  const [promptAnalysis, setPromptAnalysis] = useState<{ score: number; suggestions: string[] } | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleInputChange = (value: string) => {
    setInput(value);
    if (value.length > 5) {
      const analysis = analyzePrompt(value);
      setPromptAnalysis(analysis);
      if (analysis.score < 7) {
        const enhanced = enhancePrompt(value);
        setImprovedPrompt(enhanced.enhanced);
      } else {
        setImprovedPrompt(null);
      }
    } else {
      setPromptAnalysis(null);
      setImprovedPrompt(null);
    }
  };

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;

    const userMessage: Message = {
      id: generateId(),
      role: 'user',
      content: input.trim(),
      timestamp: new Date().toISOString(),
    };

    addMessage(userMessage);
    setInput('');
    setImprovedPrompt(null);
    setPromptAnalysis(null);
    setIsTyping(true);

    try {
      const response = await mockAPI.getChatResponse(input.trim(), activeRole);

      const aiMessage: Message = {
        id: generateId(),
        role: 'assistant',
        content: response.content,
        timestamp: new Date().toISOString(),
        metadata: { suggestions: response.suggestions, role: response.role },
      };

      addMessage(aiMessage);
    } catch {
      const errorMessage: Message = {
        id: generateId(),
        role: 'assistant',
        content: 'I encountered an error processing your request. Please try again.',
        timestamp: new Date().toISOString(),
      };
      addMessage(errorMessage);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const applyImprovement = () => {
    if (improvedPrompt) {
      setInput(improvedPrompt);
      setImprovedPrompt(null);
    }
  };

  return (
    <DashboardLayout>
      <div className="flex h-[calc(100vh-8rem)] gap-6">
        {/* Chat area */}
        <div className="flex-1 flex flex-col">
          {/* Role selector */}
          <div className="relative mb-4">
            <button
              onClick={() => setShowRoles(!showRoles)}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-surface-800 border border-surface-700 hover:border-surface-600 transition-all"
            >
              <span className="text-lg">{roleIcons[activeRole]}</span>
              <span className="text-sm font-medium text-white">{activeRole}</span>
              <ChevronDown className="w-4 h-4 text-surface-400" />
            </button>

            {showRoles && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setShowRoles(false)} />
                <div className="absolute top-full mt-2 left-0 w-64 z-20 bg-surface-800 border border-surface-700 rounded-xl shadow-2xl py-2 animate-slide-down">
                  {getAvailableRoles().map((role) => (
                    <button
                      key={role}
                      onClick={() => { setActiveRole(role); setShowRoles(false); }}
                      className={cn(
                        'flex items-center gap-3 w-full px-4 py-2.5 text-sm transition-colors',
                        activeRole === role
                          ? 'bg-blue-500/10 text-blue-400'
                          : 'text-surface-300 hover:bg-surface-700/50 hover:text-white'
                      )}
                    >
                      <span className="text-lg">{roleIcons[role]}</span>
                      <div className="text-left">
                        <p className="font-medium">{role}</p>
                        <p className="text-xs text-surface-500">{getRoleContext(role).slice(0, 60)}...</p>
                      </div>
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto space-y-4 scrollbar-hide pr-2">
            {messages.length === 0 && (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center mb-6 shadow-2xl">
                  <Brain className="w-10 h-10 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-white mb-2">AI Chat</h2>
                <p className="text-surface-400 max-w-md mb-8">
                  I'm your {activeRole}. I'll analyze, improve, and optimize every response.
                  <br />Ask me anything.
                </p>
                <div className="grid grid-cols-2 gap-3 w-full max-w-lg">
                  {[
                    'Write a React component',
                    'Explain quantum computing',
                    'Create a marketing strategy',
                    'Design a logo concept',
                  ].map((suggestion) => (
                    <button
                      key={suggestion}
                      onClick={() => setInput(suggestion)}
                      className="p-3 rounded-xl bg-surface-800 border border-surface-700 text-sm text-surface-300 hover:text-white hover:border-surface-600 text-left transition-all"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((msg) => (
              <div
                key={msg.id}
                className={cn(
                  'flex gap-3 animate-slide-up',
                  msg.role === 'user' ? 'justify-end' : 'justify-start'
                )}
              >
                {msg.role === 'assistant' && (
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center flex-shrink-0">
                    <Bot className="w-5 h-5 text-white" />
                  </div>
                )}

                <div className={cn(
                  'max-w-[75%] rounded-2xl p-4',
                  msg.role === 'user'
                    ? 'bg-blue-600 text-white rounded-tr-sm'
                    : 'bg-surface-800 border border-surface-700 rounded-tl-sm'
                )}>
                  {msg.role === 'assistant' && msg.metadata?.role && (
                    <div className="flex items-center gap-2 mb-2 pb-2 border-b border-surface-700">
                      <Badge variant="info" size="sm">
                        {roleIcons[msg.metadata.role as AIAssistantRole]} {msg.metadata.role as string}
                      </Badge>
                      <div className="flex items-center gap-1 text-xs text-surface-500 ml-auto">
                        <Zap className="w-3 h-3 text-blue-400" />
                        <span>AI-enhanced</span>
                      </div>
                    </div>
                  )}
                  <div className="text-sm whitespace-pre-wrap leading-relaxed">{msg.content}</div>
                  {msg.role === 'assistant' && msg.metadata?.suggestions && (
                    <div className="mt-3 pt-3 border-t border-surface-700">
                      <div className="flex items-center gap-1 mb-2">
                        <Lightbulb className="w-3 h-3 text-amber-400" />
                        <span className="text-xs text-surface-400 font-medium">Suggestions</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {(msg.metadata.suggestions as string[]).slice(0, 3).map((s, i) => (
                          <button
                            key={i}
                            onClick={() => setInput(s)}
                            className="px-2.5 py-1 rounded-lg bg-surface-700/50 hover:bg-surface-700 text-xs text-surface-300 hover:text-white transition-all"
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {msg.role === 'user' && (
                  <div className="w-10 h-10 rounded-xl bg-surface-700 flex items-center justify-center flex-shrink-0">
                    <User className="w-5 h-5 text-white" />
                  </div>
                )}
              </div>
            ))}

            {isTyping && (
              <div className="flex gap-3 animate-slide-up">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center flex-shrink-0">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <div className="bg-surface-800 border border-surface-700 rounded-2xl rounded-tl-sm p-4">
                  <div className="flex items-center gap-2">
                    <div className="typing-dot" />
                    <div className="typing-dot" />
                    <div className="typing-dot" />
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Prompt improvement suggestion */}
          {improvedPrompt && (
            <div className="mb-3 p-3 rounded-xl bg-amber-500/5 border border-amber-500/20 animate-slide-up">
              <div className="flex items-start gap-3">
                <Wand2 className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-amber-400 font-medium mb-1">AI detected a weak prompt — improved version:</p>
                  <p className="text-sm text-amber-200/80">{improvedPrompt}</p>
                </div>
                <Button size="sm" variant="outline" onClick={applyImprovement}>
                  <Sparkles className="w-3 h-3 mr-1" />
                  Use
                </Button>
              </div>
            </div>
          )}

          {/* Input area */}
          <div className="mt-4 p-4 rounded-2xl bg-surface-800/50 border border-surface-700/50 backdrop-blur-sm">
            <div className="flex items-end gap-3">
              <div className="flex-1 relative">
                <textarea
                  value={input}
                  onChange={(e) => handleInputChange(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder={`Ask me anything as ${activeRole}...`}
                  rows={1}
                  className="w-full bg-transparent text-white placeholder:text-surface-500 resize-none focus:outline-none text-sm leading-relaxed max-h-32 py-1"
                  style={{ minHeight: '24px' }}
                  onInput={(e) => {
                    const target = e.target as HTMLTextAreaElement;
                    target.style.height = 'auto';
                    target.style.height = Math.min(target.scrollHeight, 128) + 'px';
                  }}
                />
              </div>
              <Button onClick={handleSend} isLoading={isTyping} disabled={!input.trim()}>
                {isTyping ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Send className="w-4 h-4" />
                )}
              </Button>
            </div>

            {promptAnalysis && (
              <div className="flex items-center gap-3 mt-2 pt-2 border-t border-surface-700/50">
                <div className="flex items-center gap-1">
                  <TrendingUp className="w-3 h-3 text-surface-500" />
                  <span className={cn(
                    'text-xs font-medium',
                    promptAnalysis.score >= 7 ? 'text-green-400' :
                    promptAnalysis.score >= 4 ? 'text-amber-400' : 'text-red-400'
                  )}>
                    {promptAnalysis.score}/10
                  </span>
                </div>
                {promptAnalysis.suggestions.slice(0, 2).map((s, i) => (
                  <span key={i} className="text-xs text-surface-500">{s}</span>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Context sidebar */}
        <div className="w-80 space-y-4 hidden xl:block">
          <Card>
            <div className="flex items-center gap-2 mb-3">
              <Brain className="w-4 h-4 text-blue-400" />
              <h3 className="text-sm font-semibold text-white">AI Brain Status</h3>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-surface-400">Self-Improvement</span>
                <Badge variant="success" size="sm">
                  <Zap className="w-2.5 h-2.5 mr-1" />
                  Active
                </Badge>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-surface-400">Prompt Enhancement</span>
                <Badge variant="info" size="sm">Auto</Badge>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-surface-400">Active Role</span>
                <span className="text-white font-medium">{activeRole}</span>
              </div>
            </div>
          </Card>

          <Card>
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <h3 className="text-sm font-semibold text-white">Capabilities</h3>
            </div>
            <div className="space-y-1.5">
              {[
                'Code generation & review',
                'Content writing & editing',
                'Research & analysis',
                'Business strategy',
                'Creative design',
                'Data interpretation',
              ].map((cap) => (
                <div key={cap} className="flex items-center gap-2 text-xs text-surface-400">
                  <div className="w-1 h-1 rounded-full bg-blue-500" />
                  {cap}
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <div className="flex items-center gap-2 mb-3">
              <RefreshCw className="w-4 h-4 text-emerald-400" />
              <h3 className="text-sm font-semibold text-white">Context Memory</h3>
            </div>
            <p className="text-xs text-surface-500">
              Session context is preserved. Messages: {messages.length}
              {messages.length > 0 && ` | Last: ${messages[messages.length - 1].role === 'user' ? 'You' : 'AI'}`}
            </p>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}

function cn(...inputs: (string | undefined | false | null)[]) {
  return inputs.filter(Boolean).join(' ');
}
