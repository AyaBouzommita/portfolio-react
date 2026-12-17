import React from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { Cpu, CheckCircle, Brain, Sparkles } from 'lucide-react';

export default function Skills() {
  const { skills } = usePortfolio();
  return (
    <section id="skills" className="py-24 relative bg-slate-100/70 dark:bg-slate-900/30 border-y border-slate-200 dark:border-slate-800/60 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-purple-600 dark:text-purple-400 text-xs font-mono font-medium mb-4 shadow-sm dark:shadow-none">
            <Cpu className="w-3.5 h-3.5" />
            <span>STACK TECHNIQUE & EXPERTISE</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
            Compétences <span className="gradient-text">IA, Fullstack & Mobile</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl">
            Une maîtrise polyvalente allant de l'Intelligence Artificielle (OCR, NLP, Recherche d'Information) au développement Fullstack et Mobile.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skillGroup, index) => {
            const isAI = index === 0;
            return (
              <div
                key={skillGroup.category}
                className={`relative p-6 rounded-2xl transition-all duration-300 ${
                  isAI
                    ? 'bg-gradient-to-br from-purple-50 to-white dark:from-purple-950/40 dark:to-slate-900/90 border-2 border-purple-400/60 dark:border-purple-500/50 shadow-lg shadow-purple-500/10'
                    : 'bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 hover:border-cyan-400/50 dark:hover:border-slate-700 shadow-sm dark:shadow-none'
                }`}
              >
                {isAI && (
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-purple-600 text-white text-[11px] font-semibold mb-3">
                    <Sparkles className="w-3 h-3" />
                    <span>Spécialité Principale</span>
                  </div>
                )}

                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                  {isAI && <Brain className="w-5 h-5 text-purple-600 dark:text-purple-400" />}
                  <span>{skillGroup.category}</span>
                </h3>

                <ul className="space-y-2.5">
                  {skillGroup.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                    >
                      <CheckCircle
                        className={`w-4 h-4 flex-shrink-0 ${
                          isAI
                            ? 'text-purple-600 dark:text-purple-400'
                            : 'text-cyan-600 dark:text-cyan-400'
                        }`}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
