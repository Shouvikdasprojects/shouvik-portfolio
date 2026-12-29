'use client';

import React from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
interface GlowButtonProps {
  children: React.ReactNode;
  onClick?: (e: React.MouseEvent) => void;
  className?: string;
  href?: string;
  download?: string | boolean;
  disabled?: boolean;
  target?: string;
  rel?: string;
  type?: 'button' | 'submit' | 'reset';
  confettiBurst?: boolean;
}

export default function GlowButton({ 
  children, 
  onClick, 
  className = '', 
  href, 
  download, 
  disabled = false,
  target,
  rel,
  type = 'button',
  confettiBurst = true
}: GlowButtonProps) {
  const handleClick = (e: React.MouseEvent) => {
    if (disabled) return;
    // Celebrative confetti burst if enabled
    if (confettiBurst) {
      confetti({
        particleCount: 55,
        spread: 62,
        origin: { y: 0.8 },
        colors: ['#06b6d4', '#10b981', '#22d3ee', '#34d399', '#ffffff'],
        disableForReducedMotion: true
      });
    }

    if (onClick) onClick(e);
  };

  const handleMouseEnter = () => {
    if (!disabled) {
      }
  };

  const innerContent = (
    <>
      {/* 1. Liquid glass gradient border wrapper */}
      <span className="absolute inset-0 bg-gradient-to-r from-primary via-accent to-secondary animate-gradient bg-[length:200%_auto] rounded-full p-[1.5px]">
        <span className="absolute inset-[1.5px] bg-[#060f1e]/92 backdrop-blur-xl rounded-full transition-opacity duration-300 group-hover:opacity-0" />
      </span>

      {/* 2. Liquid shine sweep */}
      <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/35 to-transparent pointer-events-none" />

      {/* 3. Glassmorphic internal contents */}
      <span className="relative z-10 flex items-center justify-center gap-2 group-hover:text-[#04111c] font-semibold text-sm tracking-wider transition-colors duration-300">
        {children}
      </span>

      {/* 4. Glowing backdrop flare */}
      <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[125%] h-[200%] bg-gradient-to-r from-primary to-secondary rounded-full filter blur-xl opacity-0 group-hover:opacity-35 transition-opacity duration-500 pointer-events-none" />
    </>
  );

  const commonClass = `relative group inline-flex items-center justify-center px-8 py-3.5 rounded-full font-bold text-white tracking-wide transition-all duration-300 shadow-[0_0_15px_var(--primary-glow)] hover:shadow-[0_0_30px_var(--primary-glow)] overflow-hidden ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'} ${className}`;

  if (href) {
    return (
      <motion.a
        href={href}
        download={download}
        target={target}
        rel={rel}
        whileHover={disabled ? {} : { scale: 1.05 }}
        whileTap={disabled ? {} : { scale: 0.95 }}
        onClick={handleClick}
        onMouseEnter={handleMouseEnter}
        className={commonClass}
      >
        {innerContent}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      whileHover={disabled ? {} : { scale: 1.05 }}
      whileTap={disabled ? {} : { scale: 0.95 }}
      onClick={handleClick}
      onMouseEnter={handleMouseEnter}
      disabled={disabled}
      className={commonClass}
    >
      {innerContent}
    </motion.button>
  );
}
