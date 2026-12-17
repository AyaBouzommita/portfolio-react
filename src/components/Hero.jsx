import React from 'react';
import { ArrowRight, Brain, Code2, Github, Linkedin, GraduationCap, Layers } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

export default function Hero() {
  const { projects, profile } = usePortfolio();
  return (
    <section id="home" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Background lights */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[620px] bg-gradient-to-tr from-cyan-500/15 via-indigo-500/15 to-purple-500/15 dark:from-cyan-600/20 dark:via-indigo-600/20 dark:to-purple-600/15 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-1/3 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-2xl pointer-events-none -z-10" />

      {/* Grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#94a3b815_1px,transparent_1px),linear-gradient(to_bottom,#94a3b815_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#1e293b18_1px,transparent_1px),linear-gradient(to_bottom,#1e293b18_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          {/* Status Badge */}
          <div className="inline-flex flex-wrap items-center justify-center gap-2 px-4 py-1.5 rounded-full bg-white/90 dark:bg-slate-900/90 border border-cyan-500/30 text-cyan-700 dark:text-cyan-300 text-xs sm:text-sm font-medium mb-6 shadow-sm backdrop-blur-md">
            <GraduationCap className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
            <span>Ingénieure Génie Logiciel & SI</span>
            <span className="text-slate-400 dark:text-slate-600">•</span>
            <span className="text-purple-700 dark:text-purple-300 font-semibold flex items-center gap-1">
              <Brain className="w-3.5 h-3.5 inline" /> Spécialité IA, OCR & NLP
            </span>
          </div>

          {/* Main Title */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-[1.12] mb-6">
            {profile.full_name} <br className="hidden sm:block" />
            <span className="gradient-text">IA, Fullstack & Mobile</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-300/90 max-w-2xl mx-auto font-normal leading-relaxed mb-6">
            Je conçois des systèmes intelligents basés sur l'<strong className="text-purple-700 dark:text-purple-300">OCR Multimodal</strong>, le <strong className="text-cyan-700 dark:text-cyan-300">NLP</strong> et la <strong className="text-slate-900 dark:text-white">Computer Vision</strong>, ainsi que des applications web et mobiles robustes.
          </p>

          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed mb-10 bg-white/80 dark:bg-slate-900/50 p-4 rounded-2xl border border-slate-200 dark:border-slate-800/80 shadow-sm dark:shadow-none">
            Découvrez mes <span className="text-cyan-600 dark:text-cyan-400 font-semibold">{projects.length} projets GitHub</span> : projets IA (<em>Arabic Multimodal OCR</em> chez <span className="text-slate-900 dark:text-white font-medium">NeoLedge</span>, <em>AUTOFLOW-AI</em>, <em>Moteur TF-IDF & BM25</em>), architectures <span className="text-slate-900 dark:text-white font-medium">MERN / ASP.NET / JEE</span>, <span className="text-slate-900 dark:text-white font-medium">Flutter</span> et <span className="text-slate-900 dark:text-white font-medium">React</span>.
          </p>

          {/* Call to Actions */}
          <div className="flex flex-wrap items-center justify-center gap-4 w-full sm:w-auto">
            <a
              href="#projects"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:-translate-y-0.5 transition-all duration-200 group"
            >
              <Layers className="w-4 h-4" />
              <span>Explorer mes {projects.length} Projets</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>

            <a
              href="https://www.linkedin.com/in/aya-bouzommita/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl font-semibold text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 bg-white dark:bg-slate-900/90 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-none transition-all duration-200"
            >
              <Linkedin className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              <span>LinkedIn</span>
            </a>

            <a
              href="https://github.com/AyaBouzommita"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl font-semibold text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white bg-white dark:bg-slate-900/90 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-none transition-all duration-200"
            >
              <Github className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
              <span>Profil GitHub</span>
            </a>

            <a
              href="#skills"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl font-semibold text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white bg-white/80 dark:bg-slate-900/60 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800/80 transition-all duration-200"
            >
              <Code2 className="w-4 h-4 text-purple-600 dark:text-purple-400" />
              <span>Mes Compétences</span>
            </a>
          </div>

          {/* Highlights Row */}
          <div className="mt-14 pt-8 border-t border-slate-200 dark:border-slate-800/80 grid grid-cols-2 md:grid-cols-4 gap-5 w-full max-w-3xl">
            <div className="flex flex-col items-center p-3.5 rounded-xl bg-white/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800/50 shadow-sm dark:shadow-none">
              <span className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white font-mono">{projects.length}+</span>
              <span className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">Projets GitHub</span>
            </div>
            <div className="flex flex-col items-center p-3.5 rounded-xl bg-white/80 dark:bg-slate-900/40 border border-purple-200 dark:border-purple-500/30 shadow-sm dark:shadow-none">
              <span className="text-2xl sm:text-3xl font-bold text-purple-600 dark:text-purple-400 font-mono">IA & OCR</span>
              <span className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">NLP & Vision</span>
            </div>
            <div className="flex flex-col items-center p-3.5 rounded-xl bg-white/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800/50 shadow-sm dark:shadow-none">
              <span className="text-2xl sm:text-3xl font-bold text-cyan-600 dark:text-cyan-400 font-mono">Fullstack</span>
              <span className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">MERN • .NET • JEE</span>
            </div>
            <div className="flex flex-col items-center p-3.5 rounded-xl bg-white/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800/50 shadow-sm dark:shadow-none">
              <span className="text-2xl sm:text-3xl font-bold text-indigo-600 dark:text-indigo-400 font-mono">Mobile</span>
              <span className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">Flutter & Dart</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
