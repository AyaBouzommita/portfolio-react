import React from 'react';
import { Briefcase, Calendar, CheckCircle2 } from 'lucide-react';

const experienceItems = [
  {
    id: 'neoledge-2026',
    company: 'NeoLedge',
    role: "Stage d'été 2026 — OCR Multimodal & IA",
    period: 'Juin – Août 2026',
    subject:
      "Développement d'une solution OCR multimodale pour le traitement de documents arabes, français et anglais.",
    points: [
      'Développement du pipeline OCR multilingue et détection de mise en page avec YOLOv11s',
      'Fine-tuning, évaluation (CER/WER), correction linguistique (AraBERT / RoBERTa) et reconstruction multimodale',
      "Développement d'une API Django REST, tests Pytest et intégration continue (GitHub Actions)",
      'Travail en équipe et organisation en sprints',
    ],
    metrics: [
      'Dataset : 10 045 images (4 824 ground truth)',
      'mAP50 : 0,82 → 0,96 · mAP50-95 : 0,47 → 0,81',
      'Temps : 18,7 s → 6,9 s (~2,7×)',
    ],
  },
  {
    id: 'neoledge-2025',
    company: 'NeoLedge',
    role: "Stage d'été 2025 — DocuScan AI (Mobile & IA)",
    period: 'Juillet – Août 2025',
    subject:
      "Développement de DocuScan AI, une application mobile de traitement de documents.",
    points: [
      'Application mobile Flutter avec intégration OCR',
      'Utilisation locale de Llama 3 via Ollama pour correction, résumé et traduction de documents',
      'Participation au développement backend',
      'Méthodologie Agile/Scrum et suivi sous Azure DevOps',
    ],
    metrics: [],
  },
];

export default function Experiences() {
  return (
    <section id="experiences" className="py-20 relative bg-white dark:bg-slate-950 border-y border-slate-200 dark:border-slate-800/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-indigo-600 dark:text-indigo-400 text-xs font-mono font-medium mb-3">
            <Briefcase className="w-3.5 h-3.5" />
            <span>EXPÉRIENCES PROFESSIONNELLES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Parcours en Entreprise
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {experienceItems.map((exp) => (
            <article
              key={exp.id}
              className="p-6 rounded-2xl bg-slate-50/70 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="px-3 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-500/30 text-xs font-semibold">
                    {exp.company}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-500 dark:text-slate-400">
                    <Calendar className="w-3.5 h-3.5" />
                    {exp.period}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                  {exp.role}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 mb-4 leading-relaxed">
                  {exp.subject}
                </p>

                <ul className="space-y-2 mb-4">
                  {exp.points.map((pt, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400 mt-0.5 flex-shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {exp.metrics.length > 0 && (
                <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap gap-2">
                  {exp.metrics.map((m, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[11px] font-mono text-slate-700 dark:text-slate-200"
                    >
                      {m}
                    </span>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
