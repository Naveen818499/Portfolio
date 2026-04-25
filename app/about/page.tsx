'use client';

import { useEffect, useState } from 'react';
import SkillsSection from '@/components/skills-section';
import ProjectsSection from '@/components/project-section';

function AboutSkeleton() {
  return (
    <main className="bg-background py-16 sm:py-20">
      <div className="max-w-6xl mx-auto animate-pulse px-4 sm:px-6 lg:px-8 space-y-12">

        {/* Skills Section */}
        <section className="relative pt-6">
          <div className="mb-8 space-y-2">
            <div className="h-10 bg-white/10 rounded w-64" />
            <div className="w-20 h-1 bg-white/10 rounded-full" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="p-5 sm:p-6 bg-card/40 border border-border rounded-xl space-y-3">
                <div className="h-5 bg-white/10 rounded w-1/2" />
                <div className="space-y-2">
                  {[...Array(6)].map((_, j) => (
                    <div key={j} className="h-4 bg-white/10 rounded w-full" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Projects Section */}
        <section>
          <div className="mb-10 sm:mb-12 space-y-2">
            <div className="h-10 bg-white/10 rounded w-64" />
            <div className="w-20 h-1 bg-white/10 rounded-full" />
          </div>
          <div className="space-y-6 sm:space-y-8">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="p-5 sm:p-8 bg-background/40 border border-border rounded-2xl space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 space-y-2">
                    <div className="h-6 bg-white/10 rounded w-2/3" />
                    <div className="h-4 bg-white/10 rounded w-full" />
                    <div className="h-4 bg-white/10 rounded w-4/5" />
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {[...Array(5)].map((_, j) => (
                    <div key={j} className="h-6 w-20 bg-white/10 rounded-full" />
                  ))}
                </div>
                <div className="space-y-2">
                  {[...Array(4)].map((_, j) => (
                    <div key={j} className="h-3 bg-white/10 rounded w-full" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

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
