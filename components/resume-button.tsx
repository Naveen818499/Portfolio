'use client';

import { Download, CheckCircle } from 'lucide-react';
import { useState } from 'react';

interface ResumeButtonProps {
  className?: string;
}

export default function ResumeButton({ className = '' }: ResumeButtonProps) {
  const [state, setState] = useState<'idle' | 'downloading' | 'done'>('idle');
  const [ripple, setRipple] = useState<{ x: number; y: number } | null>(null);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setRipple({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    setState('downloading');
    setTimeout(() => setState('done'), 2500);
    setTimeout(() => { setState('idle'); setRipple(null); }, 4000);
  };

  return (
    <a
      href="/Naveen_frntd_dvlpr.pdf"
      download="Naveen_frntd_dvlpr.pdf"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Download Resume PDF"
      onClick={handleClick}
      className={`
        relative flex items-center justify-center gap-2 overflow-hidden
        px-6 sm:px-8 py-3 sm:py-4
        font-semibold rounded-lg text-sm sm:text-base text-white
        bg-gradient-to-r from-cyan-500 to-blue-500
        shadow-lg shadow-cyan-500/40 
        hover:from-cyan-400 hover:to-blue-400 hover:shadow-cyan-400/60 hover:scale-105
        outline-none
        active:scale-95 transition-all duration-300
        ${state === 'done' ? 'from-green-500 to-emerald-500 shadow-green-500/40' : ''}
        ${className}
      `}
    >
      {/* Glow ring */}
      <span className="absolute inset-0 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 blur-md opacity-40 -z-10" />

      {/* Ripple effect */}
      {ripple && (
        <span
          className="absolute rounded-full bg-white/30 w-8 h-8 -translate-x-1/2 -translate-y-1/2 animate-ripple pointer-events-none"
          style={{ left: ripple.x, top: ripple.y }}
        />
      )}

      {/* Progress bar */}
      {state === 'downloading' && (
        <span className="absolute bottom-0 left-0 h-1 bg-white/60 rounded-full animate-progress" />
      )}

      {/* Icon */}
      {state === 'idle' && <Download size={18} aria-hidden="true" />}
      {state === 'downloading' && (
        <svg className="animate-spin-slow" width={18} height={18} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="3" strokeOpacity="0.3" />
          <path d="M12 2a10 10 0 0 1 10 10" stroke="white" strokeWidth="3" strokeLinecap="round" />
        </svg>
      )}
      {state === 'done' && <CheckCircle size={18} aria-hidden="true" />}

      {/* Label */}
      {state === 'idle' && 'Download Resume'}
      {state === 'downloading' && 'Downloading...'}
      {state === 'done' && 'Downloaded!'}
    </a>
  );
}
