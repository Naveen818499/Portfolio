'use client';

import { useState, useEffect } from 'react';
import HeroSection from '@/components/hero-section';

function HeroSkeleton() {
  return (
    <main className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="w-full max-w-4xl mx-auto text-center space-y-6 animate-pulse">
        <div className="h-16 bg-white/30 rounded-xl w-3/4 mx-auto" />
        <div className="h-5 bg-white/30 rounded-lg w-1/3 mx-auto" />
        <div className="h-12 bg-white/30 rounded-xl w-1/2 mx-auto" />
        <div className="h-12 bg-white/30 rounded-lg w-full" />
        <div className="space-y-2">
          <div className="h-4 bg-white/30 rounded w-full" />
          <div className="h-4 bg-white/30 rounded w-5/6 mx-auto" />
          <div className="h-4 bg-white/30 rounded w-4/6 mx-auto" />
        </div>
        <div className="flex gap-4 justify-center">
          <div className="h-12 w-36 bg-white/30 rounded-lg" />
          <div className="h-12 w-36 bg-white/30 rounded-lg" />
        </div>
      </div>
    </main>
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
