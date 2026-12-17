import React from 'react';
import { Presentation, Download, ExternalLink, Layers } from 'lucide-react';
import { presentations } from '../data/projects';

export default function Presentations() {
  return (
    <section
      id="presentations"
      className="py-24 relative bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800/60 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-cyan-600 dark:text-cyan-400 text-xs font-mono font-medium mb-4 shadow-sm dark:shadow-none">
            <Presentation className="w-3.5 h-3.5" />
            <span>SUPPORTS DE SOUTENANCE</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
            Présentations <span className="gradient-text">de Projets (PDF)</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl">
            Retrouvez mes supports de présentation et diaporamas de soutenance (distincts des rapports techniques).
          </p>
        </div>

        {/* Presentations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {presentations.map((pres) => (
            <div
              key={pres.id}
              className="flex flex-col justify-between p-6 rounded-2xl bg-slate-50/70 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 hover:border-cyan-400/60 dark:hover:border-cyan-500/50 shadow-sm dark:shadow-none transition-all duration-300 hover:-translate-y-1"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="w-11 h-11 rounded-xl bg-cyan-50 dark:bg-cyan-500/10 border border-cyan-200 dark:border-cyan-500/30 flex items-center justify-center text-cyan-600 dark:text-cyan-400 flex-shrink-0">
                    <Presentation className="w-5 h-5" />
                  </div>
                  <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 text-xs font-mono">
                    {pres.year}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1.5">
                  {pres.title}
                </h3>
                <p className="text-xs font-medium text-cyan-600 dark:text-cyan-400 mb-3 flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 flex-shrink-0" />
                  <span>{pres.context}</span>
                </p>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                  {pres.description}
                </p>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-3 pt-4 border-t border-slate-200/70 dark:border-slate-800">
                <a
                  href={pres.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl bg-cyan-50 dark:bg-cyan-500/10 hover:bg-cyan-600 text-cyan-700 dark:text-cyan-300 hover:text-white border border-cyan-200 dark:border-cyan-500/30 text-xs font-semibold transition-all"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Voir la Présentation</span>
                </a>
                <a
                  href={pres.pdfUrl}
                  download
                  className="inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 text-xs font-semibold transition-all"
                  title="Télécharger la présentation PDF"
                >
                  <Download className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
