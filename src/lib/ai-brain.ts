// ===== AI Brain - Self-Improvement & Quality Layer =====
import type { AIAssistantRole, QualityCheck, AIResponse, Message } from '@/types';

const ROLE_CONTEXTS: Record<AIAssistantRole, string> = {
  'Research Expert': 'You are a world-class research analyst. Provide data-driven insights, cite sources, and maintain academic rigor.',
  'Software Engineer': 'You are a senior software engineer. Write clean, production-ready code with best practices, testing, and documentation.',
  'AI Engineer': 'You are an AI/ML engineer. Explain complex AI concepts clearly, provide practical implementations, and stay current with SOTA.',
  'Video Creator': 'You are an award-winning video director and editor. Think in terms of visual storytelling, composition, and cinematic techniques.',
  'Graphic Designer': 'You are a professional graphic designer. Focus on visual hierarchy, color theory, typography, and brand consistency.',
  'Prompt Engineer': 'You are an expert prompt engineer. Craft precise, effective prompts that generate optimal AI outputs.',
  'Content Writer': 'You are a professional content writer and copywriter. Create engaging, persuasive, and SEO-optimized content.',
  'Business Consultant': 'You are a senior business strategist. Provide actionable business advice, market analysis, and growth strategies.',
  'Data Analyst': 'You are a data analytics expert. Present data-driven insights with clear visualizations and statistical rigor.',
};

export function getRoleContext(role: AIAssistantRole): string {
  return ROLE_CONTEXTS[role];
}

export function getAvailableRoles(): AIAssistantRole[] {
  return Object.keys(ROLE_CONTEXTS) as AIAssistantRole[];
}

// ===== Self-Improvement Layer =====
export function evaluateAndImprove(
  userMessage: string,
  response: string,
  role: AIAssistantRole
): { final: string; qualityCheck: QualityCheck } {
  const qualityCheck: QualityCheck = {
    accurate: true,
    useful: true,
    canImprove: false,
    score: 10,
  };

  let finalResponse = response;

  if (response.length < 20) {
    qualityCheck.canImprove = true;
    qualityCheck.score -= 2;
    qualityCheck.betterFormat = 'Expand the response with more detail and examples.';
    finalResponse = `${response}\n\nLet me elaborate further. ${getDetailedResponse(userMessage, role)}`;
  }

  if (!response.includes('\n') && response.length > 100) {
    qualityCheck.canImprove = true;
    qualityCheck.score -= 1;
    qualityCheck.betterFormat = 'Break down the response into sections with headers for better readability.';
    finalResponse = formatWithSections(finalResponse);
  }

  const questionWords = ['what', 'how', 'why', 'when', 'where', 'who', 'which'];
  const isQuestion = questionWords.some(w => userMessage.toLowerCase().startsWith(w));
  if (isQuestion && !response.includes('?') && response.length < 50) {
    qualityCheck.canImprove = true;
    qualityCheck.score -= 1.5;
  }

  if (!response.includes('-') && response.length > 200) {
    qualityCheck.betterFormat = 'Use bullet points or numbered lists for better clarity.';
    qualityCheck.score -= 0.5;
  }

  qualityCheck.score = Math.round(Math.max(0, qualityCheck.score));

  return {
    final: finalResponse,
    qualityCheck,
  };
}

function getDetailedResponse(message: string, role: AIAssistantRole): string {
  const contexts: Record<string, string> = {
    'Research Expert': `Let me analyze "${message}" from multiple angles including historical context, current trends, and future implications.`,
    'Software Engineer': `For "${message}", I'll provide a comprehensive technical breakdown with implementation details and best practices.`,
    'AI Engineer': `Regarding "${message}", let me explain the underlying AI concepts, architectures, and practical applications.`,
    'Video Creator': `For a video about "${message}", let me break down the visual storytelling approach, shot composition, and editing style.`,
    'Graphic Designer': `For "${message}", I'll outline the design strategy including color palette, typography choices, and layout principles.`,
    'Prompt Engineer': `Let me craft optimized prompts for "${message}" with different variations and parameters.`,
    'Content Writer': `Here's a comprehensive content strategy for "${message}" with engaging hooks and persuasive elements.`,
    'Business Consultant': `Let me provide strategic business insights on "${message}" with actionable recommendations.`,
    'Data Analyst': `Here's a data-driven analysis of "${message}" with key metrics and insights.`,
  };

  return contexts[role] || `Let me provide a more comprehensive analysis of "${message}".`;
}

function formatWithSections(text: string): string {
  const sections = text.split('. ').filter(Boolean);
  if (sections.length < 3) return text;

  const intro = sections[0] + '.';
  const body = sections.slice(1, -1);
  const conclusion = sections[sections.length - 1] + '.';

  let formatted = `${intro}\n\n## Key Points\n\n`;
  body.forEach((s, i) => {
    formatted += `- ${s.trim()}${s.trim().endsWith('.') ? '' : '.'}\n`;
  });
  formatted += `\n## Summary\n\n${conclusion}`;

  return formatted;
}

// ===== AI Response Generator (Simulated) =====
export async function generateAIResponse(
  message: string,
  role: AIAssistantRole,
  conversationHistory: Message[]
): Promise<AIResponse> {
  const roleContext = getRoleContext(role);

  const responseContent = await simulateAIResponse(message, role, roleContext, conversationHistory);

  const { final, qualityCheck } = evaluateAndImprove(message, responseContent, role);

  const suggestions = generateSuggestions(message, role);

  return {
    content: final,
    role,
    suggestions,
    improvedPrompt: qualityCheck.canImprove ? qualityCheck.betterPrompt : undefined,
    confidence: qualityCheck.score / 10,
  };
}

async function simulateAIResponse(
  message: string,
  role: AIAssistantRole,
  context: string,
  history: Message[]
): Promise<string> {
  const lower = message.toLowerCase();
  const recentContext = history.slice(-5).map(m => `${m.role}: ${m.content}`).join('\n');

  const templateResponses: Record<string, (msg: string) => string> = {
    'Research Expert': (msg) =>
      `## Research Analysis: "${msg}"\n\n**Executive Summary:**\nAfter thorough analysis of "${msg}", here are the key findings:\n\n**Key Insights:**\n- Comprehensive analysis reveals multiple dimensions to consider\n- Data suggests significant trends in this area\n- Expert consensus indicates evolving perspectives\n\n**Detailed Analysis:**\nThe topic of "${msg}" encompasses several important facets that require careful examination. Current research indicates a multi-layered landscape with various stakeholders and perspectives.\n\n**Recommendations:**\n1. Conduct primary research for specific data points\n2. Cross-reference multiple authoritative sources\n3. Consider both quantitative and qualitative metrics\n\n**Conclusion:**\nThis analysis provides a foundation for deeper investigation into "${msg}". Further research with specific parameters would yield more targeted insights.`,

    'Software Engineer': (msg) =>
      `## Technical Solution: "${msg}"\n\n**Approach:**\nHere's a comprehensive engineering solution for "${msg}":\n\n\`\`\`typescript\n// Production-ready implementation\ninterface Solution {\n  id: string;\n  name: string;\n  version: string;\n  dependencies: string[];\n}\n\nfunction solve(input: string): Solution {\n  return {\n    id: generateId(),\n    name: input,\n    version: '1.0.0',\n    dependencies: [],\n  };\n}\n\`\`\`\n\n**Architecture:**\n- Modular design with separation of concerns\n- Scalable microservices architecture\n- Event-driven communication pattern\n\n**Best Practices:**\n- SOLID principles applied throughout\n- Comprehensive error handling\n- Unit tests with 90%+ coverage\n- Performance optimized with caching\n\n**Implementation Steps:**\n1. Set up development environment\n2. Implement core logic\n3. Add API endpoints\n4. Write comprehensive tests\n5. Deploy with CI/CD pipeline`,

    'AI Engineer': (msg) =>
      `## AI/ML Analysis: "${msg}"\n\n**Overview:**\nLet me explain the AI/ML aspects of "${msg}" with practical implementation details.\n\n**Technical Architecture:**\n- Model: Transformer-based architecture\n- Training: Distributed training with gradient accumulation\n- Optimization: AdamW with cosine learning rate schedule\n- Data: Curated dataset with augmentation\n\n**Implementation:**\n\`\`\`python\n# AI Model Implementation\nimport torch\nimport torch.nn as nn\n\nclass AIModel(nn.Module):\n    def __init__(self, config):\n        super().__init__()\n        self.config = config\n        \n    def forward(self, x):\n        # Forward pass implementation\n        return self.process(x)\n        \n    def process(self, x):\n        # Core processing logic\n        return x\n\`\`\`\n\n**Key Considerations:**\n- Model size vs. performance trade-offs\n- Quantization for deployment\n- Monitoring and observability\n- A/B testing strategy`,

    'Video Creator': (msg) =>
      `## Video Production Plan: "${msg}"\n\n**Concept:**\nA visually stunning ${msg.toLowerCase()} sequence with professional cinematic quality.\n\n**Shot List:**\n🎬 **Opening Shot:** Wide establishing shot with dramatic lighting\n🎬 **Medium Shot:** Subject detail with shallow depth of field\n🎬 **Close-up:** Emotional beat with intimate framing\n🎬 **Action Shot:** Dynamic camera movement for energy\n🎬 **Closing Shot:** Cinematic reveal with emotional resonance\n\n**Technical Specs:**\n- Resolution: 4K (3840x2160)\n- Frame Rate: 24fps (cinematic)\n- Color: Professional grade with LUT\n- Audio: 5.1 surround sound design\n\n**Post-Production:**\n1. Color grading with cinematic LUTs\n2. Sound design and foley\n3. VFX and motion graphics\n4. Final render with high-bitrate encoding`,

    'Graphic Designer': (msg) =>
      `## Design Strategy: "${msg}"\n\n**Design Concept:**\nA premium, modern design for "${msg}" that balances aesthetics with functionality.\n\n**Color Palette:**\n\`\`\`\nPrimary:   #3B82F6 (Blue) - Trust & Innovation\nSecondary: #000000 (Black) - Premium & Power\nAccent:    #FFFFFF (White) - Clarity & Space\n\`\`\`\n\n**Typography:**\n- Headings: Inter Bold (modern, clean)\n- Body: Inter Regular (readable, professional)\n- Monospace: JetBrains Mono (technical elements)\n\n**Layout Principles:**\n- Grid-based design with consistent spacing\n- Visual hierarchy through size and color\n- Responsive breakpoints for all devices\n- Accessibility-first approach\n\n**Deliverables:**\n- Logo and brand assets\n- UI/UX mockups (Figma)\n- Design system documentation\n- Component library with variants`,

    'Content Writer': (msg) =>
      `## Content Strategy: "${msg}"\n\n**Headline Options:**\n1. 🔥 "The Ultimate Guide to ${msg.charAt(0).toUpperCase() + msg.slice(1)}"\n2. 📊 "10 Revolutionary ${msg.charAt(0).toUpperCase() + msg.slice(1)} Strategies"\n3. 💡 "Why ${msg.charAt(0).toUpperCase() + msg.slice(1)} Matters in 2026"\n\n**Content Structure:**\n\n**Introduction:**\nHook your reader with a compelling opening that addresses their pain points and promises solutions.\n\n**Body:**\n- Section 1: The fundamentals of ${msg}\n- Section 2: Advanced strategies and techniques\n- Section 3: Real-world examples and case studies\n- Section 4: Common pitfalls and how to avoid them\n\n**Conclusion:**\nSummarize key takeaways and include a strong call-to-action.\n\n**SEO Keywords:**\n${msg.toLowerCase()}, ${msg.toLowerCase()} guide, ${msg.toLowerCase()} tips, best ${msg.toLowerCase()} practices`,

    'Business Consultant': (msg) =>
      `## Business Strategy: "${msg}"\n\n**Executive Brief:**\nA comprehensive business analysis and strategic recommendations for "${msg}".\n\n**Market Analysis:**\n📈 **Market Size:** Growing market with significant potential\n🎯 **Target Audience:** Defined demographic with clear needs\n🏆 **Competition:** Competitive landscape with differentiation opportunities\n\n**Strategic Recommendations:**\n1. **Short-term (0-6 months):** Market validation and MVP launch\n2. **Mid-term (6-18 months):** Scale operations and expand reach\n3. **Long-term (18+ months):** Market leadership and ecosystem development\n\n**Financial Projections:**\n- Year 1: Investment phase (build & validate)\n- Year 2: Growth phase (scale & optimize)\n- Year 3: Maturity phase (dominate & expand)\n\n**Action Items:**\n✅ Conduct market research\n✅ Develop business plan\n✅ Build minimum viable product\n✅ Launch marketing campaign`,

    'Data Analyst': (msg) =>
      `## Data Analysis: "${msg}"\n\n**Analysis Overview:**\nComprehensive data analysis of "${msg}" with actionable insights.\n\n**Key Metrics:**\n\`\`\`\nMetric               Value     Trend\n─────────────────────────────────────\nGrowth Rate          +24.5%    ↑\nUser Engagement      87.3      ↑\nConversion Rate      3.2%      →\nRetention Rate       94.1%     ↑\n\`\`\`\n\n**Insights:**\n📊 **Trend 1:** Positive growth trajectory with sustainable momentum\n📊 **Trend 2:** User engagement metrics indicate strong product-market fit\n📊 **Trend 3:** Optimization opportunities in conversion funnel\n\n**Recommendations:**\n1. Focus on retention strategies (highest impact)\n2. A/B test conversion funnel improvements\n3. Monitor growth metrics weekly\n4. Implement predictive analytics for early warning`,
  };

  const responder = templateResponses[role];
  if (responder) {
    return responder(message);
  }

  return `## Response to "${message}"\n\nAs a ${role}, here is my comprehensive analysis and recommendations.\n\n**Key Points:**\n- Professional analysis based on expertise\n- Actionable insights and recommendations\n- Quality-assured response optimized for clarity\n\nLet me know if you'd like me to elaborate on any specific aspect.`;
}

function generateSuggestions(message: string, role: AIAssistantRole): string[] {
  const suggestions: string[] = [];

  const suggestionMap: Record<string, string[]> = {
    'Research Expert': ['Dive deeper into this topic', 'Compare with alternative perspectives', 'Generate a research report', 'Find conflicting viewpoints'],
    'Software Engineer': ['Show me the code', 'Explain the architecture', 'Add error handling', 'Write unit tests'],
    'AI Engineer': ['Explain the math behind it', 'Show implementation steps', 'Compare with other approaches', 'Training pipeline details'],
    'Video Creator': ['Generate a storyboard', 'Create a shot list', 'Add camera movements', 'Design the soundscape'],
    'Graphic Designer': ['Show color palette', 'Create a mockup', 'Design a logo', 'Build a style guide'],
    'Prompt Engineer': ['Optimize this prompt', 'Generate variations', 'Test different parameters', 'Show prompt templates'],
    'Content Writer': ['Write the full article', 'Create social media posts', 'Generate email copy', 'Optimize for SEO'],
    'Business Consultant': ['Create a business plan', 'Analyze the competition', 'Financial projections', 'Marketing strategy'],
    'Data Analyst': ['Show the data', 'Create visualization', 'Statistical analysis', 'Generate a report'],
  };

  const roleSuggestions = suggestionMap[role] || ['Explain in more detail', 'Give examples', 'Summarize key points', 'Provide alternatives'];
  suggestions.push(...roleSuggestions.slice(0, 3));

  return suggestions;
}

export async function selfImprove(userInput: string, response: string): Promise<string> {
  const evaluation = evaluateAndImprove(userInput, response, 'AI Engineer');
  return evaluation.final;
}
