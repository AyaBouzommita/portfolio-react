-- ============================================================
-- Schéma Supabase pour le Portfolio & Espace Admin
-- À exécuter dans : Supabase Dashboard -> SQL Editor -> New Query
-- ============================================================

-- 1. Table Profil (1 seule ligne id = 1)
CREATE TABLE IF NOT EXISTS public.profile (
  id INTEGER PRIMARY KEY DEFAULT 1,
  full_name TEXT NOT NULL DEFAULT 'Aya Bouzommita',
  role_title TEXT NOT NULL DEFAULT 'Ingénieure GL & SI · IA & Fullstack',
  hero_badge TEXT NOT NULL DEFAULT 'Ingénieure Génie Logiciel & SI',
  hero_specialty TEXT NOT NULL DEFAULT 'Spécialité IA, OCR & NLP',
  bio_1 TEXT NOT NULL DEFAULT '',
  bio_2 TEXT NOT NULL DEFAULT '',
  email TEXT NOT NULL DEFAULT 'bouzoumita.aya@gmail.com',
  github_url TEXT NOT NULL DEFAULT 'https://github.com/AyaBouzommita',
  linkedin_url TEXT NOT NULL DEFAULT 'https://www.linkedin.com/in/aya-bouzommita/',
  availability TEXT NOT NULL DEFAULT 'Ouverte aux opportunités',
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Table Projets
CREATE TABLE IF NOT EXISTS public.projects (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  subtitle TEXT DEFAULT '',
  badge TEXT DEFAULT '',
  description TEXT DEFAULT '',
  category TEXT NOT NULL DEFAULT 'ai',
  category_label TEXT DEFAULT 'AI Engineering',
  categories TEXT[] DEFAULT '{}',
  featured BOOLEAN DEFAULT FALSE,
  year TEXT DEFAULT '2026',
  date_label TEXT DEFAULT '',
  stack TEXT DEFAULT '',
  competences TEXT[] DEFAULT '{}',
  tags TEXT[] DEFAULT '{}',
  highlights TEXT[] DEFAULT '{}',
  image TEXT DEFAULT '',
  accent_color TEXT DEFAULT '#06b6d4',
  live_url TEXT,
  github_url TEXT,
  colab_url TEXT,
  video_url TEXT,
  pdf_url TEXT,
  presentation_url TEXT,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Table Compétences
CREATE TABLE IF NOT EXISTS public.skills (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  category TEXT NOT NULL,
  items TEXT[] DEFAULT '{}',
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Table Expériences
CREATE TABLE IF NOT EXISTS public.experiences (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  company TEXT NOT NULL,
  period TEXT NOT NULL,
  description TEXT DEFAULT '',
  type TEXT DEFAULT 'Stage',
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. Table Messages (Formulaire de contact)
CREATE TABLE IF NOT EXISTS public.messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  message TEXT NOT NULL,
  is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- Sécurité RLS (Row Level Security)
-- ============================================================
ALTER TABLE public.profile ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.experiences ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;

-- Lecture publique pour le portfolio
DROP POLICY IF EXISTS "Public read profile" ON public.profile;
CREATE POLICY "Public read profile" ON public.profile FOR SELECT USING (true);

DROP POLICY IF EXISTS "Public read projects" ON public.projects;
CREATE POLICY "Public read projects" ON public.projects FOR SELECT USING (true);

DROP POLICY IF EXISTS "Public read skills" ON public.skills;
CREATE POLICY "Public read skills" ON public.skills FOR SELECT USING (true);

DROP POLICY IF EXISTS "Public read experiences" ON public.experiences;
CREATE POLICY "Public read experiences" ON public.experiences FOR SELECT USING (true);

-- Insertion publique pour les messages de contact
DROP POLICY IF EXISTS "Public insert messages" ON public.messages;
CREATE POLICY "Public insert messages" ON public.messages FOR INSERT WITH CHECK (true);

-- Accès complet réservé à l'Admin connecté (authenticated)
DROP POLICY IF EXISTS "Admin all profile" ON public.profile;
CREATE POLICY "Admin all profile" ON public.profile FOR ALL TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Admin all projects" ON public.projects;
CREATE POLICY "Admin all projects" ON public.projects FOR ALL TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Admin all skills" ON public.skills;
CREATE POLICY "Admin all skills" ON public.skills FOR ALL TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Admin all experiences" ON public.experiences;
CREATE POLICY "Admin all experiences" ON public.experiences FOR ALL TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Admin all messages" ON public.messages;
CREATE POLICY "Admin all messages" ON public.messages FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- ============================================================
-- Bucket Storage pour Images & Fichiers PDF
-- ============================================================
INSERT INTO storage.buckets (id, name, public)
VALUES ('portfolio-media', 'portfolio-media', true)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "Public read portfolio-media" ON storage.objects;
CREATE POLICY "Public read portfolio-media"
ON storage.objects FOR SELECT
USING (bucket_id = 'portfolio-media');

DROP POLICY IF EXISTS "Admin upload portfolio-media" ON storage.objects;
CREATE POLICY "Admin upload portfolio-media"
ON storage.objects FOR INSERT TO authenticated
WITH CHECK (bucket_id = 'portfolio-media');

DROP POLICY IF EXISTS "Admin delete portfolio-media" ON storage.objects;
CREATE POLICY "Admin delete portfolio-media"
ON storage.objects FOR DELETE TO authenticated
USING (bucket_id = 'portfolio-media');
