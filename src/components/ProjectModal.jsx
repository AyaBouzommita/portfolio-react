import React, { useEffect, useState } from 'react';
import {
  X,
  ExternalLink,
  Github,
  CheckCircle2,
  PlayCircle,
  FileText,
  Download,
  Image as ImageIcon,
  Presentation,
} from 'lucide-react';

export default function ProjectModal({ project, initialShowVideo = false, onClose }) {
  const [showVideo, setShowVideo] = useState(Boolean(initialShowVideo && project?.videoUrl));

  useEffect(() => {
    setShowVideo(Boolean(initialShowVideo && project?.videoUrl));
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, initialShowVideo, onClose]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-slate-950/75 backdrop-blur-md">
      {/* Click outside backdrop */}
      <div className="absolute inset-0" onClick={onClose} />

      <div className="relative w-full max-w-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden z-10 max-h-[90vh] flex flex-col">
        {/* Modal Header Banner or Video Player */}
        <div className="relative h-56 sm:h-64 w-full bg-slate-950 flex-shrink-0">
          {showVideo && project.videoUrl ? (
            <video
              src={project.videoUrl}
              controls
              autoPlay
              className="w-full h-full object-contain bg-black"
            />
          ) : (
            <>
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover opacity-85"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent" />
            </>
          )}

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-slate-950/80 hover:bg-slate-800 text-slate-200 hover:text-white border border-slate-700 transition-colors z-20"
            aria-label="Fermer"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Badges */}
          {!showVideo && (
            <div className="absolute bottom-4 left-6 flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-md bg-cyan-500 text-slate-950 font-bold text-xs">
                {project.badge}
              </span>
              <span className="px-3 py-1 rounded-md bg-slate-900/85 text-slate-200 text-xs font-medium border border-slate-700">
                {project.categoryLabel}
              </span>
            </div>
          )}

          {/* Toggle Video / Banner button if videoUrl exists */}
          {project.videoUrl && (
            <button
              onClick={() => setShowVideo((prev) => !prev)}
              className="absolute bottom-4 right-4 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-xs shadow-lg transition-all z-20"
            >
              {showVideo ? (
                <>
                  <ImageIcon className="w-4 h-4" />
                  <span>Aperçu</span>
                </>
              ) : (
                <>
                  <PlayCircle className="w-4 h-4" />
                  <span>Regarder la Démo</span>
                </>
              )}
            </button>
          )}
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          <div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
              {project.title}
            </h3>
            <p className="text-sm text-cyan-600 dark:text-cyan-400 font-medium">
              {project.subtitle}
            </p>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 font-mono mb-2">
              Présentation
            </h4>
            <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
              {project.description}
            </p>
          </div>

          {project.metrics && project.metrics.length > 0 && (
            <div>
              <h4 className="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 font-mono mb-3">
                Résultats &amp; Évaluation
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {project.metrics.map((m, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700/70"
                  >
                    <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">{m.label}</div>
                    <div className="text-sm font-bold text-indigo-700 dark:text-indigo-300 mt-0.5">{m.value}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {project.details && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {project.details.context && (
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800">
                  <h4 className="text-xs font-semibold text-slate-900 dark:text-white mb-1">Contexte &amp; Problématique</h4>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{project.details.context}</p>
                </div>
              )}
              {project.details.objectives && (
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800">
                  <h4 className="text-xs font-semibold text-slate-900 dark:text-white mb-1">Objectifs</h4>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{project.details.objectives}</p>
                </div>
              )}
              {project.details.architecture && (
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800">
                  <h4 className="text-xs font-semibold text-slate-900 dark:text-white mb-1">Architecture technique</h4>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{project.details.architecture}</p>
                </div>
              )}
              {project.details.methodology && (
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800">
                  <h4 className="text-xs font-semibold text-slate-900 dark:text-white mb-1">Approche &amp; Méthodologie</h4>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{project.details.methodology}</p>
                </div>
              )}
              {project.details.challenges && (
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800">
                  <h4 className="text-xs font-semibold text-slate-900 dark:text-white mb-1">Difficultés rencontrées</h4>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{project.details.challenges}</p>
                </div>
              )}
              {project.details.limits && (
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800">
                  <h4 className="text-xs font-semibold text-slate-900 dark:text-white mb-1">Limites &amp; Perspectives</h4>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{project.details.limits}</p>
                </div>
              )}
            </div>
          )}

          {/* Key Features */}
          <div>
            <h4 className="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 font-mono mb-3">
              Fonctionnalités Clés & Objectifs
            </h4>
            <div className="space-y-2">
              {project.highlights.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                >
                  <CheckCircle2 className="w-4 h-4 text-cyan-600 dark:text-cyan-400 mt-0.5 flex-shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack */}
          <div>
            <h4 className="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 font-mono mb-2">
              Technologies & Notions Abordées
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-medium border border-slate-200 dark:border-slate-700"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="p-4 sm:p-5 bg-slate-50 dark:bg-slate-950/80 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-end gap-2.5">
          {project.videoUrl && !showVideo && (
            <button
              onClick={() => setShowVideo(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-50 dark:bg-cyan-500/10 hover:bg-cyan-500 text-cyan-700 dark:text-cyan-300 hover:text-white dark:hover:text-slate-950 border border-cyan-200 dark:border-cyan-500/30 text-xs font-semibold transition-all"
            >
              <PlayCircle className="w-4 h-4" />
              <span>Regarder la Démo</span>
            </button>
          )}

          {project.pdfUrl && (
            <>
              <a
                href={project.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-purple-50 dark:bg-purple-500/10 hover:bg-purple-600 text-purple-700 dark:text-purple-300 hover:text-white border border-purple-200 dark:border-purple-500/30 text-xs font-semibold transition-all"
              >
                <FileText className="w-4 h-4" />
                <span>Voir le Rapport</span>
              </a>
              <a
                href={project.pdfUrl}
                download
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 text-xs font-semibold transition-all"
                title="Télécharger le rapport PDF"
              >
                <Download className="w-4 h-4" />
                <span>PDF</span>
              </a>
            </>
          )}

          {project.presentationUrl && (
            <a
              href={project.presentationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-50 dark:bg-indigo-500/10 hover:bg-indigo-600 text-indigo-700 dark:text-indigo-300 hover:text-white border border-indigo-200 dark:border-indigo-500/30 text-xs font-semibold transition-all"
            >
              <Presentation className="w-4 h-4" />
              <span>Présentation PDF</span>
            </a>
          )}

          {project.colabUrl && (
            <a
              href={project.colabUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-50 dark:bg-amber-500/10 hover:bg-amber-500 text-amber-700 dark:text-amber-300 hover:text-white dark:hover:text-slate-950 border border-amber-200 dark:border-amber-500/30 text-xs font-semibold transition-all"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Ouvrir dans Colab</span>
            </a>
          )}

          {project.githubUrl &&
            !['flower classification', 'kepler exoplanet', 'arabic tweet classification'].some((t) =>
              (project.title || '').toLowerCase().includes(t)
            ) && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 text-xs font-semibold transition-all"
              >
                <Github className="w-4 h-4" />
                <span>Code Source</span>
              </a>
            )}

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white text-xs font-semibold shadow-md shadow-cyan-500/20 transition-all"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Tester en Live</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
