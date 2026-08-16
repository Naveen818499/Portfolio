'use client';

import { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import ResumeButton from '@/components/resume-button';

export default function HeroSection() {
  const [text, setText] = useState('');
  const fullText = 'Frontend Developer';
  const [marqueeText, setMarqueeText] = useState('');

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index < fullText.length) {
        setText(fullText.slice(0, index + 1));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 80);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const marqueeItems = ['React.js • ', 'Vue.js • ', 'Next.js • ', 'TypeScript • ', 'Tailwind CSS • ', 'Zustand • ', 'Redux • '];
    setMarqueeText(marqueeItems.join('').repeat(3));
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-background to-card px-4 sm:px-6 lg:px-8 pt-16">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-60 h-60 sm:w-80 sm:h-80 bg-primary/10 rounded-full blur-3xl animate-float" />
        <div className="absolute -bottom-40 -left-40 w-60 h-60 sm:w-80 sm:h-80 bg-secondary/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }} />
      </div>

      <div className="relative z-10 w-full space-y-4 max-w-4xl mx-auto text-center py-6">
        <div className="animate-fade-in-up">
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-foreground">
            Thanniru Naveen
          </h1>
          <p className="text-slate-400 text-base sm:text-lg">From Hyderabad, India</p>
        </div>

        <div className="animate-fade-in-up" style={{ animationDelay: '0.2s', animationFillMode: 'both' }}>
          <h2 className="text-2xl md:text-3xl mb-2 font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
            {text}
            {/* <span className="animate-pulse">|</span>
            FullStack Developer */}
          </h2>
        </div>

        <div className="overflow-hidden bg-card/30 backdrop-blur border border-border rounded-lg p-3 sm:p-4 animate-fade-in-up" style={{ animationDelay: '0.4s', animationFillMode: 'both' }}>
          <div className="flex items-center gap-2 text-cyan-400 font-semibold text-xs sm:text-sm md:text-base whitespace-nowrap">
            <span className="shrink-0">Tech Stack:</span>
            <div className="flex-1 overflow-hidden">
              <div className="inline-block animate-marquee">{marqueeText}</div>
            </div>
          </div>
        </div>

        <p className="text-sm sm:text-base lg:text-lg text-justify text-slate-300 leading-relaxed animate-fade-in-up px-2" style={{ animationDelay: '0.6s', animationFillMode: 'both' }}>
          {/* Frontend Developer with 3.5+ years of hands-on experience in React, Vue, and Next.js. Pixel-perfectionist passionate about crafting highly responsive, visually consistent UIs, building scalable architectures, integrating RESTful APIs, and optimizing performance for seamless user experiences. */}
          I'm a Frontend Developer with 3.5+ years of experience building modern, scalable web applications. I specialize in React, Vue, Next.js, JavaScript, and TypeScript, with a strong focus on responsive design, reusable component architecture, API integration, and performance optimization.I enjoy turning Figma designs and complex requirements into clean, accessible, and production-ready interfaces.</p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up px-4 sm:px-0" style={{ animationDelay: '0.8s', animationFillMode: 'both' }}>
          <a href="/experience" className="px-6 sm:px-8 py-3 sm:py-4 bg-cyan-500 text-background font-semibold rounded-lg hover:bg-cyan-400 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-cyan-500/30 text-sm sm:text-base">
            View My Work
          </a>
          <a href="/contact" className="px-6 sm:px-8 py-3 sm:py-4 bg-cyan-500/10 text-cyan-400 font-semibold rounded-lg hover:bg-cyan-500/20 transition-all duration-300 text-sm sm:text-base outline-none">
            Get in Touch
          </a>
          <ResumeButton />
        </div>

        <div className="animate-fade-in-up pt-7" style={{ animationDelay: '1s', animationFillMode: 'both' }}>
          <button onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })} className="mx-auto block text-cyan-400 hover:text-cyan-300 transition-colors animate-float">
            <ChevronDown size={28} />
          </button>
        </div>
      </div>
    </section>
  );
}
