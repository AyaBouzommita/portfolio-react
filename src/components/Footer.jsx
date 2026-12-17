import React from 'react';
import { Link } from 'react-router-dom';
import { Code2, Github, Linkedin, Heart, Lock } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800/80 py-10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-white">
              <Code2 className="w-5 h-5" />
            </div>
            <div>
              <div className="font-bold text-slate-900 dark:text-white text-sm">
                Aya Bouzommita
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                Portfolio Ingénieure IA, Fullstack & Mobile
              </div>
            </div>
          </div>

          {/* Links */}
          <div className="flex flex-wrap items-center justify-center gap-5 text-xs font-medium text-slate-600 dark:text-slate-400">
            <a href="#home" className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">
              Accueil
            </a>
            <a href="#projects" className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">
              Projets
            </a>
            <a href="#demos" className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">
              Démos
            </a>
            <a href="#reports" className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">
              Rapports
            </a>
            <a href="#presentations" className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">
              Présentations
            </a>
            <a href="#skills" className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">
              Compétences
            </a>
            <a
              href="https://www.linkedin.com/in/aya-bouzommita/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              <Linkedin className="w-3.5 h-3.5" />
              <span>LinkedIn</span>
            </a>
            <a
              href="https://github.com/AyaBouzommita"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
            <Link
              to="/admin"
              className="inline-flex items-center gap-1 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>Admin</span>
            </Link>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-500">
          <span>© 2026 Aya Bouzommita. Tous droits réservés.</span>
          <span className="inline-flex items-center gap-1">
            Conçu avec <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> sous React & Tailwind CSS
          </span>
        </div>
      </div>
    </footer>
  );
}
