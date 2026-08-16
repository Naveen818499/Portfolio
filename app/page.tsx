'use client';

import { useState, useEffect } from 'react';
import HeroSection from '@/components/hero-section';

function HeroSkeleton() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-background to-card px-4 sm:px-6 lg:px-8 pt-16">
      {/* background blobs — same as real */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-60 h-60 sm:w-80 sm:h-80 bg-primary/10 rounded-full blur-3xl animate-float" />
        <div className="absolute -bottom-40 -left-40 w-60 h-60 sm:w-80 sm:h-80 bg-secondary/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }} />
      </div>

      <div className="relative z-10 w-full max-w-4xl mx-auto text-center space-y-6 py-6 animate-pulse">

        {/* h1: text-4xl sm:text-5xl md:text-7xl — name */}
        <div className="space-y-2">
          <div className="h-10 sm:h-12 md:h-16 bg-white/20 rounded-xl w-3/4 mx-auto" />
          {/* p: text-base sm:text-lg — location */}
          <div className="h-4 sm:h-5 bg-white/15 rounded w-40 mx-auto" />
        </div>

        {/* h2: text-2xl sm:text-3xl md:text-5xl — typewriter role */}
        <div className="h-8 sm:h-10 md:h-14 bg-gradient-to-r from-cyan-400/20 to-blue-400/20 rounded-xl w-64 sm:w-80 mx-auto" />

        {/* tech stack marquee bar */}
        <div className="bg-card/30 border border-border rounded-lg p-3 sm:p-4">
          <div className="flex items-center gap-2">
            <div className="h-4 bg-white/20 rounded w-20 shrink-0" />
            <div className="flex-1 h-4 bg-white/10 rounded" />
          </div>
        </div>

        {/* bio paragraph: 4 lines */}
        <div className="space-y-2 px-2">
          <div className="h-4 sm:h-5 bg-white/15 rounded w-full" />
          <div className="h-4 sm:h-5 bg-white/15 rounded w-11/12 mx-auto" />
          <div className="h-4 sm:h-5 bg-white/15 rounded w-10/12 mx-auto" />
          <div className="h-4 sm:h-5 bg-white/15 rounded w-8/12 mx-auto" />
        </div>

        {/* buttons: flex-col sm:flex-row */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center px-4 sm:px-0">
          <div className="h-12 bg-cyan-500/50 rounded-lg w-full sm:w-36" />
          <div className="h-12 bg-slate-500/40 rounded-lg w-full sm:w-36" />
          <div className="h-12 bg-blue-500/50 rounded-lg w-full sm:w-48" />
        </div>

        {/* chevron down icon */}
        <div className="pt-2">
          {/* <div className="w-10 h-2 bg-white/15 rounded-full mx-auto" /> */}
          <div className="w-10 h-2 rounded-full mx-auto bg-gradient-to-r from-cyan-500/10 via-cyan-400/40 to-cyan-400/10 animate-pulse" />
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setMounted(true);
    const t = setTimeout(() => setVisible(true), 800);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {!visible ? (
        <HeroSkeleton />
      ) : (
        <div className="animate-fade-in">
          <HeroSection />
        </div>
      )}
    </div>
  );
}
