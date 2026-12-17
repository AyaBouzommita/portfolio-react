import React from 'react';
import { FileText, Download, ExternalLink, BookOpen } from 'lucide-react';
import { reports } from '../data/projects';

export default function Reports() {
  return (
    <section
      id="reports"
      className="py-24 relative bg-slate-100/70 dark:bg-slate-900/30 border-y border-slate-200 dark:border-slate-800/60 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-purple-600 dark:text-purple-400 text-xs font-mono font-medium mb-4 shadow-sm dark:shadow-none">
            <BookOpen className="w-3.5 h-3.5" />
            <span>DOCUMENTATION & RECHERCHE</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
            Rapports <span className="gradient-text">Techniques (PDF)</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl">
            Consultez et téléchargez mes rapports de stage, mémoires techniques et documentations d'architecture.
          </p>
        </div>

        {/* Reports Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {reports.map((report) => (
            <div
              key={report.id}
              className="flex flex-col justify-between p-6 rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 hover:border-purple-400/60 dark:hover:border-purple-500/50 shadow-sm dark:shadow-none transition-all duration-300 hover:-translate-y-1"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="w-11 h-11 rounded-xl bg-purple-50 dark:bg-purple-500/10 border border-purple-200 dark:border-purple-500/30 flex items-center justify-center text-purple-600 dark:text-purple-400 flex-shrink-0">
                    <FileText className="w-5 h-5" />
                  </div>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-mono">
                    {report.year}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1.5">
                  {report.title}
                </h3>
                <p className="text-xs font-medium text-purple-600 dark:text-purple-400 mb-3">
                  {report.context}
                </p>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                  {report.description}
                </p>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                {report.pdfUrl ? (
                  <>
                    <a
                      href={report.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl bg-purple-50 dark:bg-purple-500/10 hover:bg-purple-600 text-purple-700 dark:text-purple-300 hover:text-white border border-purple-200 dark:border-purple-500/30 text-xs font-semibold transition-all"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Lire le PDF</span>
                    </a>
                    <a
                      href={report.pdfUrl}
                      download
                      className="inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 text-xs font-semibold transition-all"
                      title="Télécharger le PDF"
                    >
                      <Download className="w-3.5 h-3.5" />
                    </a>
                  </>
                ) : (
                  <div className="w-full text-center py-2 px-3 rounded-xl bg-slate-100 dark:bg-slate-800/60 text-slate-500 dark:text-slate-400 text-xs font-mono">
                    PDF en attente ({report.expectedFile})
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
