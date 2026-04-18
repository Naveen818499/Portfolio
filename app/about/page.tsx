'use client';

import { useEffect, useState } from 'react';
import SkillsSection from '@/components/skills-section';
import ProjectsSection from '@/components/project-section';
import { Flag } from 'lucide-react';

function AboutSkeleton() {
  return (
    <main className="bg-background px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
      <div className="max-w-6xl mx-auto animate-pulse space-y-12">
        {/* Skills heading */}
        <div className="space-y-4">
          <div className="h-10 bg-white/30 rounded-xl w-1/3 mx-auto" />
          <div className="h-4 bg-white/30 rounded w-1/2 mx-auto" />
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mt-6">
            {[...Array(8)].map((_, i) => <div key={i} className="h-20 bg-white/30 rounded-xl" />)}
          </div>
        </div>
        {/* Projects heading */}
        <div className="space-y-4">
          <div className="h-10 bg-white/30 rounded-xl w-1/3 mx-auto" />
          <div className="h-4 bg-white/30 rounded w-1/2 mx-auto" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
            {[...Array(3)].map((_, i) => <div key={i} className="h-64 bg-white/30 rounded-xl" />)}
          </div>
        </div>
      </div>
    </main>
  );
}

export default function About() {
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
        <AboutSkeleton />
      ) : (
        <div className="animate-fade-in">
          <main className="bg-background">
            <div className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-background">
              <SkillsSection />
              <ProjectsSection />
            </div>
          </main>
        </div>
      )}
    </div>
  );
}
