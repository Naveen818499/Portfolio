'use client';

import { useEffect, useRef, useState } from 'react';

interface TimelineItem {
  type: 'Full-time' | 'Internship' | 'Education';
  title: string;
  company?: string;
  institution?: string;
  period: string;
  description: string;
  skills?: string[];
  degree?: string;
}

const timeline: TimelineItem[] = [
  {
    type: 'Full-time',
    title: 'Junior Frontend Developer',
    company: 'Maren Solutions Pvt Ltd',
    period: '2023-07-29 - Present',
    description: 'Developed and maintained multiple web applications using React and Vue. Improved application performance by 40% through optimization.',
    skills: ['React', 'Next', 'Vue.js', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap'],
  },
  {
    type: 'Internship',
    title: 'Frontend Developer Intern',
    company: 'Engript Technologies',
    period: '2023-04-01 - 2023-06-30',
    description: 'Started my professional career building responsive websites. Collaborated with UI/UX designers to implement pixel-perfect designs.',
    skills: ['React', 'JavaScript', 'HTML5', 'CSS3', 'Bootstrap', 'Element UI'],
  },
  {
    type: 'Education',
    title: 'Master of Computer Applications',
    institution: "Vignan's Foundation for Science, Technology & Research (Deemed to be University)",
    degree: 'MCA',
    period: '2020 - 2022',
    description: "Completed master's degree with focus on web development and software engineering. Participated in various hackathons and coding competitions.",
    skills: ['Web Development'],
  },
];

const badgeConfig = {
  'Full-time': { label: '💼 Full-time', className: 'bg-primary/20 text-primary' },
  'Internship': { label: '🧑💻 Internship', className: 'bg-cyan-500/20 text-cyan-400' },
  'Education': { label: '🎓 Education', className: 'bg-secondary/20 text-secondary' },
};

function SkeletonCardMobile({ skillCount }: { skillCount: number }) {
  return (
    <div className="bg-card border border-border rounded-xl p-4 sm:p-6 animate-pulse">
      {/* badge: mb-3 wrapper — px-3 py-1 rounded-full text-xs */}
      <div className="mb-3"><div className="h-5 bg-white/30 rounded-full w-24" /></div>
      {/* title: text-lg sm:text-xl font-bold */}
      <div className="h-6 sm:h-7 bg-white/30 rounded w-3/4" />
      {/* company: mt-1 text-sm sm:text-base font-semibold */}
      <div className="h-4 sm:h-5 bg-white/30 rounded w-1/2 mt-1" />
      {/* period: mt-2 text-xs sm:text-sm */}
      <div className="h-3 sm:h-4 bg-white/30 rounded w-1/3 mt-2" />
      {/* description: mt-3 leading-relaxed text-sm sm:text-base */}
      <div className="mt-3 space-y-2">
        <div className="h-4 bg-white/30 rounded w-full" />
        <div className="h-4 bg-white/30 rounded w-5/6" />
      </div>
      {/* skills: mt-4 — px-2 py-1 text-xs */}
      <div className="mt-4 flex flex-wrap gap-2">
        {Array.from({ length: skillCount }).map((_, i) => (
          <div key={i} className="h-6 bg-white/30 rounded-full w-14" />
        ))}
      </div>
    </div>
  );
}

function SkeletonCardDesktop({ index, skillCount }: { index: number; skillCount: number }) {
  return (
    <div className="bg-card border border-border rounded-xl p-6 animate-pulse">
      {/* badge: mb-3 flex justify-start or justify-end — px-3 py-1 text-xs */}
      <div className={`mb-3 flex ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}>
        <div className="h-5 bg-white/30 rounded-full w-24" />
      </div>
      {/* title: text-xl font-bold */}
      <div className="h-7 bg-white/30 rounded w-3/4" />
      {/* company: mt-1 font-semibold */}
      <div className="h-5 bg-white/30 rounded w-1/2 mt-1" />
      {/* period: mt-2 text-sm */}
      <div className="h-4 bg-white/30 rounded w-1/3 mt-2" />
      {/* description: mt-4 leading-relaxed */}
      <div className="mt-4 space-y-2">
        <div className="h-4 bg-white/30 rounded w-full" />
        <div className="h-4 bg-white/30 rounded w-5/6" />
      </div>
      {/* skills: mt-4 — px-3 py-1 text-xs */}
      <div className={`mt-4 flex flex-wrap gap-2 ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}>
        {Array.from({ length: skillCount }).map((_, i) => (
          <div key={i} className="h-6 bg-white/30 rounded-full w-16" />
        ))}
      </div>
    </div>
  );
}

function ExperienceSkeleton() {
  return (
    <main className="bg-background min-h-screen">
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        {/* matches: space-y-4 pt-6 */}
        <div className="space-y-4 pt-6 animate-pulse">
          {/* h1: "My Journey" — two words on one line */}
          <div className="flex items-center gap-3 mb-4">
            <div className="h-10 sm:h-12 lg:h-14 bg-white/30 rounded w-16 sm:w-20" />
            <div className="h-10 sm:h-12 lg:h-14 bg-white/30 rounded w-36 sm:w-48" />
          </div>
          {/* p: text-base sm:text-lg max-w-2xl */}
          <div className="h-5 sm:h-6 bg-white/30 rounded w-full max-w-2xl" />
        </div>
        {/* matches: relative mt-10 */}
        <div className="relative mt-10">
          <div className="absolute left-4 sm:left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary/50 to-secondary/50 md:-translate-x-1/2" />
          <div className="space-y-8 sm:space-y-12">
            {timeline.map((item, index) => (
              <div key={index}>
                {/* Mobile: flex gap-4 sm:gap-6 md:hidden */}
                <div className="flex gap-4 sm:gap-6 md:hidden">
                  <div className="flex flex-col items-center">
                    <div className="w-3 h-3 rounded-full bg-white/30 border-2 border-background mt-6 shrink-0" />
                  </div>
                  <div className="flex-1 pb-2"><SkeletonCardMobile skillCount={item.skills?.length ?? 0} /></div>
                </div>
                {/* Desktop: hidden md:flex */}
                <div className={`hidden md:flex gap-0 ${index % 2 === 0 ? 'flex-row-reverse' : 'flex-row'}`}>
                  <div className="flex-1 px-6"><SkeletonCardDesktop index={index} skillCount={item.skills?.length ?? 0} /></div>
                  <div className="flex items-center justify-center w-8 shrink-0">
                    <div className="w-4 h-4 rounded-full bg-white/30 border-4 border-background z-10" />
                  </div>
                  <div className="flex-1 px-6" />
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* matches: mt-6 lg:mt-15 text-center */}
        <div className="mt-6 lg:mt-15 text-center animate-pulse">
          {/* matches: inline-block bg-card border border-border rounded-2xl p-6 sm:p-8 w-full sm:w-auto */}
          <div className="inline-block bg-card border border-border rounded-2xl p-6 sm:p-8 w-full sm:w-auto">
            {/* h2: text-xl sm:text-2xl font-bold mb-4 */}
            <div className="h-7 sm:h-8 bg-white/30 rounded w-48 mx-auto mb-4" />
            {/* p: text-sm sm:text-base mb-6 max-w-md */}
            <div className="space-y-2 mb-6 max-w-md mx-auto">
              <div className="h-4 sm:h-5 bg-white/30 rounded w-full" />
              <div className="h-4 sm:h-5 bg-white/30 rounded w-4/5 mx-auto" />
            </div>
            {/* a: px-6 sm:px-8 py-3 rounded-lg text-sm sm:text-base */}
            <div className="h-11 bg-white/30 rounded-lg w-32 mx-auto" />
          </div>
        </div>
      </section>
    </main>
  );
}

export default function Experience() {
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const [visibleItems, setVisibleItems] = useState<boolean[]>([]);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    setMounted(true);
    setVisibleItems(new Array(timeline.length).fill(true));
    const t = setTimeout(() => setVisible(true), 800);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const observers = itemRefs.current.map((ref, index) => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setVisibleItems((prev) => {
              const next = [...prev];
              next[index] = true;
              return next;
            });
          }
        },
        { threshold: 0.1 }
      );
      if (ref) observer.observe(ref);
      return observer;
    });
    return () => observers.forEach((o) => o.disconnect());
  }, [mounted]);

  return (
    <div className="min-h-screen bg-background">
      {!visible ? (
        <ExperienceSkeleton />
      ) : (
        <div className="animate-fade-in">
          <main className="bg-background min-h-screen">
            <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
              <div className="space-y-4 pt-6">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4">
                  My <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Journey</span>
                </h1>
                <p className="text-base sm:text-lg text-muted-foreground max-w-2xl">
                  A timeline of my professional growth and educational achievements in web development.
                </p>
              </div>

              <div className="relative mt-10">
                <div className="absolute left-4 sm:left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary/50 to-secondary/50 md:-translate-x-1/2" />
                <div className="space-y-8 sm:space-y-12">
                  {timeline.map((item, index) => (
                    <div
                      key={index}
                      ref={(el) => { itemRefs.current[index] = el; }}
                      className={`transition-all duration-700 ${visibleItems[index] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                    >
                      <div className="flex gap-4 sm:gap-6 md:hidden">
                        <div className="flex flex-col items-center">
                          <div className="w-3 h-3 rounded-full bg-primary border-2 border-background z-10 shadow-lg shadow-primary/50 mt-6 shrink-0" />
                        </div>
                        <div className="flex-1 pb-2">
                          <div className="bg-card border border-border rounded-xl p-4 sm:p-6 hover:border-primary/50 transition-colors duration-300">
                            <div className="mb-3">
                              <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${badgeConfig[item.type].className}`}>
                                {badgeConfig[item.type].label}
                              </span>
                            </div>
                            <h3 className="text-lg sm:text-xl font-bold text-foreground">{item.title}</h3>
                            <p className="text-primary font-semibold mt-1 text-sm sm:text-base">{item.company || item.institution}</p>
                            {item.degree && <p className="text-secondary text-sm mt-1">{item.degree}</p>}
                            <p className="text-muted-foreground text-xs sm:text-sm mt-2">{item.period}</p>
                            <p className="text-foreground mt-3 leading-relaxed text-sm sm:text-base">{item.description}</p>
                            {item.skills && (
                              <div className="mt-4 flex flex-wrap gap-2">
                                {item.skills.map((skill, idx) => (
                                  <span key={idx} className="text-xs bg-background px-2 py-1 rounded-full text-muted-foreground border border-border">
                                    {skill}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className={`hidden md:flex gap-0 ${index % 2 === 0 ? 'flex-row-reverse' : 'flex-row'}`}>
                        <div className="flex-1 px-6">
                          <div className={`text-${index % 2 === 0 ? 'left' : 'right'}`}>
                            <div className="bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-colors duration-300">
                              <div className={`mb-3 flex ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}>
                                <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${badgeConfig[item.type].className}`}>
                                  {badgeConfig[item.type].label}
                                </span>
                              </div>
                              <h3 className="text-xl font-bold text-foreground">{item.title}</h3>
                              <p className="text-primary font-semibold mt-1">{item.company || item.institution}</p>
                              {item.degree && <p className="text-secondary text-sm mt-1">{item.degree}</p>}
                              <p className="text-muted-foreground text-sm mt-2">{item.period}</p>
                              <p className="text-foreground mt-4 leading-relaxed">{item.description}</p>
                              {item.skills && (
                                <div className={`mt-4 flex flex-wrap gap-2 ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}>
                                  {item.skills.map((skill, idx) => (
                                    <span key={idx} className="text-xs bg-background px-3 py-1 rounded-full text-muted-foreground border border-border">
                                      {skill}
                                    </span>
                                  ))}
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center justify-center w-8 shrink-0">
                          <div className="w-4 h-4 rounded-full bg-primary border-4 border-background z-10 shadow-lg shadow-primary/50" />
                        </div>
                        <div className="flex-1 px-6" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 lg:mt-15 text-center">
                <div className="inline-block bg-card border border-border rounded-2xl p-6 sm:p-8 w-full sm:w-auto">
                  <h2 className="text-xl sm:text-2xl font-bold mb-4">Ready to work together?</h2>
                  <p className="text-muted-foreground mb-6 max-w-md text-sm sm:text-base">
                    Let's discuss how my experience and skills can help bring your project to life.
                  </p>
                  <a href="/contact" className="inline-block px-6 sm:px-8 py-3 bg-gradient-to-r from-primary to-secondary text-background rounded-lg font-semibold hover:shadow-lg hover:shadow-primary/50 transition-all duration-300 hover:scale-105 text-sm sm:text-base">
                    Get in Touch
                  </a>
                </div>
              </div>
            </section>
          </main>
        </div>
      )}
    </div>
  );
}
