import { ReactNode } from 'react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
}

export default function GlassCard({ children, className = '' }: GlassCardProps) {
  return (
    <div className={`glass-panel relative overflow-hidden p-6 ${className}`}>
      <div className="relative z-10 h-full flex flex-col">{children}</div>
    </div>
  );
}
