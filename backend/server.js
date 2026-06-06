const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true }));

// Static files for uploads
const uploadsDir = path.join(__dirname, '..', 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}
app.use('/uploads', express.static(uploadsDir));

// ===== Mock Database =====
const db = {
  users: [],
  sessions: [],
  messages: [],
  videos: [],
  images: [],
  research: [],
  prompts: [],
  files: [],
  folders: [],
  projects: [],
  settings: {},
};

// ===== Auth Routes =====
app.post('/api/auth/register', (req, res) => {
  const { name, email, password } = req.body;
  const user = {
    id: generateId(),
    name,
    email,
    role: 'user',
    createdAt: new Date().toISOString(),
    storageUsed: 0,
    storageLimit: 10737418240, // 10GB
  };
  db.users.push(user);
  res.json({ user, token: `mock-token-${user.id}` });
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  const user = db.users.find(u => u.email === email) || {
    id: generateId(),
    name: 'Demo User',
    email,
    role: 'user',
    createdAt: new Date().toISOString(),
    storageUsed: 2456000000,
    storageLimit: 10737418240,
  };
  res.json({ user, token: `mock-token-${user.id}` });
});

app.get('/api/auth/profile', (req, res) => {
  res.json(db.users[0] || { id: 'demo', name: 'Demo User', email: 'demo@rja.ai' });
});

// ===== Chat Routes =====
app.get('/api/chat/sessions', (req, res) => {
  res.json(db.sessions);
});

app.post('/api/chat/sessions', (req, res) => {
  const session = {
    id: generateId(),
    title: req.body.title || 'New Chat',
    messages: [],
    model: 'llama-3',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    userId: 'demo',
  };
  db.sessions.push(session);
  res.json(session);
});

app.post('/api/chat/message', (req, res) => {
  const { message, role, sessionId } = req.body;

  // Simulate AI response
  const response = generateAIResponse(message, role || 'AI Engineer');

  res.json({
    content: response,
    role: role || 'AI Engineer',
    suggestions: [
      'Dive deeper into this topic',
      'Show me examples',
      'Explain in simpler terms',
    ],
    improvedPrompt: message.length < 20 ? `Enhanced: ${message} with detailed context and specifications` : undefined,
    confidence: 0.92,
  });
});

app.delete('/api/chat/sessions/:id', (req, res) => {
  db.sessions = db.sessions.filter(s => s.id !== req.params.id);
  res.json({ success: true });
});

// ===== Video Routes =====
app.get('/api/videos', (req, res) => {
  res.json(db.videos);
});

app.post('/api/videos', (req, res) => {
  const video = {
    id: generateId(),
    ...req.body,
    status: 'draft',
    createdAt: new Date().toISOString(),
    userId: 'demo',
  };
  db.videos.push(video);
  res.json(video);
});

app.post('/api/videos/:id/generate', (req, res) => {
  const video = db.videos.find(v => v.id === req.params.id);
  if (video) {
    video.status = 'completed';
    video.outputUrl = '/uploads/sample-video.mp4';
    video.thumbnailUrl = '/uploads/sample-thumbnail.jpg';
  }
  res.json({ status: 'completed', outputUrl: '/uploads/sample-video.mp4' });
});

app.delete('/api/videos/:id', (req, res) => {
  db.videos = db.videos.filter(v => v.id !== req.params.id);
  res.json({ success: true });
});

// ===== Image Routes =====
app.get('/api/images', (req, res) => {
  res.json(db.images);
});

app.post('/api/images', (req, res) => {
  const image = {
    id: generateId(),
    ...req.body,
    status: 'draft',
    createdAt: new Date().toISOString(),
    userId: 'demo',
  };
  db.images.push(image);
  res.json(image);
});

app.post('/api/images/:id/generate', (req, res) => {
  const image = db.images.find(i => i.id === req.params.id);
  if (image) {
    image.status = 'completed';
    image.outputUrl = '/uploads/sample-image.png';
  }
  res.json({ status: 'completed', outputUrl: '/uploads/sample-image.png' });
});

app.delete('/api/images/:id', (req, res) => {
  db.images = db.images.filter(i => i.id !== req.params.id);
  res.json({ success: true });
});

// ===== Research Routes =====
app.get('/api/research', (req, res) => {
  res.json(db.research);
});

app.post('/api/research', (req, res) => {
  const note = {
    id: generateId(),
    ...req.body,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    userId: 'demo',
  };
  db.research.push(note);
  res.json(note);
});

app.delete('/api/research/:id', (req, res) => {
  db.research = db.research.filter(n => n.id !== req.params.id);
  res.json({ success: true });
});

// ===== Prompt Routes =====
app.get('/api/prompts', (req, res) => {
  res.json(db.prompts);
});

app.post('/api/prompts', (req, res) => {
  const prompt = {
    id: generateId(),
    ...req.body,
    usageCount: 0,
    createdAt: new Date().toISOString(),
    userId: 'demo',
  };
  db.prompts.push(prompt);
  res.json(prompt);
});

app.delete('/api/prompts/:id', (req, res) => {
  db.prompts = db.prompts.filter(p => p.id !== req.params.id);
  res.json({ success: true });
});

// ===== File Routes =====
app.get('/api/files', (req, res) => {
  const folderId = req.query.folderId;
  const files = folderId
    ? db.files.filter(f => f.folderId === folderId)
    : db.files;
  const folders = folderId
    ? db.folders.filter(f => f.parentId === folderId)
    : db.folders;
  res.json({ files, folders });
});

app.post('/api/files/upload', (req, res) => {
  const file = {
    id: generateId(),
    name: req.body.name || `file-${db.files.length + 1}.bin`,
    type: req.body.type || 'application/octet-stream',
    size: req.body.size || 0,
    url: '/uploads/' + (req.body.name || 'file.bin'),
    folderId: req.body.folderId,
    createdAt: new Date().toISOString(),
    userId: 'demo',
  };
  db.files.push(file);
  res.json(file);
});

app.post('/api/files/folders', (req, res) => {
  const folder = {
    id: generateId(),
    name: req.body.name,
    parentId: req.body.parentId,
    createdAt: new Date().toISOString(),
    userId: 'demo',
  };
  db.folders.push(folder);
  res.json(folder);
});

app.delete('/api/files/:id', (req, res) => {
  db.files = db.files.filter(f => f.id !== req.params.id);
  res.json({ success: true });
});

// ===== Project Routes =====
app.get('/api/projects', (req, res) => {
  res.json(db.projects);
});

app.post('/api/projects', (req, res) => {
  const project = {
    id: generateId(),
    ...req.body,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    userId: 'demo',
  };
  db.projects.push(project);
  res.json(project);
});

app.delete('/api/projects/:id', (req, res) => {
  db.projects = db.projects.filter(p => p.id !== req.params.id);
  res.json({ success: true });
});

// ===== Dashboard =====
app.get('/api/dashboard/stats', (req, res) => {
  res.json({
    videosCreated: db.videos.length,
    imagesCreated: db.images.length,
    projectsCreated: db.projects.length,
    storageUsed: 2456000000,
    storageLimit: 10737418240,
    recentActivity: [
      { id: generateId(), type: 'video', action: 'created', title: 'New Video Project', timestamp: new Date().toISOString() },
      { id: generateId(), type: 'image', action: 'generated', title: 'AI Generated Image', timestamp: new Date(Date.now() - 3600000).toISOString() },
    ],
  });
});

// ===== Settings =====
app.get('/api/settings', (req, res) => {
  res.json(db.settings);
});

app.put('/api/settings', (req, res) => {
  db.settings = { ...db.settings, ...req.body };
  res.json(db.settings);
});

// ===== Helper Functions =====
function generateId() {
  return 'id_' + Math.random().toString(36).substring(2, 15) + Date.now().toString(36);
}

function generateAIResponse(message, role) {
  const responses = {
    'Research Expert': `## Research Analysis\n\nI've analyzed "${message}" thoroughly. Here are the key findings:\n\n- Comprehensive market trends identified\n- Multiple authoritative sources corroborate\n- Actionable insights for decision-making\n\n**Key Recommendation:** Further deep-dive analysis would yield more specific insights.`,
    'Software Engineer': `## Technical Solution\n\nHere's a well-architected solution for "${message}":\n\n\`\`\`typescript\ninterface Solution {\n  id: string;\n  description: string;\n}\n\nfunction solve(input: string): Solution {\n  return {\n    id: crypto.randomUUID(),\n    description: \`Solution for: \${input}\`,\n  };\n}\n\`\`\`\n\n**Best Practices:**\n- Modular architecture\n- Error handling\n- Performance optimized`,
    'AI Engineer': `## AI Architecture\n\nFor "${message}", I recommend:\n\n**Model Architecture:** Transformer-based with attention mechanism\n**Training:** Distributed training with gradient accumulation\n**Optimization:** Quantization for deployment efficiency\n\nThis approach balances performance with resource utilization.`,
    'Video Creator': `## Video Concept: "${message}"\n\n🎬 **Visual Approach:**\n- Cinematic storytelling\n- Dynamic camera movements\n- Professional color grading\n- Immersive sound design\n\n**Production Specs:** 4K 24fps with cinematic LUT`,
    'Graphic Designer': `## Design Direction: "${message}"\n\n**Style:** Modern, premium, user-centric\n**Color Palette:** Blue (#3B82F6), Black, White\n**Typography:** Inter for readability\n\nCreating a cohesive visual language that communicates professionalism.`,
    'Prompt Engineer': `## Optimized Prompts for "${message}"\n\n**Version 1 - Detailed:**\n"Create a comprehensive, well-structured response about ${message} with specific examples and actionable insights."\n\n**Version 2 - Creative:**\n"Imagine and describe ${message} in vivid detail with innovative perspectives."`,
    'Content Writer': `## Content Strategy: "${message}"\n\n**Headline:** "The Complete Guide to ${message}"\n\n**Structure:**\n1. Hook with a compelling statistic\n2. Explain the core concept\n3. Provide actionable steps\n4. End with a strong call-to-action\n\nTone: Professional, engaging, value-driven`,
    'Business Consultant': `## Business Analysis: "${message}"\n\n**Market Opportunity:** Growing sector with significant potential\n**Strategy:** \n1. Validate with MVP\n2. Scale with data-driven decisions\n3. Establish market leadership\n\n**Timeline:** 12-18 months to market presence`,
    'Data Analyst': `## Data Insights: "${message}"\n\n**Key Metrics:**\n- Growth Rate: +24.5%\n- Efficiency: 87.3%\n- Impact Score: 94.1\n\n**Recommendation:** Focus on optimization strategies to maximize ROI.`,
  };

  return responses[role] || `Thank you for your question about "${message}". As a ${role}, I've analyzed this thoroughly and here are my insights:\n\nThis is a complex topic that requires careful consideration. Let me break it down:\n\n1. **Context:** Understanding the full scope\n2. **Analysis:** Examining key factors\n3. **Recommendations:** Actionable next steps\n\nWould you like me to elaborate on any specific aspect?`;
}

// ===== Start Server =====
app.listen(PORT, () => {
  console.log(`\n  🚀 RJA AI Backend Server`);
  console.log(`  ───────────────────────`);
  console.log(`  Server:   http://localhost:${PORT}`);
  console.log(`  API:      http://localhost:${PORT}/api`);
  console.log(`  Status:   Running\n`);
});
