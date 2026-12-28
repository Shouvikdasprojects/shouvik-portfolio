'use client';

import { ReactNode, useCallback, useRef } from 'react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hoverGlow?: boolean;
}

export default function GlassCard({
  children,
  className = '',
  hoverGlow = true,
}: GlassCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handlePointerMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (!hoverGlow || e.pointerType !== 'mouse' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    ref.current.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    ref.current.style.setProperty('--my', `${e.clientY - rect.top}px`);
  }, [hoverGlow]);

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      className={`glass-panel relative overflow-hidden p-6 ${
        hoverGlow ? 'glass-specular' : ''
      } ${className}`}
    >
      <div className="relative z-10 h-full flex flex-col">{children}</div>
    </div>
  );
}
