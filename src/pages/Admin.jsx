import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  Lock,
  LogOut,
  Plus,
  Pencil,
  Trash2,
  Save,
  FolderKanban,
  Cpu,
  User,
  Mail,
  Image as ImageIcon,
  ArrowLeft,
  Upload,
  Copy,
  Check,
  Database,
  AlertTriangle,
  CheckCircle2,
  Loader2,
  Briefcase,
  Eye,
} from 'lucide-react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import {
  usePortfolio,
  defaultProfile,
  defaultExperiences,
} from '../context/PortfolioContext';
import {
  projects as staticProjects,
  skills as staticSkills,
} from '../data/projects';

const CATEGORY_OPTIONS = [
  { id: 'ai', label: 'AI Engineering' },
  { id: 'devops', label: 'DevOps & IA' },
  { id: 'fullstack', label: 'Fullstack & Backend' },
  { id: 'mobile', label: 'Mobile Flutter' },
  { id: 'frontend', label: 'React & Frontend' },
];

const emptyProjectForm = {
  id: '',
  title: '',
  subtitle: '',
  badge: '',
  description: '',
  category: 'ai',
  category_label: 'AI Engineering',
  categoriesText: 'ai',
  featured: false,
  year: '2026',
  date_label: '',
  stack: '',
  competencesText: '',
  tagsText: '',
  highlightsText: '',
  image: '',
  accent_color: '#06b6d4',
  live_url: '',
  github_url: '',
  colab_url: '',
  video_url: '',
  pdf_url: '',
  presentation_url: '',
  sort_order: 0,
};

export default function Admin() {
  const { profile, projects, skills, experiences, refreshData } = usePortfolio();

  const [session, setSession] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [authError, setAuthError] = useState('');

  const [activeTab, setActiveTab] = useState('projects');
  const [toast, setToast] = useState(null);
  const [busy, setBusy] = useState(false);

  // Projects state
  const [editingProject, setEditingProject] = useState(null);
  const [projectForm, setProjectForm] = useState(emptyProjectForm);
  const [showProjectForm, setShowProjectForm] = useState(false);
  const [uploadStatus, setUploadStatus] = useState('');

  // Profile state
  const [profileForm, setProfileForm] = useState(defaultProfile);

  // Skills & Experiences state
  const [newSkillCategory, setNewSkillCategory] = useState('');
  const [newSkillItems, setNewSkillItems] = useState('');
  const [newExp, setNewExp] = useState({
    title: '',
    company: '',
    period: '',
    type: 'Stage',
    description: '',
  });

  // Messages state
  const [messages, setMessages] = useState([]);

  // Media state
  const [mediaFiles, setMediaFiles] = useState([]);
  const [copiedUrl, setCopiedUrl] = useState('');

  const showToast = (type, text) => {
    setToast({ type, text });
    setTimeout(() => setToast(null), 4000);
  };

  useEffect(() => {
    setProfileForm(profile);
  }, [profile]);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      setAuthLoading(false);
      return;
    }

    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setAuthLoading(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession);
    });

    return () => listener.subscription.unsubscribe();
  }, []);

  const loadMessages = useCallback(async () => {
    if (!supabase || !session) return;
    const { data, error } = await supabase
      .from('messages')
      .select('*')
      .order('created_at', { ascending: false });
    if (!error && data) setMessages(data);
  }, [session]);

  const loadMedia = useCallback(async () => {
    if (!supabase || !session) return;
    const { data, error } = await supabase.storage.from('portfolio-media').list('', {
      limit: 100,
      sortBy: { column: 'created_at', order: 'desc' },
    });
    if (!error && data) {
      setMediaFiles(data.filter((f) => f.name !== '.emptyFolderPlaceholder'));
    }
  }, [session]);

  useEffect(() => {
    if (session) {
      loadMessages();
      loadMedia();
    }
  }, [session, loadMessages, loadMedia]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthError('');
    setBusy(true);
    const { error } = await supabase.auth.signInWithPassword({
      email: loginEmail,
      password: loginPassword,
    });
    setBusy(false);
    if (error) {
      setAuthError(error.message);
    }
  };

  const handleLogout = async () => {
    if (supabase) await supabase.auth.signOut();
  };

  // Seed initial data from static projects.js
  const handleSeedInitialData = async () => {
    if (!supabase) return;
    setBusy(true);
    try {
      await supabase.from('profile').upsert(defaultProfile);

      const projectRows = staticProjects.map((p, idx) => ({
        id: p.id,
        title: p.title,
        subtitle: p.subtitle || '',
        badge: p.badge || '',
        description: p.description || '',
        category: p.category || 'ai',
        category_label: p.categoryLabel || 'AI Engineering',
        categories: p.categories || [p.category],
        featured: Boolean(p.featured),
        year: p.year || '2026',
        date_label: p.dateLabel || p.year || '2026',
        stack: p.stack || '',
        competences: p.competences || [],
        tags: p.tags || [],
        highlights: p.highlights || [],
        image: p.image || '',
        accent_color: p.accentColor || '#06b6d4',
        live_url: p.liveUrl || null,
        github_url: p.githubUrl || null,
        video_url: p.videoUrl || null,
        pdf_url: p.pdfUrl || null,
        presentation_url: p.presentationUrl || null,
        sort_order: idx,
      }));
      await supabase.from('projects').upsert(projectRows);

      const { data: existingSkills } = await supabase.from('skills').select('id');
      if (!existingSkills || existingSkills.length === 0) {
        await supabase.from('skills').insert(
          staticSkills.map((s, idx) => ({
            category: s.category,
            items: s.items,
            sort_order: idx,
          }))
        );
      }

      const { data: existingExps } = await supabase.from('experiences').select('id');
      if (!existingExps || existingExps.length === 0) {
        await supabase.from('experiences').insert(
          defaultExperiences.map((ex, idx) => ({
            title: ex.title,
            company: ex.company,
            period: ex.period,
            type: ex.type,
            description: ex.description,
            sort_order: idx,
          }))
        );
      }

      await refreshData();
      showToast('success', 'Données initiales importées dans Supabase avec succès !');
    } catch (err) {
      showToast('error', err.message || "Erreur lors de l'importation.");
    } finally {
      setBusy(false);
    }
  };

  // Upload helper
  const uploadFileToStorage = async (file) => {
    if (!supabase || !file) return null;
    setBusy(true);
    setUploadStatus(`Upload de "${file.name}" en cours...`);
    try {
      const cleanName = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
      console.log('[Admin] Uploading to portfolio-media:', cleanName);
      const { error } = await supabase.storage
        .from('portfolio-media')
        .upload(cleanName, file, { upsert: true });
      if (error) {
        console.error('[Admin] Upload error:', error);
        setUploadStatus(`Erreur upload : ${error.message}`);
        showToast('error', `Erreur upload: ${error.message}`);
        return null;
      }
      const { data } = supabase.storage.from('portfolio-media').getPublicUrl(cleanName);
      console.log('[Admin] Upload success, publicUrl:', data.publicUrl);
      await loadMedia();
      setUploadStatus(`Upload réussi ! Cliquez sur Enregistrer pour sauvegarder.`);
      showToast('success', 'Fichier uploadé et URL mise à jour !');
      return data.publicUrl;
    } catch (err) {
      console.error('[Admin] Unexpected upload error:', err);
      setUploadStatus(`Erreur inattendue : ${err?.message || err}`);
      showToast('error', err?.message || 'Erreur inattendue lors de l’upload.');
      return null;
    } finally {
      setBusy(false);
    }
  };

  // Project CRUD
  const openNewProject = () => {
    setEditingProject(null);
    setProjectForm({ ...emptyProjectForm, sort_order: projects.length });
    setShowProjectForm(true);
  };

  const openEditProject = (p) => {
    setEditingProject(p.id);
    setProjectForm({
      id: p.id,
      title: p.title || '',
      subtitle: p.subtitle || '',
      badge: p.badge || '',
      description: p.description || '',
      category: p.category || 'ai',
      category_label: p.categoryLabel || 'AI Engineering',
      categoriesText: (p.categories || [p.category]).join(', '),
      featured: Boolean(p.featured),
      year: p.year || '2026',
      date_label: p.dateLabel || '',
      stack: p.stack || '',
      competencesText: (p.competences || []).join(', '),
      tagsText: (p.tags || []).join(', '),
      highlightsText: (p.highlights || []).join('\n'),
      image: p.image || '',
      accent_color: p.accentColor || '#06b6d4',
      live_url: p.liveUrl || '',
      github_url: p.githubUrl || '',
      colab_url: p.colabUrl || '',
      video_url: p.videoUrl || '',
      pdf_url: p.pdfUrl || '',
      presentation_url: p.presentationUrl || '',
      sort_order: p.sortOrder ?? 0,
    });
    setShowProjectForm(true);
  };

  const handleSaveProject = async (e) => {
    e.preventDefault();
    if (!supabase) return;
    setBusy(true);
    const id =
      editingProject ||
      projectForm.id.trim() ||
      projectForm.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');

    const catObj = CATEGORY_OPTIONS.find((c) => c.id === projectForm.category);
    const payload = {
      id,
      title: projectForm.title,
      subtitle: projectForm.subtitle,
      badge: projectForm.badge,
      description: projectForm.description,
      category: projectForm.category,
      category_label: projectForm.category_label || catObj?.label || 'AI Engineering',
      categories: projectForm.categoriesText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      featured: projectForm.featured,
      year: projectForm.year,
      date_label: projectForm.date_label || projectForm.year,
      stack: projectForm.stack,
      competences: projectForm.competencesText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      tags: projectForm.tagsText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      highlights: projectForm.highlightsText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      image: projectForm.image,
      accent_color: projectForm.accent_color || '#06b6d4',
      live_url: projectForm.live_url || null,
      github_url: projectForm.github_url || null,
      colab_url: projectForm.colab_url || null,
      video_url: projectForm.video_url || null,
      pdf_url: projectForm.pdf_url || null,
      presentation_url: projectForm.presentation_url || null,
      sort_order: Number(projectForm.sort_order) || 0,
    };

    const { error } = await supabase.from('projects').upsert(payload);
    setBusy(false);
    if (error) {
      showToast('error', error.message);
    } else {
      setShowProjectForm(false);
      await refreshData();
      showToast('success', editingProject ? 'Projet mis à jour !' : 'Projet ajouté !');
    }
  };

  const handleDeleteProject = async (id) => {
    if (!supabase || !window.confirm('Supprimer ce projet ?')) return;
    const { error } = await supabase.from('projects').delete().eq('id', id);
    if (error) {
      showToast('error', error.message);
    } else {
      await refreshData();
      showToast('success', 'Projet supprimé.');
    }
  };

  // Profile Save
  const handleSaveProfile = async (e) => {
    e.preventDefault();
    if (!supabase) return;
    setBusy(true);
    const { error } = await supabase
      .from('profile')
      .upsert({ ...profileForm, id: 1, updated_at: new Date().toISOString() });
    setBusy(false);
    if (error) {
      showToast('error', error.message);
    } else {
      await refreshData();
      showToast('success', 'Informations personnelles enregistrées !');
    }
  };

  // Skills CRUD
  const handleAddSkill = async (e) => {
    e.preventDefault();
    if (!supabase || !newSkillCategory.trim()) return;
    const items = newSkillItems
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const { error } = await supabase.from('skills').insert({
      category: newSkillCategory.trim(),
      items,
      sort_order: skills.length,
    });
    if (error) {
      showToast('error', error.message);
    } else {
      setNewSkillCategory('');
      setNewSkillItems('');
      await refreshData();
      showToast('success', 'Catégorie de compétences ajoutée.');
    }
  };

  const handleDeleteSkill = async (id) => {
    if (!id || !supabase) return;
    const { error } = await supabase.from('skills').delete().eq('id', id);
    if (error) showToast('error', error.message);
    else {
      await refreshData();
      showToast('success', 'Compétence supprimée.');
    }
  };

  // Experiences CRUD
  const handleAddExperience = async (e) => {
    e.preventDefault();
    if (!supabase || !newExp.title.trim()) return;
    const { error } = await supabase.from('experiences').insert({
      ...newExp,
      sort_order: experiences.length,
    });
    if (error) {
      showToast('error', error.message);
    } else {
      setNewExp({ title: '', company: '', period: '', type: 'Stage', description: '' });
      await refreshData();
      showToast('success', 'Expérience ajoutée.');
    }
  };

  const handleDeleteExperience = async (id) => {
    if (!id || !supabase) return;
    const { error } = await supabase.from('experiences').delete().eq('id', id);
    if (error) showToast('error', error.message);
    else {
      await refreshData();
      showToast('success', 'Expérience supprimée.');
    }
  };

  // Messages CRUD
  const handleToggleReadMessage = async (msg) => {
    if (!supabase) return;
    await supabase.from('messages').update({ is_read: !msg.is_read }).eq('id', msg.id);
    loadMessages();
  };

  const handleDeleteMessage = async (id) => {
    if (!supabase) return;
    await supabase.from('messages').delete().eq('id', id);
    loadMessages();
    showToast('success', 'Message supprimé.');
  };

  // Media Delete
  const handleDeleteMedia = async (name) => {
    if (!supabase || !window.confirm(`Supprimer ${name} ?`)) return;
    const { error } = await supabase.storage.from('portfolio-media').remove([name]);
    if (error) showToast('error', error.message);
    else {
      loadMedia();
      showToast('success', 'Fichier supprimé.');
    }
  };

  const copyToClipboard = (url) => {
    navigator.clipboard.writeText(url);
    setCopiedUrl(url);
    setTimeout(() => setCopiedUrl(''), 2000);
  };

  // 1. Supabase not configured screen
  if (!isSupabaseConfigured) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-6">
        <div className="max-w-xl w-full p-8 rounded-2xl bg-slate-900 border border-slate-800 space-y-5">
          <div className="flex items-center gap-3 text-amber-400">
            <AlertTriangle className="w-6 h-6" />
            <h1 className="text-xl font-bold">Configuration Supabase requise</h1>
          </div>
          <p className="text-sm text-slate-300 leading-relaxed">
            L'espace Admin est prêt, mais les variables d'environnement Supabase ne sont pas encore configurées.
          </p>
          <ol className="list-decimal list-inside text-sm text-slate-300 space-y-2">
            <li>Créez un projet gratuit sur <strong>supabase.com</strong>.</li>
            <li>Exécutez le fichier <code>supabase/schema.sql</code> dans <strong>SQL Editor</strong>.</li>
            <li>Créez votre utilisateur Admin dans <strong>Authentication → Users</strong>.</li>
            <li>
              Ajoutez <code>VITE_SUPABASE_URL</code> et <code>VITE_SUPABASE_ANON_KEY</code> dans Vercel (et dans <code>.env</code> en local).
            </li>
          </ol>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-500 text-slate-950 font-semibold text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Retour au Portfolio</span>
          </Link>
        </div>
      </div>
    );
  }

  if (authLoading) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-cyan-400" />
      </div>
    );
  }

  // 2. Login screen
  if (!session) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-6">
        <div className="max-w-md w-full p-8 rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 flex items-center justify-center">
                <Lock className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold">Espace Admin</h1>
                <p className="text-xs text-slate-400">Portfolio Aya Bouzommita</p>
              </div>
            </div>
            <Link to="/" className="text-xs text-cyan-400 hover:underline flex items-center gap-1">
              <ArrowLeft className="w-3.5 h-3.5" /> Portfolio
            </Link>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-mono uppercase text-slate-400 mb-1.5">Email Admin</label>
              <input
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="bouzoumita.aya@gmail.com"
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-cyan-500 focus:outline-none text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-mono uppercase text-slate-400 mb-1.5">Mot de passe</label>
              <input
                type="password"
                required
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-cyan-500 focus:outline-none text-sm"
              />
            </div>

            {authError && (
              <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs">
                {authError}
              </div>
            )}

            <button
              type="submit"
              disabled={busy}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold text-sm flex items-center justify-center gap-2"
            >
              {busy ? <Loader2 className="w-4 h-4 animate-spin" /> : <Lock className="w-4 h-4" />}
              <span>Se connecter</span>
            </button>
          </form>
        </div>
      </div>
    );
  }

  const unreadCount = messages.filter((m) => !m.is_read).length;

  // 3. Authenticated Admin Dashboard
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 px-4 sm:px-8 py-3.5">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 flex items-center justify-center font-bold">
              AB
            </div>
            <div>
              <h1 className="font-bold text-base">Dashboard Admin</h1>
              <p className="text-xs text-slate-400">{session.user.email}</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={handleSeedInitialData}
              disabled={busy}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-indigo-500/15 hover:bg-indigo-500/25 text-indigo-300 border border-indigo-500/30 text-xs font-semibold transition-colors"
              title="Importer les projets et compétences initiaux dans Supabase"
            >
              <Database className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Importer données initiales</span>
            </button>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Voir le site</span>
            </Link>
            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 text-rose-300 border border-rose-500/30 text-xs font-semibold"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Déconnexion</span>
            </button>
          </div>
        </div>
      </header>

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 px-4 py-3 rounded-xl shadow-xl border text-sm font-medium bg-slate-900 border-slate-700 text-white">
          {toast.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          ) : (
            <AlertTriangle className="w-4 h-4 text-rose-400" />
          )}
          <span>{toast.text}</span>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8">
        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {[
            { id: 'projects', label: `Projets (${projects.length})`, icon: FolderKanban },
            { id: 'skills', label: 'Compétences & Expériences', icon: Cpu },
            { id: 'profile', label: 'Infos Personnelles', icon: User },
            {
              id: 'messages',
              label: `Messages${unreadCount > 0 ? ` (${unreadCount} non lus)` : ` (${messages.length})`}`,
              icon: Mail,
            },
            { id: 'media', label: `Médias & PDF (${mediaFiles.length})`, icon: ImageIcon },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  active
                    ? 'bg-cyan-500 text-slate-950 font-semibold shadow-lg shadow-cyan-500/20'
                    : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: PROJECTS */}
        {activeTab === 'projects' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold">Gestion des Projets</h2>
              <button
                onClick={openNewProject}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-sm"
              >
                <Plus className="w-4 h-4" />
                <span>Ajouter un projet</span>
              </button>
            </div>

            {showProjectForm && (
              <form
                onSubmit={handleSaveProject}
                className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold">
                    {editingProject ? `Modifier : ${projectForm.title}` : 'Nouveau Projet'}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setShowProjectForm(false)}
                    className="text-xs text-slate-400 hover:text-white"
                  >
                    Annuler
                  </button>
                </div>

                {uploadStatus && (
                  <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-200 text-xs font-medium">
                    {uploadStatus}
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    required
                    placeholder="Titre du projet *"
                    value={projectForm.title}
                    onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
                    className="px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm"
                  />
                  <input
                    placeholder="Sous-titre"
                    value={projectForm.subtitle}
                    onChange={(e) => setProjectForm({ ...projectForm, subtitle: e.target.value })}
                    className="px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm"
                  />
                  <input
                    placeholder="Badge (ex: Multi-Agents IA)"
                    value={projectForm.badge}
                    onChange={(e) => setProjectForm({ ...projectForm, badge: e.target.value })}
                    className="px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm"
                  />
                  <select
                    value={projectForm.category}
                    onChange={(e) => {
                      const cat = CATEGORY_OPTIONS.find((c) => c.id === e.target.value);
                      setProjectForm({
                        ...projectForm,
                        category: e.target.value,
                        category_label: cat?.label || 'AI Engineering',
                      });
                    }}
                    className="px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm"
                  >
                    {CATEGORY_OPTIONS.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                  <input
                    placeholder="Catégories multiples (ex: ai, devops, fullstack)"
                    value={projectForm.categoriesText}
                    onChange={(e) => setProjectForm({ ...projectForm, categoriesText: e.target.value })}
                    className="px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      placeholder="Année (ex: 2026)"
                      value={projectForm.year}
                      onChange={(e) => setProjectForm({ ...projectForm, year: e.target.value })}
                      className="px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm"
                    />
                    <input
                      placeholder="Date affichée (ex: Nov 2026)"
                      value={projectForm.date_label}
                      onChange={(e) => setProjectForm({ ...projectForm, date_label: e.target.value })}
                      className="px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm"
                    />
                  </div>
                  <input
                    placeholder="Stack (ex: React / FastAPI)"
                    value={projectForm.stack}
                    onChange={(e) => setProjectForm({ ...projectForm, stack: e.target.value })}
                    className="px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm"
                  />
                  <input
                    placeholder="Compétences (séparées par virgules)"
                    value={projectForm.competencesText}
                    onChange={(e) => setProjectForm({ ...projectForm, competencesText: e.target.value })}
                    className="px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm"
                  />
                  <input
                    placeholder="Tags (séparés par virgules)"
                    value={projectForm.tagsText}
                    onChange={(e) => setProjectForm({ ...projectForm, tagsText: e.target.value })}
                    className="px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm"
                  />
                  <input
                    placeholder="Lien GitHub"
                    value={projectForm.github_url}
                    onChange={(e) => setProjectForm({ ...projectForm, github_url: e.target.value })}
                    className="px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm"
                  />
                  <input
                    placeholder="Lien Google Colab"
                    value={projectForm.colab_url}
                    onChange={(e) => setProjectForm({ ...projectForm, colab_url: e.target.value })}
                    className="px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm"
                  />
                  <input
                    placeholder="Lien Démo Live (Vercel...)"
                    value={projectForm.live_url}
                    onChange={(e) => setProjectForm({ ...projectForm, live_url: e.target.value })}
                    className="px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm"
                  />
                  <div className="flex gap-2">
                    <input
                      placeholder="URL Image"
                      value={projectForm.image}
                      onChange={(e) => setProjectForm({ ...projectForm, image: e.target.value })}
                      className="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm"
                    />
                    <label className="px-3 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold cursor-pointer flex items-center gap-1">
                      <Upload className="w-3.5 h-3.5" />
                      <span>Image</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={async (e) => {
                          const file = e.target.files?.[0];
                          e.target.value = '';
                          const url = await uploadFileToStorage(file);
                          if (url) setProjectForm((prev) => ({ ...prev, image: url }));
                        }}
                      />
                    </label>
                  </div>
                  <div className="flex gap-2">
                    <input
                      placeholder="URL Vidéo de démo (.mp4)"
                      value={projectForm.video_url}
                      onChange={(e) => setProjectForm({ ...projectForm, video_url: e.target.value })}
                      className="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm"
                    />
                    <label className="px-3 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold cursor-pointer flex items-center gap-1">
                      <Upload className="w-3.5 h-3.5" />
                      <span>Vidéo</span>
                      <input
                        type="file"
                        accept="video/*"
                        className="hidden"
                        onChange={async (e) => {
                          const url = await uploadFileToStorage(e.target.files?.[0]);
                          if (url) setProjectForm((prev) => ({ ...prev, video_url: url }));
                        }}
                      />
                    </label>
                  </div>
                  <div className="flex gap-2">
                    <input
                      placeholder="URL Rapport PDF"
                      value={projectForm.pdf_url}
                      onChange={(e) => setProjectForm({ ...projectForm, pdf_url: e.target.value })}
                      className="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm"
                    />
                    <label className="px-3 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold cursor-pointer flex items-center gap-1">
                      <Upload className="w-3.5 h-3.5" />
                      <span>PDF</span>
                      <input
                        type="file"
                        accept=".pdf"
                        className="hidden"
                        onChange={async (e) => {
                          const url = await uploadFileToStorage(e.target.files?.[0]);
                          if (url) setProjectForm((prev) => ({ ...prev, pdf_url: url }));
                        }}
                      />
                    </label>
                  </div>
                  <div className="flex gap-2">
                    <input
                      placeholder="URL Présentation PDF"
                      value={projectForm.presentation_url}
                      onChange={(e) => setProjectForm({ ...projectForm, presentation_url: e.target.value })}
                      className="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm"
                    />
                    <label className="px-3 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold cursor-pointer flex items-center gap-1">
                      <Upload className="w-3.5 h-3.5" />
                      <span>Slides</span>
                      <input
                        type="file"
                        accept=".pdf"
                        className="hidden"
                        onChange={async (e) => {
                          const url = await uploadFileToStorage(e.target.files?.[0]);
                          if (url) setProjectForm((prev) => ({ ...prev, presentation_url: url }));
                        }}
                      />
                    </label>
                  </div>
                </div>

                <textarea
                  rows="3"
                  placeholder="Description complète"
                  value={projectForm.description}
                  onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm"
                />

                <textarea
                  rows="3"
                  placeholder="Points clés (1 par ligne)"
                  value={projectForm.highlightsText}
                  onChange={(e) => setProjectForm({ ...projectForm, highlightsText: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm"
                />

                <label className="inline-flex items-center gap-2 text-sm text-slate-300">
                  <input
                    type="checkbox"
                    checked={projectForm.featured}
                    onChange={(e) => setProjectForm({ ...projectForm, featured: e.target.checked })}
                  />
                  <span>Mettre ce projet en avant (Featured)</span>
                </label>

                <div className="flex justify-end gap-3">
                  <button
                    type="submit"
                    disabled={busy}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-sm"
                  >
                    <Save className="w-4 h-4" />
                    <span>Enregistrer</span>
                  </button>
                </div>
              </form>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {projects.map((p) => (
                <div
                  key={p.id}
                  className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-xs font-mono text-cyan-400">{p.badge}</span>
                      <span className="text-xs text-slate-500">{p.dateLabel || p.year}</span>
                    </div>
                    <h3 className="font-bold text-base">{p.title}</h3>
                    <p className="text-xs text-slate-400 line-clamp-2 mt-1">{p.description}</p>
                  </div>
                  <div className="flex items-center gap-2 pt-2 border-t border-slate-800">
                    <button
                      onClick={() => openEditProject(p)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-medium"
                    >
                      <Pencil className="w-3.5 h-3.5" /> Modifier
                    </button>
                    <button
                      onClick={() => handleDeleteProject(p.id)}
                      className="p-2 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 text-rose-300"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: SKILLS & EXPERIENCES */}
        {activeTab === 'skills' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Skills */}
            <div className="space-y-4">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <Cpu className="w-5 h-5 text-purple-400" /> Compétences
              </h2>
              <form onSubmit={handleAddSkill} className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
                <input
                  required
                  placeholder="Nom de la catégorie (ex: Cloud & DevOps)"
                  value={newSkillCategory}
                  onChange={(e) => setNewSkillCategory(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm"
                />
                <input
                  required
                  placeholder="Compétences séparées par virgules (ex: Docker, Jenkins, Terraform)"
                  value={newSkillItems}
                  onChange={(e) => setNewSkillItems(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold"
                >
                  <Plus className="w-3.5 h-3.5" /> Ajouter catégorie
                </button>
              </form>

              <div className="space-y-3">
                {skills.map((s, idx) => (
                  <div key={s.id || idx} className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex justify-between gap-3">
                    <div>
                      <h3 className="font-bold text-sm">{s.category}</h3>
                      <p className="text-xs text-slate-400 mt-1">{(s.items || []).join(' · ')}</p>
                    </div>
                    {s.id && (
                      <button
                        onClick={() => handleDeleteSkill(s.id)}
                        className="p-2 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 text-rose-300 h-fit"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Experiences */}
            <div className="space-y-4">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-cyan-400" /> Expériences
              </h2>
              <form onSubmit={handleAddExperience} className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
                <input
                  required
                  placeholder="Poste / Titre (ex: Stage AI Engineering)"
                  value={newExp.title}
                  onChange={(e) => setNewExp({ ...newExp, title: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    required
                    placeholder="Entreprise (ex: NeoLedge)"
                    value={newExp.company}
                    onChange={(e) => setNewExp({ ...newExp, company: e.target.value })}
                    className="px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm"
                  />
                  <input
                    required
                    placeholder="Période (ex: Été 2026)"
                    value={newExp.period}
                    onChange={(e) => setNewExp({ ...newExp, period: e.target.value })}
                    className="px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm"
                  />
                </div>
                <textarea
                  rows="2"
                  placeholder="Description"
                  value={newExp.description}
                  onChange={(e) => setNewExp({ ...newExp, description: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-semibold"
                >
                  <Plus className="w-3.5 h-3.5" /> Ajouter expérience
                </button>
              </form>

              <div className="space-y-3">
                {experiences.map((ex) => (
                  <div key={ex.id} className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex justify-between gap-3">
                    <div>
                      <div className="text-xs text-cyan-400 font-mono">{ex.company} · {ex.period}</div>
                      <h3 className="font-bold text-sm mt-0.5">{ex.title}</h3>
                      <p className="text-xs text-slate-400 mt-1">{ex.description}</p>
                    </div>
                    {ex.id && !String(ex.id).startsWith('exp-') && (
                      <button
                        onClick={() => handleDeleteExperience(ex.id)}
                        className="p-2 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 text-rose-300 h-fit"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: PROFILE */}
        {activeTab === 'profile' && (
          <form
            onSubmit={handleSaveProfile}
            className="max-w-3xl p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4"
          >
            <h2 className="text-xl font-bold mb-2">Informations Personnelles</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-slate-400 mb-1">Nom complet</label>
                <input
                  value={profileForm.full_name}
                  onChange={(e) => setProfileForm({ ...profileForm, full_name: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">Titre / Rôle</label>
                <input
                  value={profileForm.role_title}
                  onChange={(e) => setProfileForm({ ...profileForm, role_title: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">Email de contact</label>
                <input
                  value={profileForm.email}
                  onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">Disponibilité</label>
                <input
                  value={profileForm.availability}
                  onChange={(e) => setProfileForm({ ...profileForm, availability: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">URL GitHub</label>
                <input
                  value={profileForm.github_url}
                  onChange={(e) => setProfileForm({ ...profileForm, github_url: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">URL LinkedIn</label>
                <input
                  value={profileForm.linkedin_url}
                  onChange={(e) => setProfileForm({ ...profileForm, linkedin_url: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Bio (Paragraphe 1)</label>
              <textarea
                rows="3"
                value={profileForm.bio_1}
                onChange={(e) => setProfileForm({ ...profileForm, bio_1: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Bio (Paragraphe 2)</label>
              <textarea
                rows="3"
                value={profileForm.bio_2}
                onChange={(e) => setProfileForm({ ...profileForm, bio_2: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm"
              />
            </div>
            <button
              type="submit"
              disabled={busy}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-sm"
            >
              <Save className="w-4 h-4" />
              <span>Enregistrer le profil</span>
            </button>
          </form>
        )}

        {/* TAB 4: MESSAGES */}
        {activeTab === 'messages' && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold">Messages reçus</h2>
            {messages.length === 0 ? (
              <div className="p-8 rounded-2xl bg-slate-900 border border-slate-800 text-center text-slate-400 text-sm">
                Aucun message enregistré pour le moment.
              </div>
            ) : (
              <div className="space-y-3">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`p-5 rounded-2xl border transition-colors ${
                      msg.is_read
                        ? 'bg-slate-900/60 border-slate-800'
                        : 'bg-slate-900 border-cyan-500/40'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <div>
                        <span className="font-bold text-sm">{msg.name}</span>
                        <span className="text-xs text-cyan-400 ml-2">{msg.email}</span>
                      </div>
                      <span className="text-xs text-slate-500">
                        {new Date(msg.created_at).toLocaleString('fr-FR')}
                      </span>
                    </div>
                    <p className="text-sm text-slate-300 whitespace-pre-line mb-4">{msg.message}</p>
                    <div className="flex flex-wrap items-center gap-2">
                      <a
                        href={`mailto:${msg.email}?subject=Re: Contact Portfolio`}
                        className="px-3 py-1.5 rounded-lg bg-cyan-500/15 text-cyan-300 text-xs font-semibold"
                      >
                        Répondre par email
                      </a>
                      <button
                        onClick={() => handleToggleReadMessage(msg)}
                        className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 text-xs"
                      >
                        {msg.is_read ? 'Marquer non lu' : 'Marquer lu'}
                      </button>
                      <button
                        onClick={() => handleDeleteMessage(msg.id)}
                        className="px-3 py-1.5 rounded-lg bg-rose-500/15 text-rose-300 text-xs"
                      >
                        Supprimer
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 5: MEDIA & FILES */}
        {activeTab === 'media' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-xl font-bold">Médias & Fichiers (Images / PDF)</h2>
              <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-sm cursor-pointer">
                <Upload className="w-4 h-4" />
                <span>Uploader un fichier</span>
                <input
                  type="file"
                  accept="image/*,video/*,.pdf"
                  className="hidden"
                  onChange={async (e) => {
                    const url = await uploadFileToStorage(e.target.files?.[0]);
                    if (url) showToast('success', 'Fichier uploadé avec succès !');
                  }}
                />
              </label>
            </div>

            {mediaFiles.length === 0 ? (
              <div className="p-8 rounded-2xl bg-slate-900 border border-slate-800 text-center text-slate-400 text-sm">
                Aucun fichier dans le bucket <code>portfolio-media</code>.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {mediaFiles.map((file) => {
                  const { data } = supabase.storage
                    .from('portfolio-media')
                    .getPublicUrl(file.name);
                  const publicUrl = data.publicUrl;
                  return (
                    <div
                      key={file.name}
                      className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col justify-between gap-3"
                    >
                      <div className="truncate text-sm font-medium">{file.name}</div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => copyToClipboard(publicUrl)}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-medium"
                        >
                          {copiedUrl === publicUrl ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-400" /> Copié
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" /> Copier URL
                            </>
                          )}
                        </button>
                        <button
                          onClick={() => handleDeleteMedia(file.name)}
                          className="p-2 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 text-rose-300"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
