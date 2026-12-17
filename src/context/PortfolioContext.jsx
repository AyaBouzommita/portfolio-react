import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import {
  projects as staticProjects,
  skills as staticSkills,
} from '../data/projects';

export const defaultProfile = {
  id: 1,
  full_name: 'Aya Bouzommita',
  role_title: 'Ingénieure GL & SI · IA & Fullstack',
  hero_badge: 'Ingénieure Génie Logiciel & SI',
  hero_specialty: 'Spécialité IA, OCR & NLP',
  bio_1:
    "Actuellement étudiante en Génie Logiciel et Systèmes d'Information, je me spécialise dans l'Intelligence Artificielle (OCR Multimodal, NLP, Computer Vision, Recherche d'Information).",
  bio_2:
    "Au fil de mes stages chez NeoLedge et de mes projets GitHub, j'ai développé une solide maîtrise de la conception d'applications de bout en bout (React, Node/Express, ASP.NET Core, Java EE, Flutter et Python).",
  email: 'bouzoumita.aya@gmail.com',
  github_url: 'https://github.com/AyaBouzommita',
  linkedin_url: 'https://www.linkedin.com/in/aya-bouzommita/',
  availability: 'Ouverte aux opportunités',
};

export const defaultExperiences = [
  {
    id: 'exp-neoledge-2026',
    title: 'Stage d’été — AI & OCR Multimodal',
    company: 'NeoLedge (Zarzis)',
    period: 'Été 2026 · 9 semaines',
    type: 'Stage',
    description:
      "Conception d'un pipeline OCR multimodal (arabe, français, anglais) en équipe Scrum : YOLOv11s, PaddleOCR/EasyOCR, correction AraBERT/RoBERTa, fine-tuning LoRA Florence-2 et API Django REST.",
    sort_order: 1,
  },
  {
    id: 'exp-neoledge-2025',
    title: 'Stage GED & Transformation Numérique',
    company: 'NeoLedge',
    period: '2025',
    type: 'Stage',
    description:
      "Immersion en entreprise dans le domaine de la Gestion Électronique des Documents (GED) et contribution aux solutions de dématérialisation et workflow.",
    sort_order: 2,
  },
];

const mapDbProjectToUi = (row) => ({
  id: row.id,
  title: row.title,
  subtitle: row.subtitle || '',
  badge: row.badge || '',
  description: row.description || '',
  category: row.category || 'ai',
  categoryLabel: row.category_label || 'AI Engineering',
  categories: Array.isArray(row.categories) ? row.categories : [],
  featured: Boolean(row.featured),
  year: row.year || '2026',
  dateLabel: row.date_label || row.year || '2026',
  stack: row.stack || '',
  competences: Array.isArray(row.competences) ? row.competences : [],
  tags: Array.isArray(row.tags) ? row.tags : [],
  highlights: Array.isArray(row.highlights) ? row.highlights : [],
  image: row.image || '',
  accentColor: row.accent_color || '#06b6d4',
  liveUrl: row.live_url || null,
  githubUrl: row.github_url || '',
  colabUrl: row.colab_url || null,
  videoUrl: row.video_url || null,
  pdfUrl: row.pdf_url || null,
  presentationUrl: row.presentation_url || null,
  sortOrder: row.sort_order ?? 0,
});

const matchesCategory = (project, categoryId) =>
  project.category === categoryId ||
  (Array.isArray(project.categories) && project.categories.includes(categoryId));

const PortfolioContext = createContext(null);

export function PortfolioProvider({ children }) {
  const [profile, setProfile] = useState(defaultProfile);
  const [projects, setProjects] = useState(staticProjects);
  const [skills, setSkills] = useState(staticSkills);
  const [experiences, setExperiences] = useState(defaultExperiences);
  const [loading, setLoading] = useState(isSupabaseConfigured);

  const refreshData = useCallback(async () => {
    if (!isSupabaseConfigured || !supabase) {
      setLoading(false);
      return;
    }

    try {
      const [profRes, projRes, skillRes, expRes] = await Promise.all([
        supabase.from('profile').select('*').eq('id', 1).maybeSingle(),
        supabase.from('projects').select('*').order('sort_order', { ascending: true }),
        supabase.from('skills').select('*').order('sort_order', { ascending: true }),
        supabase.from('experiences').select('*').order('sort_order', { ascending: true }),
      ]);

      if (profRes.data) {
        setProfile({ ...defaultProfile, ...profRes.data });
      }
      if (projRes.data && projRes.data.length > 0) {
        setProjects(projRes.data.map(mapDbProjectToUi));
      }
      if (skillRes.data && skillRes.data.length > 0) {
        setSkills(skillRes.data);
      }
      if (expRes.data && expRes.data.length > 0) {
        setExperiences(expRes.data);
      }
    } catch (err) {
      console.error('Erreur chargement Supabase (fallback statique actif):', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshData();
  }, [refreshData]);

  const categories = useMemo(
    () => [
      { id: 'all', label: 'Tous les projets', count: projects.length },
      {
        id: 'ai',
        label: 'AI Engineering, Multi-Agents & Vision',
        count: projects.filter((p) => matchesCategory(p, 'ai')).length,
      },
      {
        id: 'devops',
        label: 'DevOps',
        count: projects.filter((p) => matchesCategory(p, 'devops')).length,
      },
      {
        id: 'fullstack',
        label: 'Fullstack & Backend',
        count: projects.filter((p) => matchesCategory(p, 'fullstack')).length,
      },
      {
        id: 'mobile',
        label: 'Mobile Flutter',
        count: projects.filter((p) => matchesCategory(p, 'mobile')).length,
      },
      {
        id: 'frontend',
        label: 'React & Frontend',
        count: projects.filter((p) => matchesCategory(p, 'frontend')).length,
      },
    ],
    [projects]
  );

  return (
    <PortfolioContext.Provider
      value={{
        profile,
        projects,
        skills,
        experiences,
        categories,
        loading,
        refreshData,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error('usePortfolio must be used within PortfolioProvider');
  }
  return ctx;
}
