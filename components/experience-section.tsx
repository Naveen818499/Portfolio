'use client';

import { useScrollAnimation } from '@/hooks/use-scroll-animation';
import { Briefcase, GraduationCap } from 'lucide-react';

export default function ExperienceSection() {
  const { elementRef, isVisible } = useScrollAnimation();

  return (
    <section ref={elementRef} className="py-20 px-4 bg-background relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 -left-40 w-80 h-80 bg-secondary/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className={`mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Experience & Education
          </h2>
          <div className="w-20 h-1 bg-linear-to-r from-cyan-500 to-blue-500 rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Work Experience */}
          <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="flex items-center mb-8">
              <div className="p-3 bg-cyan-500/20 rounded-lg mr-4">
                <Briefcase className="text-cyan-400" size={28} />
              </div>
              <h3 className="text-2xl font-bold text-foreground">Work Experience</h3>
            </div>

            <div className="space-y-6">
              <div className="p-6 bg-card/40 backdrop-blur border border-border rounded-xl hover:border-cyan-500/50 transition-all duration-300">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-xl font-semibold text-cyan-400">Frontend Developer</h4>
                  <span className="text-sm text-slate-400">July 2023 - Present</span>
                </div>
                <p className="text-slate-300 font-medium mb-3">Maren Solutions Pvt Ltd</p>
                <p className="text-slate-400 text-sm leading-relaxed mb-3">
                  Building scalable web applications with React, Vue, and Next.js for digital healthcare and e-commerce platforms.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-2 py-1 text-xs bg-cyan-500/10 text-cyan-300 rounded border border-cyan-500/30">Vue.Js</span>
                  <span className="px-2 py-1 text-xs bg-cyan-500/10 text-cyan-300 rounded border border-cyan-500/30">React</span>
                  <span className="px-2 py-1 text-xs bg-cyan-500/10 text-cyan-300 rounded border border-cyan-500/30">Next.js</span>
                  <span className="px-2 py-1 text-xs bg-cyan-500/10 text-cyan-300 rounded border border-cyan-500/30">TypeScript</span>
                  <span className="px-2 py-1 text-xs bg-cyan-500/10 text-cyan-300 rounded border border-cyan-500/30">Tailwind CSS</span>
                </div>
              </div>
            </div>
          </div>

          {/* Education */}
          <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: isVisible ? '150ms' : '0ms' }}>
            <div className="flex items-center mb-8">
              <div className="p-3 bg-blue-500/20 rounded-lg mr-4">
                <GraduationCap className="text-blue-400" size={28} />
              </div>
              <h3 className="text-2xl font-bold text-foreground">Education</h3>
            </div>

            <div className="space-y-6">
              <div className="p-6 bg-card/40 backdrop-blur border border-border rounded-xl hover:border-cyan-500/50 transition-all duration-300">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-xl font-semibold text-blue-400">Master of computer Applications</h4>
                  <span className="text-sm text-slate-400">2020 - 2022</span>
                </div>
                <p className="text-slate-300 font-medium mb-3">Vignans Deemed To be University of Guntur</p>
                <p className="text-slate-400 text-sm">
                  Advanced studies in computer science with focus on software development and modern web technologies.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-3 gap-6">
          {[
            { label: 'Years Experience', value: '2.5+' },
            { label: 'Projects Completed', value: '2' },
            { label: 'Languages', value: '3' },
          ].map((stat, idx) => (
            <div
              key={idx}
              className={`p-6 bg-card/40 backdrop-blur border border-border rounded-xl text-center transition-all duration-700 transform hover:scale-105 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{
                transitionDelay: isVisible ? `${300 + idx * 100}ms` : '0ms',
              }}
            >
              <p className="text-3xl font-bold text-cyan-400 mb-2">{stat.value}</p>
              <p className="text-slate-400 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
