// ===== Smart Prompt Engine =====
// Automatically upgrades simple prompts into professional, cinematic ones

type PromptCategory = 'video' | 'image' | 'text' | 'code' | 'research' | 'general';

interface EnhancedPrompt {
  original: string;
  enhanced: string;
  improvements: string[];
  category: PromptCategory;
}

const VIDEO_ENHANCERS = [
  'cinematic lighting',
  'ultra realistic',
  'dramatic camera movement',
  'volumetric fog',
  '4K quality',
  'movie-style scene',
  'professional color grading',
  'smooth motion',
  'depth of field',
  'ray tracing',
  'HDR',
  '60fps',
];

const IMAGE_ENHANCERS = [
  'ultra detailed',
  'professional photography',
  'studio lighting',
  '8K resolution',
  'sharp focus',
  'bokeh effect',
  'award winning',
  'trending on artstation',
  'masterpiece',
  'high contrast',
  'vibrant colors',
];

const SCENE_DESCRIPTORS: Record<string, string[]> = {
  lion: ['majestic golden lion', 'African savanna', 'sunrise', 'king of the jungle'],
  forest: ['enchanted forest', 'mystical woodland', 'sun rays through trees', 'lush vegetation'],
  ocean: ['crystal clear waters', 'turquoise waves', 'tropical reef', 'endless horizon'],
  city: ['futuristic metropolis', 'neon-lit streets', 'bustling urban landscape', 'modern architecture'],
  space: ['vast cosmic nebula', 'distant galaxies', 'stellar formations', 'deep space'],
  person: ['cinematic portrait', 'natural expression', 'professional headshot', 'editorial style'],
  product: ['commercial photography', 'product showcase', 'minimalist setup', 'professional lighting'],
};

function detectCategory(prompt: string): PromptCategory {
  const lower = prompt.toLowerCase();
  if (lower.includes('video') || lower.includes('film') || lower.includes('movie') || lower.includes('animate')) return 'video';
  if (lower.includes('image') || lower.includes('photo') || lower.includes('picture') || lower.includes('draw') || lower.includes('design')) return 'image';
  if (lower.includes('code') || lower.includes('function') || lower.includes('program') || lower.includes('app')) return 'code';
  if (lower.includes('research') || lower.includes('search') || lower.includes('find') || lower.includes('analyze') || lower.includes('study')) return 'research';
  if (lower.includes('write') || lower.includes('essay') || lower.includes('article') || lower.includes('blog') || lower.includes('content')) return 'text';
  return 'general';
}

function findSceneDescriptors(prompt: string): string[] {
  const lower = prompt.toLowerCase();
  const descriptors: string[] = [];

  for (const [keyword, scenes] of Object.entries(SCENE_DESCRIPTORS)) {
    if (lower.includes(keyword)) {
      descriptors.push(...scenes);
      break;
    }
  }

  return descriptors;
}

function detectLighting(prompt: string): string {
  const lower = prompt.toLowerCase();
  if (lower.includes('sunrise') || lower.includes('morning') || lower.includes('dawn')) return 'golden hour lighting';
  if (lower.includes('sunset') || lower.includes('evening') || lower.includes('dusk')) return 'warm sunset lighting';
  if (lower.includes('night') || lower.includes('dark') || lower.includes('moon')) return 'moonlit atmospheric lighting';
  if (lower.includes('studio') || lower.includes('indoor')) return 'professional studio lighting';
  return 'cinematic dynamic lighting';
}

function detectMood(prompt: string): string {
  const lower = prompt.toLowerCase();
  if (lower.includes('happy') || lower.includes('joy') || lower.includes('beautiful')) return 'uplifting and vibrant';
  if (lower.includes('sad') || lower.includes('dark') || lower.includes('moody') || lower.includes('melancholy')) return 'moody and atmospheric';
  if (lower.includes('epic') || lower.includes('dramatic') || lower.includes('powerful')) return 'epic and dramatic';
  if (lower.includes('peaceful') || lower.includes('calm') || lower.includes('serene')) return 'calm and serene';
  return 'captivating and immersive';
}

function enhanceVideoPrompt(prompt: string, descriptors: string[]): string {
  const scene = descriptors.length > 0 ? descriptors.slice(0, 3).join(', ') : 'a stunning scene';
  const lighting = detectLighting(prompt);
  const mood = detectMood(prompt);
  const enhancers = VIDEO_ENHANCERS.slice(0, 5).join(', ');
  const duration = prompt.toLowerCase().includes('short') ? 'fast-paced' : 'cinematic';

  return `${scene}, ${lighting}, ${mood} atmosphere, ${enhancers}, ${duration} sequence, smooth transitions, professional composition, award-winning cinematography`;
}

function enhanceImagePrompt(prompt: string, descriptors: string[]): string {
  const scene = descriptors.length > 0 ? descriptors.slice(0, 3).join(', ') : 'a beautiful composition';
  const lighting = detectLighting(prompt);
  const mood = detectMood(prompt);
  const enhancers = IMAGE_ENHANCERS.slice(0, 6).join(', ');

  return `${scene}, ${lighting}, ${mood}, ${enhancers}, meticulous detail, perfect composition`;
}

export function enhancePrompt(prompt: string): EnhancedPrompt {
  const category = detectCategory(prompt);
  const descriptors = findSceneDescriptors(prompt);
  const improvements: string[] = [];

  let enhanced: string;

  switch (category) {
    case 'video':
      enhanced = enhanceVideoPrompt(prompt, descriptors);
      improvements.push('Added cinematic lighting and mood');
      improvements.push('Enhanced scene description');
      improvements.push('Added professional video quality parameters');
      break;
    case 'image':
      enhanced = enhanceImagePrompt(prompt, descriptors);
      improvements.push('Added professional photography parameters');
      improvements.push('Enhanced visual quality descriptors');
      improvements.push('Added lighting and composition details');
      break;
    case 'code':
      const lang = prompt.toLowerCase().includes('python') ? 'Python' :
                   prompt.toLowerCase().includes('javascript') || prompt.toLowerCase().includes('typescript') ? 'TypeScript' :
                   prompt.toLowerCase().includes('rust') ? 'Rust' : 'modern';
      enhanced = `Write clean, well-structured ${lang} code that: ${prompt}. Include error handling, input validation, comprehensive comments, and follow SOLID principles. Optimize for performance and readability.`;
      improvements.push('Added code quality requirements');
      improvements.push('Requested error handling and validation');
      improvements.push('Added performance optimization requirements');
      break;
    case 'research':
      enhanced = `Conduct a comprehensive research analysis on: ${prompt}. Include: executive summary, key findings, data-driven insights, expert opinions, comparative analysis, future implications, and actionable recommendations. Cite credible sources.`;
      improvements.push('Added research structure');
      improvements.push('Requested data-driven analysis');
      improvements.push('Added citation requirements');
      break;
    case 'text':
      enhanced = `Create compelling, engaging content about: ${prompt}. Use a professional yet accessible tone, include storytelling elements, provide actionable insights, and maintain reader engagement throughout. Optimize for the target audience.`;
      improvements.push('Added content structure and flow');
      improvements.push('Enhanced tone and readability');
      improvements.push('Added audience targeting');
      break;
    default:
      enhanced = `${prompt}. Provide a comprehensive, detailed, and well-structured response with examples, explanations, and actionable insights. Use professional language and maintain clarity.`;
      improvements.push('Enhanced response structure');
      improvements.push('Added depth and detail requirements');
      break;
  }

  return {
    original: prompt,
    enhanced,
    improvements,
    category,
  };
}

export function analyzePrompt(prompt: string): {
  score: number;
  suggestions: string[];
  issues: string[];
} {
  const issues: string[] = [];
  const suggestions: string[] = [];
  let score = 10;

  if (prompt.length < 10) {
    issues.push('Prompt is too short');
    suggestions.push('Add more descriptive details about what you want');
    score -= 3;
  }

  if (!/[A-Z]/.test(prompt[0])) {
    suggestions.push('Consider capitalizing the first word for better AI understanding');
    score -= 0.5;
  }

  if (prompt.split(' ').length < 3) {
    issues.push('Very few words - AI may not understand intent');
    suggestions.push('Describe the subject, action, and context');
    score -= 2;
  }

  const hasDescriptors = /beautiful|amazing|nice|good|great|cool/i.test(prompt);
  if (hasDescriptors) {
    suggestions.push('Replace generic words with specific descriptive terms');
  }

  return { score: Math.max(0, score), suggestions, issues };
}

export type { EnhancedPrompt, PromptCategory };
