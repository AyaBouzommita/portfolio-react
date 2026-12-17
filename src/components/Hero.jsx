import React from 'react';
import { ArrowRight, Brain, Github, Linkedin, Layers, Mail, Calendar } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

export default function Hero() {
  const { projects, profile, experiences, skills } = usePortfolio();

  return (
    <section id="home" className="relative pt-28 pb-14 md:pt-32 md:pb-16 overflow-hidden">
      {/* Subtle background accent */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] bg-gradient-to-tr from-blue-500/10 via-indigo-500/10 to-purple-500/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          {/* Availability Indicator */}
          <div className="inline-flex flex-wrap items-center justify-center gap-2 px-4 py-1.5 rounded-full bg-white dark:bg-slate-900 border border-indigo-200 dark:border-indigo-500/30 text-indigo-700 dark:text-indigo-300 text-xs sm:text-sm font-medium mb-5 shadow-sm">
            <Calendar className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            <span>Recherche d&apos;un stage de fin d&apos;études (PFE) – 6 mois – 2027</span>
          </div>

          {/* Identity */}
          <p className="text-sm sm:text-base font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400 mb-2">
            {profile.full_name}
          </p>

          {/* Main Title */}
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-[1.12] mb-4">
            Ingénieure en Intelligence Artificielle appliquée
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg font-semibold text-indigo-700 dark:text-indigo-300 flex items-center justify-center gap-2 mb-5">
            <Brain className="w-4 h-4 flex-shrink-0" />
            <span>Agents IA · LLM · Machine Learning · Vision par ordinateur</span>
          </p>

          {/* Description */}
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed mb-8">
            Élève ingénieure en Génie Logiciel et Systèmes d&apos;Information, je conçois des systèmes intelligents combinant modèles d&apos;IA, architectures logicielles et automatisation. Je m&apos;intéresse particulièrement aux agents IA, aux systèmes multimodaux et à la fiabilité des solutions intelligentes.
          </p>

          {/* Call to Actions */}
          <div className="flex flex-wrap items-center justify-center gap-3 w-full sm:w-auto">
            <a
              href="#projects"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-white bg-indigo-600 hover:bg-indigo-500 shadow-sm transition-colors group"
            >
              <Layers className="w-4 h-4" />
              <span>Voir mes projets</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </a>

            <a
              href="#contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-slate-800 dark:text-slate-200 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 shadow-sm transition-colors"
            >
              <Mail className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              <span>Me contacter</span>
            </a>

            <a
              href={profile.github_url}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 shadow-sm transition-colors"
            >
              <Github className="w-4 h-4" />
              <span>GitHub</span>
            </a>

            <a
              href={profile.linkedin_url}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 shadow-sm transition-colors"
            >
              <Linkedin className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              <span>LinkedIn</span>
            </a>
          </div>

          {/* Verifiable Highlights Row */}
          <div className="mt-10 pt-7 border-t border-slate-200 dark:border-slate-800 grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-3xl">
            <div className="flex flex-col items-center p-3.5 rounded-xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 shadow-sm">
              <span className="text-2xl font-bold text-slate-900 dark:text-white font-mono">{projects.length}</span>
              <span className="text-xs text-slate-500 dark:text-slate-400 mt-1">Projets présentés</span>
            </div>
            <div className="flex flex-col items-center p-3.5 rounded-xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 shadow-sm">
              <span className="text-2xl font-bold text-indigo-600 dark:text-indigo-400 font-mono">{experiences.length}</span>
              <span className="text-xs text-slate-500 dark:text-slate-400 mt-1">Stages NeoLedge</span>
            </div>
            <div className="flex flex-col items-center p-3.5 rounded-xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 shadow-sm">
              <span className="text-2xl font-bold text-purple-600 dark:text-purple-400 font-mono">{skills.length}</span>
              <span className="text-xs text-slate-500 dark:text-slate-400 mt-1">Domaines techniques</span>
            </div>
            <div className="flex flex-col items-center p-3.5 rounded-xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 shadow-sm">
              <span className="text-2xl font-bold text-blue-600 dark:text-blue-400 font-mono">2027</span>
              <span className="text-xs text-slate-500 dark:text-slate-400 mt-1">Diplôme prévu</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
