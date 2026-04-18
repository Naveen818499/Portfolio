'use client';

import { useScrollAnimation } from '@/hooks/use-scroll-animation';
import { link } from 'fs';
import { ExternalLink } from 'lucide-react';

const projects = [
  {
    title: 'Sanar - Digital Healthcare Platform',
    description: 'Sanar is a scalable digital health platform connecting patients with certified professionals for remote consultations and home-based care.',
    technologies: ['React.js', 'Next.js', 'Vue.js', 'TypeScript', 'Tailwind CSS'],
    highlights: [
      'Built production-grade applications serving 5 user types',
      'Developed reusable UI components reducing dev time by 30%',
      'Optimized performance with useMemo and useCallback',
      'Pixel-perfect responsive design across all devices',
    ],
    link: 'https://sanar.sa/',
  },
  {
    title: 'Curlified - E-Commerce Platform',
    description: 'Curlified is a digital-first haircare brand delivering clean, high-performance solutions for defined, healthy curls.',
    technologies: ['React.js', 'TypeScript', 'Tailwind CSS', 'REST APIs'],
    highlights: [
      'Designed responsive UI for product browsing and filtering',
      'Implemented smooth cart and checkout flows',
      'Integrated dynamic product data from backend',
      'Optimized performance for fast load times',
    ],
    link: 'https://curlified.com/',
  },
    {
    
    title: ' NeuroNurtr – Embrace Development Screening Platform ',
    description: 'Curl-focused hair care e-commerce platform designed for curly, coily, and wavy hair with seamless shopping experience.',
    technologies: ['React.js', 'TypeScript', 'Tailwind CSS', 'REST APIs'],
    highlights: [
      'Managed application state using Zustand for dynamic form control and assessment tracking.',
      'Implemented authentication and role-based access using JWT for secure patient data management.',
      'Optimized performance through lazy loading and code splitting, improving overall application efficiency.',
      'Optimized performance for fast load times',
    ],
    link: 'https://neuronurtr.com/',
  },
];

export default function ProjectsSection() {
  const { elementRef, isVisible } = useScrollAnimation();

  return (
    <section id="projects" ref={elementRef} className="bg-card/20 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -bottom-1/2 right-0 w-72 sm:w-96 h-72 sm:h-96 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className={`mb-13 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">Featured Projects</h2>
          <div className="w-16 sm:w-20 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full" />
        </div>

        <div className="space-y-6 sm:space-y-8">
          {projects.map((project, idx) => (
            <div key={idx}
              className={`group p-5 sm:p-8 bg-background/40 backdrop-blur border border-border rounded-2xl hover:border-cyan-500/50 transition-all duration-500 transform hover:-translate-y-2 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: isVisible ? `${idx * 150}ms` : '0ms' }}>
              <div className="flex items-start justify-between mb-4 gap-4">
                <div className="flex-1 min-w-0">
                  <h3 className="text-xl sm:text-2xl font-bold text-cyan-400 mb-2 group-hover:text-cyan-300 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-slate-300 leading-relaxed text-sm sm:text-base">{project.description}</p>
                </div>
                <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-cyan-400 opacity-0 cursor-pointer group-hover:opacity-100 transition-opacity shrink-0">
                  <ExternalLink size={20} />
                </a>
              </div>

              <div className="flex flex-wrap gap-2 mb-4 sm:mb-6">
                {project.technologies.map((tech, techIdx) => (
                  <span key={techIdx} className="px-2 sm:px-3 py-1 text-xs sm:text-sm bg-cyan-500/20 text-cyan-300 rounded-full border border-cyan-500/30 hover:border-cyan-500 transition-colors">
                    {tech}
                  </span>
                ))}
              </div>

              <ul className="space-y-2">
                {project.highlights.map((highlight, highlightIdx) => (
                  <li key={highlightIdx} className="flex items-start text-slate-300 text-xs sm:text-sm">
                    <span className="w-1.5 h-1.5 bg-cyan-500 rounded-full mr-3 mt-1.5 shrink-0" />
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
