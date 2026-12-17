import React from 'react';
import {
  GraduationCap,
  Github,
  Linkedin,
  Sparkles,
  Calendar,
  MapPin,
  Mail,
  User,
  HeartHandshake,
  Target,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

const academicSteps = [
  {
    period: '2022',
    title: 'Baccalauréat Mathématiques',
    duration: 'Diplôme national',
    detail: 'Mention Assez Bien',
    active: false,
  },
  {
    period: '2022 – 2024',
    title: 'Cycle préparatoire intégré MPI',
    duration: '2 ans',
    detail: 'Mention Bien',
    active: false,
  },
  {
    period: '2024 – 2027',
    title: "Cycle ingénieur Génie Logiciel & Systèmes d'Information",
    duration: '3 ans · ISIMG',
    detail: 'Formation en cours',
    active: true,
  },
];

export default function About() {
  const { profile } = usePortfolio();

  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 1. Section Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-indigo-600 dark:text-indigo-400 text-xs font-mono font-medium mb-3 shadow-sm">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>PROFIL &amp; PARCOURS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-3">
            À propos de moi
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl">
            Élève ingénieure en Intelligence Artificielle appliquée, alliant conception de systèmes intelligents, LLM et rigueur logicielle.
          </p>
        </div>

        {/* 2. First Part: Two Balanced Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Profile Card + PFE Availability */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="p-6 sm:p-7 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 shadow-sm flex-grow flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-indigo-600 flex items-center justify-center text-white text-lg font-extrabold flex-shrink-0">
                    AB
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      {profile.full_name}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-mono mt-0.5">
                      {profile.role_title}
                    </p>
                    <span className="inline-flex items-center gap-1 mt-2 px-2.5 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-500/30 text-[11px] font-medium">
                      <Sparkles className="w-3 h-3" /> Cursus Ingénieur
                    </span>
                  </div>
                </div>

                <div className="space-y-3 py-4 border-y border-slate-100 dark:border-slate-800 text-sm">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-slate-500 dark:text-slate-400">Formation</span>
                    <span className="font-semibold text-slate-900 dark:text-white">ISIMG</span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-slate-500 dark:text-slate-400">Spécialité</span>
                    <span className="font-semibold text-slate-900 dark:text-white text-right">
                      Génie Logiciel &amp; Systèmes d&apos;Information
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-slate-500 dark:text-slate-400">Diplôme prévu</span>
                    <span className="font-semibold text-indigo-600 dark:text-indigo-400">2027</span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-slate-500 dark:text-slate-400">Expériences</span>
                    <span className="font-semibold text-slate-900 dark:text-white">NeoLedge 2025 et 2026</span>
                  </div>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <a
                  href={profile.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href={profile.linkedin_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-semibold transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>

            {/* PFE Availability Card */}
            <div className="p-5 sm:p-6 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-500/30 space-y-3">
              <div className="flex items-center gap-2 text-indigo-700 dark:text-indigo-300 text-xs font-mono font-semibold uppercase tracking-wider">
                <Calendar className="w-4 h-4 flex-shrink-0" />
                <span>Stage PFE · 6 mois · 2027</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                <MapPin className="w-4 h-4 text-indigo-600 dark:text-indigo-400 flex-shrink-0" />
                <span>
                  Localisations : <strong>France</strong> et <strong>Tunisie</strong>
                </span>
              </div>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs sm:text-sm font-semibold transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>Me contacter</span>
              </a>
            </div>
          </div>

          {/* Right Column: Three Short Distinct Blocks */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-5">
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 shadow-sm flex-1">
              <div className="flex items-center gap-2.5 mb-2.5">
                <div className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                  <User className="w-4 h-4" />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                  Qui suis-je ?
                </h3>
              </div>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                Élève ingénieure en Génie Logiciel et Systèmes d&apos;Information, je m&apos;intéresse à la conception de solutions intelligentes combinant Intelligence Artificielle et ingénierie logicielle.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 shadow-sm flex-1">
              <div className="flex items-center gap-2.5 mb-2.5">
                <div className="w-8 h-8 rounded-lg bg-purple-50 dark:bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center">
                  <HeartHandshake className="w-4 h-4" />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                  Ce qui me caractérise
                </h3>
              </div>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                Sérieuse, motivée et curieuse, j&apos;aime relever de nouveaux défis, découvrir de nouvelles technologies et apprendre rapidement. Ouverte d&apos;esprit et adaptable, je m&apos;intègre facilement dans de nouveaux environnements et apprécie le travail en équipe.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 shadow-sm flex-1">
              <div className="flex items-center gap-2.5 mb-2.5">
                <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                  <Target className="w-4 h-4" />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                  Ma vision
                </h3>
              </div>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                Je souhaite concevoir des solutions intelligentes utiles et fiables, en accordant une importance particulière à la rigueur technique, à l&apos;évaluation et à la qualité logicielle.
              </p>
            </div>
          </div>
        </div>

        {/* 3. Second Part: Full-Width Academic Timeline */}
        <div className="mt-14 pt-10 border-t border-slate-200 dark:border-slate-800">
          <div className="flex items-center justify-between flex-wrap gap-2 mb-8">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
              Mon parcours académique
            </h3>
            <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
              2022 → 2027
            </span>
          </div>

          <div className="relative">
            {/* Subtle horizontal connecting line on desktop */}
            <div className="hidden lg:block absolute top-6 left-6 right-6 h-0.5 bg-indigo-200 dark:bg-indigo-500/30 pointer-events-none" />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {academicSteps.map((step) => (
                <article
                  key={step.period}
                  className={`relative p-6 rounded-2xl border shadow-sm flex flex-col justify-between transition-colors ${
                    step.active
                      ? 'bg-indigo-50/50 dark:bg-indigo-950/25 border-indigo-300 dark:border-indigo-500/40'
                      : 'bg-white dark:bg-slate-900/80 border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span
                        className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-mono font-semibold ${
                          step.active
                            ? 'bg-indigo-600 text-white'
                            : 'bg-slate-100 dark:bg-slate-800 text-indigo-700 dark:text-indigo-300'
                        }`}
                      >
                        {step.period}
                      </span>
                      <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                        {step.duration}
                      </span>
                    </div>

                    <h4 className="text-base font-bold text-slate-900 dark:text-white leading-snug mb-2">
                      {step.title}
                    </h4>
                  </div>

                  <p className="text-xs sm:text-sm font-medium text-indigo-700 dark:text-indigo-300 pt-3 border-t border-slate-100 dark:border-slate-800/80 mt-2">
                    {step.detail}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
