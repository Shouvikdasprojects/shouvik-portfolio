'use client';

/**
 * Pure CSS + GPU-composited Liquid Glass background.
 * 5 clearly visible, slowly drifting gradient shapes (blur 34–48px)
 * so frosted glass cards and navbar show real color refraction behind them.
 * Reduced to 3 shapes on mobile (< 768px) for smooth frame rates.
 */
export default function LiquidBackground() {
  return (
    <div className="liquid-backdrop" aria-hidden="true">
      <span className="liquid-shape shape-1" />
      <span className="liquid-shape shape-2" />
      <span className="liquid-shape shape-3" />
      <span className="liquid-shape shape-4 hidden md:block" />
      <span className="liquid-shape shape-5 hidden md:block" />
    </div>
  );
}
