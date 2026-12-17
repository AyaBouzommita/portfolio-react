# Aya Bouzommita — Portfolio (Applied AI Engineer · Fullstack · DevOps)

Portfolio personnel développé avec **React**, **Vite**, **Tailwind CSS** et **Supabase**, mettant en avant mes réalisations en **AI Engineering (Multi-Agents, OCR Multimodal, Computer Vision, NLP, RAG)**, **Développement Fullstack**, **DevOps** et **Mobile Flutter**.

🌐 **Démo en ligne :** [https://portfolio-react-aya-135c.vercel.app](https://portfolio-react-aya-135c.vercel.app)  
💼 **LinkedIn :** [https://www.linkedin.com/in/aya-bouzommita/](https://www.linkedin.com/in/aya-bouzommita/)  
🐙 **GitHub :** [https://github.com/AyaBouzommita](https://github.com/AyaBouzommita)

---

## ✨ Fonctionnalités Principales

- **Catalogue de Projets (22+ projets)** avec filtrage combiné :
  - **Catégories** : `AI Engineering, Multi-Agents & Vision`, `DevOps`, `Fullstack & Backend`, `Mobile Flutter`, `React & Frontend`
  - **Filtres avancés** : par **Date (année)**, par **Stack**, par **Compétences** et par **recherche textuelle**
  - **Support Google Colab** : bouton direct vers les notebooks Colab
- **Démos Vidéo** : lecteur vidéo intégré (modale projet + section dédiée)
- **Rapports Techniques (PDF)** & **Présentations de Soutenance (PDF)** : deux sections distinctes avec lecture en ligne et téléchargement
- **Compétences & À propos** : mise en avant de la spécialité IA, stages (NeoLedge 2025 & 2026) et stack technique
- **Formulaire de Contact fonctionnel** : envoi direct par email via **EmailJS** + sauvegarde des messages dans **Supabase**
- **Espace Admin (`/admin`)** sécurisé par **Supabase Auth** :
  - Ajout, modification et suppression de projets (avec upload direct d'images, vidéos de démo et PDF vers Supabase Storage)
  - Gestion des compétences et des expériences
  - Modification des informations personnelles
  - Consultation et gestion des messages de contact
  - Gestion des médias et fichiers

---

## 🛠️ Stack Technique

- **Frontend :** React 18, Vite, Tailwind CSS, Lucide Icons, React Router
- **Backend / BaaS :** Supabase (PostgreSQL, Auth, Row Level Security, Storage)
- **Emailing :** EmailJS
- **Déploiement :** Vercel (Frontend) & Git LFS (médias volumineux)

---

## 🚀 Installation & Lancement en local

```bash
# 1. Cloner le dépôt
git clone https://github.com/AyaBouzommita/portfolio-react.git
cd portfolio-react

# 2. Installer les dépendances
npm install

# 3. Configurer les variables d'environnement (.env.local)
VITE_SUPABASE_URL=votre_project_url_supabase
VITE_SUPABASE_ANON_KEY=votre_cle_publique_supabase

# 4. Lancer le serveur de développement
npm run dev
```

Pour initialiser la base de données Supabase, exécutez le script [`supabase/schema.sql`](supabase/schema.sql) dans le **SQL Editor** de votre projet Supabase.
