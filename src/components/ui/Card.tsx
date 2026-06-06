'use client';

import { cn } from '@/lib/utils';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
  onClick?: () => void;
}

export default function Card({ children, className, hover = false, glow = false, onClick }: CardProps) {
  return (
    <div
      onClick={onClick}
      className={cn(
        'rounded-2xl border border-surface-700/50 bg-surface-800/50 backdrop-blur-sm p-6',
        hover && 'hover:border-surface-600/50 hover:bg-surface-800/80 transition-all duration-300 cursor-pointer',
        glow && 'shadow-lg shadow-blue-500/5',
        onClick && 'cursor-pointer',
        className
      )}
    >
      {children}
    </div>
  );
}
