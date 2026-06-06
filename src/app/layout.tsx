import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'RJA AI - Ultimate AI Ecosystem',
  description: 'Next-generation AI platform combining video generation, image creation, research, chat, and project management into one intelligent ecosystem.',
  keywords: ['AI', 'video generation', 'image generation', 'AI chat', 'research', 'prompt engineering'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
