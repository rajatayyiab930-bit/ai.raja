# RJA AI - Ultimate AI Ecosystem

Next-generation AI platform combining video generation, image creation, research, chat, and project management into one intelligent ecosystem.

## Features

- **AI Video Studio** — Text-to-video, image-to-video, cinematic prompts, YouTube/TikTok/Reel creator
- **AI Image Studio** — Text-to-image, upscaling, background removal, logo design, product photography
- **AI Chat Assistant** — Multi-role AI (9 expert roles) with self-improvement layer
- **Research Center** — Search, analyze, summarize, save research notes
- **Prompt Library** — Pre-built prompts with AI-powered enhancement
- **File Manager** — Upload, organize, manage AI-generated assets
- **Project Workspace** — Organize work into video/image/code/research/business projects
- **Smart Prompt Engine** — Automatically upgrades simple prompts to professional quality
- **AI Self-Improvement** — Every response is evaluated and improved before delivery

## Tech Stack

### Frontend
- Next.js 14 (React 18)
- TypeScript
- Tailwind CSS
- Zustand (state management)
- Framer Motion (animations)
- Lucide React (icons)
- Recharts (charts)

### Backend
- Node.js / Express
- PostgreSQL (schema included)
- JWT Authentication
- ChromaDB-ready (vector database)

### AI Models (Open Source)
- Text: Llama, Qwen, Mistral
- Images: Stable Diffusion XL, FLUX
- Speech: Piper TTS, Coqui TTS
- Embeddings: BGE, E5

## Getting Started

### Prerequisites
- Node.js 18+ or 20+ (recommended, avoid Node 24)
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/ai.raja.git
cd ai.raja

# Install dependencies
npm install

# Start development server
npm run dev

# Start backend server (separate terminal)
npm run backend
```

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
ai.raja/
├── src/
│   ├── app/           # Next.js pages
│   │   ├── dashboard/
│   │   ├── chat/
│   │   ├── video-studio/
│   │   ├── image-studio/
│   │   ├── research/
│   │   ├── prompt-library/
│   │   ├── files/
│   │   ├── projects/
│   │   ├── settings/
│   │   ├── login/
│   │   └── register/
│   ├── components/    # React components
│   │   ├── layout/    # Sidebar, Header, DashboardLayout
│   │   ├── ui/        # Button, Input, Card, Modal, Badge, Select
│   │   ├── chat/
│   │   ├── video/
│   │   ├── image/
│   │   └── research/
│   ├── lib/           # Core libraries
│   │   ├── ai-brain.ts       # Self-improvement layer
│   │   ├── prompt-engine.ts  # Smart prompt enhancement
│   │   ├── api.ts            # API client & mock API
│   │   └── utils.ts          # Utilities
│   ├── store/         # Zustand state management
│   └── types/         # TypeScript types
├── backend/           # Express API server
│   ├── server.js
│   ├── routes/
│   ├── models/
│   ├── middleware/
│   └── config/
├── database/          # PostgreSQL schema
│   └── schema.sql
└── public/            # Static assets
```

## Smart Prompt Engine

RJA AI automatically upgrades simple prompts into professional ones. For example:
- "Make a lion video" →
  "A majestic golden lion walking through an African savanna during sunrise, cinematic lighting, ultra realistic fur, dramatic camera movement, volumetric fog, 4K quality, movie-style scene."

## AI Self-Improvement

Every AI response goes through a quality checklist:
- Is the answer accurate?
- Is the answer useful?
- Can it be improved?
- Is there a better prompt?
- Is there a better output format?

If improvements are needed, RJA AI automatically enhances the response.

## Configuration

Copy `.env.local` and configure:

```
DATABASE_URL="postgresql://rja_user:rja_password@localhost:5432/rja_ai"
JWT_SECRET="your-secret-key"
```

## License

MIT
