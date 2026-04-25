'use client';

import { useScrollAnimation } from '@/hooks/use-scroll-animation';

const skillCategories = [
  { title: 'Frontend', skills: ['React.js', 'Vue.js', 'Next.js', 'JavaScript (ES6+)', 'TypeScript', 'RESTful APIs'] },
  { title: 'Styling & UI', skills: ['Tailwind CSS', 'shadcn/ui', 'Element UI', 'Bootstrap', 'HTML5', 'CSS3'] },
  { title: 'State Management', skills: ['Zustand', 'Redux'] },
  { title: 'Tools & APIs', skills: ['Git/GitHub', 'GitLab', 'Figma', 'RESTful APIs'] },
];

export default function SkillsSection() {
  const { elementRef, isVisible } = useScrollAnimation();

  return (
    <section ref={elementRef} className="relative overflow-hidden pb-10 py-6">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-0 w-72 sm:w-96 lg:w-[28rem] h-72 sm:h-96 lg:h-[28rem] bg-secondary/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className={`mb-8 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground">Skills & Expertise</h2>
          <div className="w-16 sm:w-20 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {skillCategories.map((category, idx) => (
            <div key={idx}
              className={`p-5 sm:p-6 bg-card/40 backdrop-blur border border-border rounded-xl hover:border-cyan-500/50 transition-all duration-500 transform hover:scale-105 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: isVisible ? `${idx * 100}ms` : '0ms' }}>
              <h3 className="text-lg sm:text-xl font-semibold text-cyan-400 mb-3 sm:mb-4">{category.title}</h3>
              <ul className="space-y-2">
                {category.skills.map((skill, skillIdx) => (
                  <li key={skillIdx} className="flex items-center text-slate-300 hover:text-cyan-400 transition-colors text-sm sm:text-base">
                    <span className="w-2 h-2 bg-cyan-500 rounded-full mr-3 shrink-0" />
                    {skill}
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
