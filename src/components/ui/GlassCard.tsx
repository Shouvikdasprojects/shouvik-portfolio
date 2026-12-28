import { ReactNode } from 'react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hoverGlow?: boolean;
}

export default function GlassCard({ 
  children, 
  className = '', 
  hoverGlow = true 
}: GlassCardProps) {
  return (
    <div
      className={`glass-panel p-6 overflow-hidden relative group ${
        hoverGlow ? 'card-hover-glow' : ''
      } ${className}`}
    >
      {/* Liquid glass specular top-edge sheen */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent pointer-events-none" />
      {/* Liquid sweep reflection on hover */}
      <div className="absolute -inset-x-24 -top-24 h-48 rotate-12 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 group-hover:translate-x-24 transition-all duration-700 pointer-events-none" />
      {/* Dynamic refractive border highlight */}
      <div className="absolute inset-0 border border-transparent group-hover:border-primary/35 rounded-[inherit] pointer-events-none transition-all duration-500" />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
