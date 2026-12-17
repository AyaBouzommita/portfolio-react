import React from 'react';
import { GraduationCap, Brain, Code2, Github, Linkedin, Sparkles } from 'lucide-react';
import { projects } from '../data/projects';

export default function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Card */}
          <div className="lg:col-span-5">
            <div className="p-8 rounded-3xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 shadow-xl shadow-slate-900/5 dark:shadow-cyan-500/5">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-cyan-500 via-blue-600 to-purple-600 flex items-center justify-center text-white text-xl font-extrabold shadow-lg shadow-cyan-500/25">
                  AB
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                    Aya Bouzommita
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-mono mt-0.5">
                    Ingénieure GL & SI · IA & Fullstack
                  </p>
                  <span className="inline-flex items-center gap-1 mt-2 px-2.5 py-0.5 rounded-full bg-cyan-50 dark:bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border border-cyan-200 dark:border-cyan-500/30 text-[11px] font-medium">
                    <Sparkles className="w-3 h-3" /> Cursus Ingénieur
                  </span>
                </div>
              </div>

              <div className="space-y-3.5 py-5 border-y border-slate-100 dark:border-slate-800 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-slate-500 dark:text-slate-400">Domaine</span>
                  <span className="font-semibold text-slate-900 dark:text-white">Génie Logiciel & SI</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500 dark:text-slate-400">Orientation</span>
                  <span className="font-semibold text-purple-600 dark:text-purple-400">Intelligence Artificielle</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500 dark:text-slate-400">Expérience</span>
                  <span className="font-semibold text-cyan-600 dark:text-cyan-400">Stages NeoLedge (2025 & 2026)</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500 dark:text-slate-400">Projets GitHub</span>
                  <span className="font-semibold text-indigo-600 dark:text-indigo-400">{projects.length}+ Projets</span>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href="https://github.com/AyaBouzommita"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 dark:hover:bg-slate-700 text-white text-sm font-semibold transition-all"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/aya-bouzommita/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold transition-all"
                >
                  <Linkedin className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-cyan-600 dark:text-cyan-400 text-xs font-mono font-medium shadow-sm dark:shadow-none">
              <GraduationCap className="w-3.5 h-3.5" />
              <span>PROFIL INGÉNIEUR</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
              Ingénierie Logicielle, <span className="gradient-text">Intelligence Artificielle</span> & Développement Fullstack.
            </h2>

            <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Actuellement étudiante en <strong className="text-slate-900 dark:text-white">Génie Logiciel et Systèmes d'Information</strong>, je me spécialise dans l'<strong className="text-purple-600 dark:text-purple-400">Intelligence Artificielle</strong> (OCR Multimodal, NLP, Computer Vision, Recherche d'Information).
            </p>

            <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed">
              Au fil de mes stages chez <strong className="text-slate-900 dark:text-white">NeoLedge</strong> et de mes {projects.length} projets GitHub, j'ai développé une solide maîtrise de la conception d'applications de bout en bout (React, Node/Express, ASP.NET Core, Java EE, Flutter et Python).
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-none">
                <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white mb-1.5">
                  <Brain className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                  <span>Orientation IA & Systèmes</span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  Modélisation, OCR arabe, NLP, moteurs de recherche TF-IDF/BM25 et systèmes intelligents.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-none">
                <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white mb-1.5">
                  <Code2 className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
                  <span>Rigueur & Clean Code</span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  Architectures modulaires, maintenables et déployées en conditions réelles.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
