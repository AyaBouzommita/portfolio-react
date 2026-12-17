import React from 'react';
import { Video, PlayCircle, Sparkles } from 'lucide-react';
import { demos } from '../data/projects';

export default function Demos() {
  return (
    <section id="demos" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-cyan-600 dark:text-cyan-400 text-xs font-mono font-medium mb-4 shadow-sm dark:shadow-none">
            <Video className="w-3.5 h-3.5" />
            <span>DÉMONSTRATIONS VIDÉO</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
            Démos en <span className="gradient-text">Action</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl">
            Découvrez le fonctionnement réel de mes applications IA, Fullstack et Mobile à travers ces démonstrations vidéo.
          </p>
        </div>

        {/* Demos Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {demos.map((demo) => (
            <div
              key={demo.id}
              className="group flex flex-col rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 hover:border-cyan-400/60 dark:hover:border-cyan-500/50 overflow-hidden shadow-sm dark:shadow-none transition-all duration-300 hover:-translate-y-1"
            >
              {/* Video Player or Placeholder */}
              <div className="relative aspect-video w-full bg-slate-950 flex items-center justify-center overflow-hidden">
                {demo.videoUrl ? (
                  <video
                    src={demo.videoUrl}
                    controls
                    preload="metadata"
                    poster={demo.poster || undefined}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center text-center p-6 text-slate-400">
                    <PlayCircle className="w-12 h-12 text-cyan-500/70 mb-2" />
                    <span className="text-xs font-mono text-slate-400">
                      Vidéo prête à être ajoutée
                    </span>
                    <span className="text-[11px] text-slate-500 mt-1">
                      ({demo.expectedFile})
                    </span>
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-grow">
                <div className="inline-flex items-center gap-1.5 text-xs font-mono text-purple-600 dark:text-purple-400 mb-2">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{demo.category}</span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                  {demo.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed flex-grow">
                  {demo.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
