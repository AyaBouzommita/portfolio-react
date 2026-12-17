import React, { useState, useMemo } from 'react';
import {
  ExternalLink,
  Github,
  Sparkles,
  Eye,
  Layers,
  Search,
  Star,
  Brain,
  PlayCircle,
  Calendar,
  Code2,
  Award,
  RotateCcw,
  Server,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import ProjectModal from './ProjectModal';

export default function Projects() {
  const { projects, categories } = usePortfolio();
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedYear, setSelectedYear] = useState('all');
  const [selectedStack, setSelectedStack] = useState('all');
  const [selectedCompetence, setSelectedCompetence] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);
  const [openInVideo, setOpenInVideo] = useState(false);

  const years = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.year).filter(Boolean)));
    return unique.sort((a, b) => Number(b) - Number(a));
  }, [projects]);

  const stacks = useMemo(() => {
    return Array.from(new Set(projects.map((p) => p.stack).filter(Boolean))).sort();
  }, [projects]);

  const competencesList = useMemo(() => {
    const set = new Set();
    projects.forEach((p) => (p.competences || []).forEach((c) => set.add(c)));
    return Array.from(set).sort();
  }, [projects]);

  const hasActiveFilters =
    activeCategory !== 'all' ||
    searchQuery.trim() !== '' ||
    selectedYear !== 'all' ||
    selectedStack !== 'all' ||
    selectedCompetence !== 'all';

  const resetFilters = () => {
    setActiveCategory('all');
    setSearchQuery('');
    setSelectedYear('all');
    setSelectedStack('all');
    setSelectedCompetence('all');
  };

  const filteredProjects = useMemo(() => {
    const matchesSelectedCategory = (project) => {
      if (activeCategory === 'all') return true;
      if (activeCategory === 'fullstack') {
        return (
          project.category === 'fullstack' ||
          project.category === 'devops' ||
          (Array.isArray(project.categories) &&
            (project.categories.includes('fullstack') || project.categories.includes('devops')))
        );
      }
      if (activeCategory === 'academic') {
        return (
          project.category === 'frontend' ||
          project.category === 'academic' ||
          (Array.isArray(project.categories) &&
            (project.categories.includes('frontend') || project.categories.includes('academic')))
        );
      }
      return (
        project.category === activeCategory ||
        (Array.isArray(project.categories) && project.categories.includes(activeCategory))
      );
    };

    const getPriorityRank = (project) => {
      const id = (project.id || '').toLowerCase();
      const title = (project.title || '').toLowerCase();
      if (id === 'gestion-oleiculture' || title.includes('oliveya')) return 1;
      if (id === 'arabic-ocr-multimodal' || title.includes('arabic multimodal ocr')) return 2;
      if (id === 'autoflow-ai' || title.includes('autoflow')) return 3;
      if (title.includes('flower classification')) return 4;
      if (title.includes('kepler exoplanet')) return 5;
      if (title.includes('arabic tweet classification')) return 6;
      return 100;
    };

    return projects
      .filter((project) => {
        const matchesCategory = matchesSelectedCategory(project);
        const matchesYear = selectedYear === 'all' || project.year === selectedYear;
        const matchesStack = selectedStack === 'all' || project.stack === selectedStack;
        const matchesCompetence =
          selectedCompetence === 'all' ||
          (project.competences && project.competences.includes(selectedCompetence));

        const q = searchQuery.trim().toLowerCase();
        if (!q) {
          return matchesCategory && matchesYear && matchesStack && matchesCompetence;
        }

        const matchesSearch =
          project.title.toLowerCase().includes(q) ||
          project.subtitle.toLowerCase().includes(q) ||
          project.description.toLowerCase().includes(q) ||
          (project.stack && project.stack.toLowerCase().includes(q)) ||
          (project.competences && project.competences.some((c) => c.toLowerCase().includes(q))) ||
          project.tags.some((t) => t.toLowerCase().includes(q));

        return matchesCategory && matchesYear && matchesStack && matchesCompetence && matchesSearch;
      })
      .sort((a, b) => getPriorityRank(a) - getPriorityRank(b));
  }, [projects, activeCategory, searchQuery, selectedYear, selectedStack, selectedCompetence]);

  return (
    <section id="projects" className="py-24 relative">
      {/* Background accents */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-cyan-600 dark:text-cyan-400 text-xs font-mono font-medium mb-4 shadow-sm dark:shadow-none">
            <Layers className="w-3.5 h-3.5" />
            <span>PORTFOLIO GITHUB COMPLET</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
            Mes Réalisations <span className="gradient-text">IA, Fullstack & Mobile</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl">
            L'intégralité de mes {projects.length} projets GitHub, avec un accent particulier sur mes réalisations en <strong className="text-purple-600 dark:text-purple-300">Intelligence Artificielle, OCR & NLP</strong>.
          </p>
        </div>

        {/* Search & Filter Bar */}
        <div className="flex flex-col items-center gap-5 mb-12">
          {/* Search Input */}
          <div className="relative w-full max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Rechercher un projet, une techno (Python, OCR, React...)"
              className="w-full pl-11 pr-4 py-2.5 rounded-xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 focus:border-cyan-500 focus:outline-none text-sm text-slate-800 dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-500 shadow-sm dark:shadow-none transition-colors"
            />
          </div>

          {/* Filter Categories */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.id;
              const isAI = cat.id === 'ai';
              const isDevOps = cat.id === 'devops';
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 flex items-center gap-2 ${
                    isActive
                      ? isAI
                        ? 'bg-purple-600 text-white font-semibold shadow-lg shadow-purple-500/25 scale-105'
                        : isDevOps
                        ? 'bg-emerald-600 text-white font-semibold shadow-lg shadow-emerald-500/25 scale-105'
                        : 'bg-cyan-500 text-slate-950 font-semibold shadow-lg shadow-cyan-500/25 scale-105'
                      : 'bg-white dark:bg-slate-900/80 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800/80 shadow-sm dark:shadow-none'
                  }`}
                >
                  {isAI && <Brain className="w-3.5 h-3.5" />}
                  {isDevOps && <Server className="w-3.5 h-3.5" />}
                  <span>{cat.label}</span>
                  <span
                    className={`text-xs px-1.5 py-0.5 rounded-full ${
                      isActive
                        ? 'bg-black/15 text-current'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Multi-criteria Filters: Date, Stack, Compétences */}
          <div className="w-full max-w-4xl grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
            {/* Filter by Date */}
            <div className="relative">
              <Calendar className="w-4 h-4 text-cyan-600 dark:text-cyan-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                aria-label="Filtrer par date"
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 focus:border-cyan-500 focus:outline-none text-sm text-slate-700 dark:text-slate-200 shadow-sm dark:shadow-none cursor-pointer"
              >
                <option value="all">Date : Toutes les années</option>
                {years.map((year) => (
                  <option key={year} value={year}>
                    Année {year}
                  </option>
                ))}
              </select>
            </div>

            {/* Filter by Stack */}
            <div className="relative">
              <Code2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                aria-label="Filtrer par stack"
                value={selectedStack}
                onChange={(e) => setSelectedStack(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 focus:border-cyan-500 focus:outline-none text-sm text-slate-700 dark:text-slate-200 shadow-sm dark:shadow-none cursor-pointer"
              >
                <option value="all">Stack : Toutes les stacks</option>
                {stacks.map((stack) => (
                  <option key={stack} value={stack}>
                    {stack}
                  </option>
                ))}
              </select>
            </div>

            {/* Filter by Compétences */}
            <div className="relative">
              <Award className="w-4 h-4 text-purple-600 dark:text-purple-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                aria-label="Filtrer par compétence"
                value={selectedCompetence}
                onChange={(e) => setSelectedCompetence(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 focus:border-cyan-500 focus:outline-none text-sm text-slate-700 dark:text-slate-200 shadow-sm dark:shadow-none cursor-pointer"
              >
                <option value="all">Compétence : Toutes</option>
                {competencesList.map((comp) => (
                  <option key={comp} value={comp}>
                    {comp}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Active filter summary & Reset */}
          {hasActiveFilters && (
            <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-slate-600 dark:text-slate-400">
              <span>
                <strong className="text-slate-900 dark:text-white">{filteredProjects.length}</strong> projet{filteredProjects.length > 1 ? 's' : ''} trouvé{filteredProjects.length > 1 ? 's' : ''} sur {projects.length}
              </span>
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-200/70 dark:bg-slate-800 hover:bg-slate-300/70 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-medium transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Réinitialiser les filtres</span>
              </button>
            </div>
          )}
        </div>

        {/* Projects Grid */}
        {filteredProjects.length === 0 ? (
          <div className="text-center py-16 bg-white dark:bg-slate-900/40 rounded-2xl border border-slate-200 dark:border-slate-800">
            <p className="text-slate-500 dark:text-slate-400 text-base">Aucun projet ne correspond à votre recherche.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className={`group relative flex flex-col rounded-2xl bg-white dark:bg-slate-900/70 border overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-cyan-500/10 ${
                  project.category === 'ai'
                    ? 'border-purple-300 dark:border-purple-500/40 hover:border-purple-500 dark:hover:border-purple-400'
                    : project.featured
                    ? 'border-cyan-300 dark:border-cyan-500/30 hover:border-cyan-500 dark:hover:border-cyan-400/60'
                    : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700/80'
                }`}
              >
                {/* Card Image Banner */}
                <div className="relative h-48 w-full overflow-hidden bg-slate-900">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-85 group-hover:opacity-100"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

                  {/* Badge */}
                  <div className="absolute top-3 left-3 flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-950/85 backdrop-blur-md border border-cyan-500/30 text-cyan-300 text-xs font-mono font-semibold">
                    {project.featured ? (
                      <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                    ) : (
                      <Sparkles className="w-3 h-3 text-cyan-400" />
                    )}
                    <span>{project.badge}</span>
                  </div>

                  {/* Category Pill */}
                  <div
                    className={`absolute top-3 right-3 px-2.5 py-1 rounded-lg backdrop-blur-md border text-xs font-medium ${
                      project.category === 'ai'
                        ? 'bg-purple-950/85 border-purple-500/40 text-purple-200'
                        : 'bg-slate-900/85 border-slate-700 text-slate-200'
                    }`}
                  >
                    {project.categoryLabel}
                  </div>

                  {/* Quick Info Button */}
                  <button
                    onClick={() => {
                      setOpenInVideo(false);
                      setSelectedProject(project);
                    }}
                    className="absolute bottom-3 right-3 p-2 rounded-xl bg-slate-900/90 hover:bg-cyan-500 text-slate-200 hover:text-slate-950 border border-slate-700 hover:border-cyan-400 transition-all shadow-md"
                    title="Voir les détails"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                </div>

                {/* Card Content */}
                <div className="flex flex-col flex-grow p-6">
                  <div className="mb-3">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-300 transition-colors">
                        {project.title}
                      </h3>
                      {(project.dateLabel || project.year) && (
                        <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-[11px] font-mono flex-shrink-0">
                          {project.dateLabel || project.year}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-0.5">{project.subtitle}</p>
                  </div>

                  <p className="text-sm text-slate-600 dark:text-slate-300 line-clamp-3 leading-relaxed mb-5 flex-grow">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.tags.slice(0, 4).map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800/90 text-slate-700 dark:text-slate-300 text-[11px] font-mono border border-slate-200 dark:border-slate-700/60"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-3 pt-4 border-t border-slate-100 dark:border-slate-800/80">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl bg-cyan-50 dark:bg-cyan-500/10 hover:bg-cyan-500 text-cyan-700 dark:text-cyan-300 hover:text-white dark:hover:text-slate-950 border border-cyan-200 dark:border-cyan-500/30 text-xs font-semibold transition-all"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Démo Live</span>
                      </a>
                    )}
                    {project.videoUrl && (
                      <button
                        type="button"
                        onClick={() => {
                          setOpenInVideo(true);
                          setSelectedProject(project);
                        }}
                        className="flex-1 inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl bg-cyan-50 dark:bg-cyan-500/10 hover:bg-cyan-500 text-cyan-700 dark:text-cyan-300 hover:text-white dark:hover:text-slate-950 border border-cyan-200 dark:border-cyan-500/30 text-xs font-semibold transition-all"
                      >
                        <PlayCircle className="w-3.5 h-3.5" />
                        <span>Démo Vidéo</span>
                      </button>
                    )}
                    {project.colabUrl && (
                      <a
                        href={project.colabUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl bg-amber-50 dark:bg-amber-500/10 hover:bg-amber-500 text-amber-700 dark:text-amber-300 hover:text-white dark:hover:text-slate-950 border border-amber-200 dark:border-amber-500/30 text-xs font-semibold transition-all"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Colab</span>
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
                          className={`${
                            project.liveUrl || project.videoUrl || project.colabUrl ? 'flex-1' : 'w-full'
                          } inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 text-xs font-semibold transition-all`}
                        >
                          <Github className="w-3.5 h-3.5" />
                          <span>Code Source</span>
                        </a>
                      )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Project Details Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          initialShowVideo={openInVideo}
          onClose={() => {
            setSelectedProject(null);
            setOpenInVideo(false);
          }}
        />
      )}
    </section>
  );
}
