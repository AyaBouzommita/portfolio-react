export const projects = [
  // === AI ENGINEERING, MULTI-AGENTS & VISION ===
  {
    id: "arabic-ocr-multimodal",
    badge: "Stage NeoLedge 2026",
    featured: true,
    year: "2026",
    dateLabel: "Juin 2026",
    stack: "Python / IA",
    competences: ["OCR & Computer Vision", "NLP & LLM", "Backend & API REST", "Docker & CI/CD"],
    title: "Arabic Multimodal OCR",
    subtitle: "Pipeline OCR Multilingue, Vision & NLP (Stage NeoLedge)",
    description:
      "Stage d'été de 9 semaines chez NeoLedge (Zarzis) en équipe Scrum de 3 stagiaires : conception d'un pipeline OCR multimodal (arabe, français, anglais) restituant le contenu en Markdown via une API Django REST. Détection de mise en page YOLOv11s (36 classes), prétraitement OpenCV, routage de langue, OCR par région (EasyOCR / PaddleOCR PP-OCRv4), correction contextuelle (AraBERT / RoBERTa), évaluateur CER/WER (JiWER, 45 tests), baseline PaddleOCR (CER aligné 92,69 % → 43,64 % sur 4 824 docs), fine-tuning LoRA/QLoRA Florence-2 et prototype MARBERT.",
    category: "ai",
    categoryLabel: "AI Engineering",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80",
    accentColor: "#a855f7",
    liveUrl: null,
    pdfUrl: "/reports/rapport_stage_neoledge%202026.pdf",
    presentationUrl: "/reports/stage2026.pdf",
    githubUrl: "https://github.com/AyaBouzommita/arabic-ocr-multimodal",
    tags: ["Python", "YOLOv11s / Florence-2", "PaddleOCR / EasyOCR", "AraBERT / MARBERT", "Django REST", "Docker / CI"],
    highlights: [
      "Pipeline d'équipe (YOLOv11s + OCR + AraBERT/RoBERTa) : temps ÷ 2,7 et CER réduit de 0,7409 à 0,5072",
      "Baseline PaddleOCR arabe sur 4 824 documents : CER aligné réduit de 92,69 % à 43,64 % (correction RTL)",
      "Évaluateur CER/WER (JiWER, 45 tests), contrats JSON versionnés et CI GitHub Actions (pytest, flake8, black)",
      "Fine-tuning LoRA/QLoRA de Florence-2 (~1 100 lignes Python) sous contrainte GPU 4 Go & prototype MARBERT"
    ]
  },
  {
    id: "autoflow-ai",
    badge: "Multi-Agents IA · LangGraph",
    featured: true,
    year: "2026",
    dateLabel: "Nov 2026",
    stack: "MERN / FastAPI / LangGraph",
    competences: [
      "Architecture Multi-Agents",
      "NLP & LLM",
      "Data Analytics & KPIs",
      "Backend & API REST",
      "Frontend React",
      "Bases de données",
      "Docker & CI/CD",
      "Déploiement Cloud"
    ],
    categories: ["ai", "fullstack"],
    title: "AUTOFLOW-AI",
    subtitle: "Plateforme Multi-Agents d'Automatisation de Workflows & Data Analytics",
    description:
      "Plateforme intelligente multi-agents d'automatisation et d'analyse de données transformant des fichiers CSV et des instructions en langage naturel en workflows structurés et rapports analytiques. Architecture Full-Stack & AI Engineering : frontend React/Vite (Tailwind CSS, Recharts) déployé sur Vercel, API REST Node.js/Express (JWT, Mongoose, MongoDB Atlas) et service IA Python/FastAPI déployé sur Render. Orchestration multi-agents avec LangGraph & Gemini API (Planning Agent générant le plan d'analyse, validation Human-in-the-Loop avec intégrité SHA-256, puis Execution Agent) couplée à un moteur analytique déterministe Pandas & NumPy (KPIs, agrégations, détection d'anomalies IQR, doublons et valeurs manquantes) avec outils contrôlés par allowlist et conteneurisation Docker.",
    category: "ai",
    categoryLabel: "AI Engineering",
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=800&q=80",
    accentColor: "#38bdf8",
    liveUrl: "https://autoflow-ai-sage.vercel.app",
    githubUrl: "https://github.com/AyaBouzommita/AUTOFLOW-AI",
    tags: ["LangGraph (Multi-Agents)", "FastAPI / Gemini", "Pandas / NumPy", "React / Recharts", "Node.js / Express", "MongoDB Atlas", "Render / Vercel", "Docker / JWT"],
    highlights: [
      "Architecture multi-agents LangGraph & Gemini : Planning Agent → validation Human-in-the-Loop (hash SHA-256) → Execution Agent",
      "Moteur analytique déterministe Pandas & NumPy : KPIs, agrégations, profiling, détection d'anomalies (IQR), doublons et valeurs manquantes",
      "Sécurité renforcée : authentification JWT, outils contrôlés par allowlist et zéro exécution arbitraire de code IA",
      "Déploiement Full-Stack conteneurisé Docker : Frontend React/Recharts sur Vercel, Backend & Service IA sur Render, base MongoDB Atlas"
    ]
  },
  {
    id: "mini-search-engine",
    badge: "NLP & IR",
    featured: true,
    year: "2025",
    dateLabel: "Déc 2025",
    stack: "Python / IA",
    competences: ["RAG & Recherche d'Info", "NLP & LLM", "Backend & API REST"],
    title: "Moteur de Recherche TF-IDF & BM25",
    subtitle: "Index Inversé, Flask & Métriques IR",
    description:
      "Mini moteur de recherche en Python avec index inversé, implémentation des modèles probabilistes TF-IDF et BM25, interface CLI et web Flask, ainsi qu'un module complet d'évaluation (Précision, Rappel, F1, MAP, MRR, courbes P-R).",
    category: "ai",
    categoryLabel: "AI Engineering",
    image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=800&q=80",
    accentColor: "#10b981",
    liveUrl: null,
    githubUrl: "https://github.com/AyaBouzommita/mini-search-engine-TF-IDF-BM25-",
    tags: ["Python", "TF-IDF", "BM25", "Flask", "Information Retrieval"],
    highlights: [
      "Construction d'index inversé et pondération TF-IDF / BM25",
      "Double interface : ligne de commande (CLI) et Web Flask",
      "Évaluation rigoureuse : MAP, MRR, F1-Score et courbes Précision-Rappel"
    ]
  },
  {
    id: "docuscan-ia",
    badge: "Mobile IA",
    featured: true,
    year: "2025",
    dateLabel: "Juil 2025",
    stack: "Flutter / IA",
    competences: ["OCR & Computer Vision", "NLP & LLM", "Mobile Flutter", "Backend & API REST"],
    categories: ["mobile", "ai"],
    title: "DocuScanIA",
    subtitle: "Scanner Intelligent & Analyse IA",
    description:
      "Application mobile intelligente de numérisation et de gestion documentaire (Flutter/Dart). Côté métier : scan de documents (caméra ou PDF), extraction de texte OCR, correction orthographique/grammaticale avec diff visuel, résumé paramétrable (nombre de phrases), traduction multilingue, recherche par mots-clés, export PDF et historique chronologique des traitements. Côté technique : frontend Flutter/Dart, backend C# / .NET (API REST, JWT, Tesseract OCR) et microservice Node.js connecté au LLM Ollama 3.",
    category: "mobile",
    categoryLabel: "Mobile Flutter",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80",
    accentColor: "#06b6d4",
    liveUrl: null,
    videoUrl: "/demos/DocUScanIA.mp4",
    pdfUrl: "/reports/rapport%20DocUScanIA.pdf",
    githubUrl: "https://github.com/AyaBouzommita/DocuScanIA",
    tags: ["Flutter / Dart", "OCR (Tesseract)", "LLM (Ollama 3)", "C# / .NET", "Node.js", "Figma"],
    highlights: [
      "Pipeline complet : capture caméra/PDF, OCR et traitements LLM (correction, résumé, traduction)",
      "Architecture mobile + backend collaboratif (.NET/C# avec JWT + Node.js & Ollama 3)",
      "Gestion documentaire avancée : recherche, historique des actions IA et export PDF"
    ]
  },
  {
    id: "tp-ia",
    badge: "Académique IA",
    featured: false,
    year: "2025",
    dateLabel: "Fév 2025",
    stack: "Python / IA",
    competences: ["Machine Learning"],
    title: "Travaux Pratiques IA",
    subtitle: "Algorithmes & Résolution de Problèmes",
    description:
      "Ensemble de travaux pratiques d'Intelligence Artificielle couvrant les algorithmes de recherche, l'apprentissage automatique et la modélisation de problèmes complexes.",
    category: "ai",
    categoryLabel: "AI Engineering",
    image: "https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=800&q=80",
    accentColor: "#8b5cf6",
    liveUrl: null,
    githubUrl: "https://github.com/AyaBouzommita/Tp-IA",
    tags: ["Python", "IA", "Algorithmes", "Machine Learning"],
    highlights: [
      "Implémentation d'algorithmes fondamentaux d'Intelligence Artificielle",
      "Expérimentation et analyse de performances"
    ]
  },

  // === FULLSTACK & BACKEND ===
  {
    id: "projet-mern",
    badge: "Fullstack MERN",
    featured: true,
    year: "2026",
    dateLabel: "Nov 2026",
    stack: "MERN / Fullstack",
    competences: ["Backend & API REST", "Frontend React", "Bases de données"],
    title: "Projet Fullstack MERN",
    subtitle: "MongoDB, Express, React & Node.js",
    description:
      "Application web complète reposant sur la stack MERN. Architecture découplée avec API REST sécurisée sous Node.js/Express, persistance NoSQL MongoDB et interface utilisateur dynamique en React.",
    category: "fullstack",
    categoryLabel: "Fullstack & Backend",
    image: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?auto=format&fit=crop&w=800&q=80",
    accentColor: "#22c55e",
    liveUrl: null,
    githubUrl: "https://github.com/AyaBouzommita/Projet-MERN",
    tags: ["MongoDB", "Express.js", "React", "Node.js", "REST API"],
    highlights: [
      "Architecture Fullstack MERN complète et modulaire",
      "API RESTful avec opérations CRUD et gestion des données",
      "Interface React connectée au backend Node/Express"
    ]
  },
  {
    id: "ecommerce-aspnet",
    badge: "ASP.NET Core",
    featured: true,
    year: "2025",
    dateLabel: "Déc 2025",
    stack: "ASP.NET Core",
    competences: ["Backend & API REST", "Bases de données"],
    title: "E-Commerce ASP.NET Core",
    subtitle: "Application Web MVC Complète",
    description:
      "Application E-Commerce complète sous ASP.NET Core MVC 6.0. Côté métier : catalogue paginé avec filtrage multicritères (catégorie, prix, couleur, taille) et tri, suggestions cross-selling (4 produits similaires), panier intelligent par taille, tunnel de commande transactionnel avec historique, wishlist instantanée en AJAX et avis/notes (1-5 étoiles) avec moyenne recalculée. Côté technique : Entity Framework Core, SQL Server, requêtes LINQ dynamiques, ASP.NET Core Identity et vues Razor.",
    category: "fullstack",
    categoryLabel: "Fullstack & Backend",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80",
    accentColor: "#6366f1",
    liveUrl: null,
    videoUrl: "/demos/DotNet.mp4",
    pdfUrl: "/reports/Rapport%20Projet_DotNet.pdf",
    githubUrl: "https://github.com/AyaBouzommita/ECommerceApp-AspNetCore",
    tags: ["ASP.NET Core MVC 6", "C#", "Entity Framework Core", "SQL Server", "Identity", "LINQ / AJAX"],
    highlights: [
      "Catalogue paginé, filtrage multicritères conservé en pagination et cross-selling LINQ",
      "Authentification & profils sécurisés via ASP.NET Core Identity (UserManager/SignInManager)",
      "Panier par taille, checkout transactionnel, wishlist AJAX et système d'avis notés"
    ]
  },
  {
    id: "coworking-jee",
    badge: "Java EE",
    featured: false,
    year: "2025",
    dateLabel: "Déc 2025",
    stack: "Java EE",
    competences: ["Backend & API REST", "Bases de données"],
    title: "Coworking Space Reservation",
    subtitle: "Application Web JEE de Réservation",
    description:
      "Plateforme web Java EE (MVC : Servlets, JSP, DAO) de réservation de salles de coworking. Côté métier : catalogue des salles, calendrier des disponibilités, réservation et annulation avec notifications email, ainsi qu'un back-office admin (KPIs, CRUD salles avec upload d'images, gestion des rôles et statistiques d'occupation/revenus). Côté technique : sessions HTTP, JavaMail SMTP asynchrone (Thread séparé), Chart.js et FullCalendar.",
    category: "fullstack",
    categoryLabel: "Fullstack & Backend",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80",
    accentColor: "#f97316",
    liveUrl: null,
    videoUrl: "/demos/coworkingSpace.MP4",
    pdfUrl: "/reports/Documentation%20technique_CoworkingSpace.pdf",
    githubUrl: "https://github.com/AyaBouzommita/coworking-space-reservation",
    tags: ["Java EE (JEE)", "Servlets / JSP", "DAO", "JavaMail SMTP", "Chart.js", "FullCalendar"],
    highlights: [
      "Réservation temps réel avec calendrier des disponibilités et prévention des conflits",
      "Envoi asynchrone d'emails transactionnels (confirmation/annulation) via JavaMail SMTP",
      "Dashboard admin complet : KPIs, CRUD salles (upload photo), gestion utilisateurs et stats Chart.js"
    ]
  },
  {
    id: "pfe-manager",
    badge: "DevOps & IA · FIGL3",
    featured: true,
    year: "2026",
    dateLabel: "Nov 2026",
    stack: "React / Flask / DevOps",
    competences: [
      "DevOps / CI-CD",
      "Conteneurisation & IaC",
      "NLP & LLM",
      "Backend & API REST",
      "Frontend React",
      "Bases de données",
      "Tests & Qualité",
      "Déploiement Cloud",
      "Gestion de Projet"
    ],
    title: "PFE Manager",
    subtitle: "Plateforme PFE, Jury IA (Gemini) & Chaîne DevOps CI/CD",
    description:
      "Projet DevOps en équipe de 3 (avec Meriem Jribi et Hajer Beji) : conception et déploiement de PFE Manager, plateforme web intelligente centralisant la gestion des étudiants, projets PFE et professeurs, automatisant la planification des soutenances (détection des conflits et indisponibilités) et proposant une composition automatique des jurys via un assistant IA (Gemini). Architecture 4 services (React/Vite + Nginx, Flask/gunicorn, service IA Python, PostgreSQL 16) conteneurisée sous Docker Compose, infrastructure as code Terraform + Vagrant + VirtualBox (VM Ubuntu 24.04), tests pytest et pipeline CI/CD Jenkins multibranch avec déploiement automatisé par SSH/SCP (79 commits, 35 PR sur 31 branches).",
    category: "devops",
    categoryLabel: "DevOps & IA",
    categories: ["devops", "ai", "fullstack"],
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80",
    accentColor: "#10b981",
    liveUrl: null,
    presentationUrl: "/reports/pfe-manager.pdf",
    githubUrl: "https://github.com/Meriemjrbb/pfe-manager",
    tags: ["React / Vite", "Flask / Python", "PostgreSQL 16", "Gemini IA", "Docker Compose", "Terraform / Vagrant", "Jenkins CI/CD", "Nginx"],
    highlights: [
      "Chaîne DevOps complète : tests pytest, build Docker, validation Terraform, pipeline Jenkins multibranch (SUCCESS) et déploiement SSH/SCP",
      "Architecture à 4 services conteneurisés orchestrés par Docker Compose (React/Nginx, Flask, Service IA Gemini, PostgreSQL 16)",
      "Infrastructure reproductible avec Terraform, Vagrant & VirtualBox (VM Ubuntu 24.04)",
      "Collaboration GitHub Flow : 31 branches, 35 PR fusionnées, 79 commits et revue de code"
    ]
  },
  {
    id: "neoledge-stage-2025",
    badge: "Stage NeoLedge 2025",
    featured: false,
    year: "2025",
    dateLabel: "Oct 2025",
    stack: "GED / Enterprise",
    competences: ["Gestion de Projet", "Backend & API REST"],
    categories: ["fullstack", "ai"],
    title: "Stage GED — NeoLedge",
    subtitle: "Gestion Électronique des Documents",
    description:
      "Stage professionnel réalisé au sein de l'entreprise NeoLedge (2025), spécialisée dans la Gestion Électronique des Documents (GED) et la transformation numérique des organisations.",
    category: "fullstack",
    categoryLabel: "Fullstack & Backend",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80",
    accentColor: "#0ea5e9",
    liveUrl: null,
    githubUrl: "https://github.com/AyaBouzommita/Neoledge_Stage_2025",
    tags: ["GED", "Transformation Numérique", "Enterprise", "NeoLedge"],
    highlights: [
      "Immersion en entreprise dans le domaine de la GED",
      "Contribution aux solutions de dématérialisation et workflow"
    ]
  },
  {
    id: "tp8-express",
    badge: "Node & Express",
    featured: false,
    year: "2026",
    dateLabel: "Nov 2026",
    stack: "Node.js / Express",
    competences: ["Backend & API REST"],
    title: "TP8 — Express REST API",
    subtitle: "Backend & Architecture Serveur",
    description:
      "Développement d'une API RESTful avec Node.js et Express.js. Mise en place de routes structurées, middlewares, validation et gestion des requêtes HTTP.",
    category: "fullstack",
    categoryLabel: "Fullstack & Backend",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80",
    accentColor: "#14b8a6",
    liveUrl: null,
    githubUrl: "https://github.com/AyaBouzommita/TP8-Express",
    tags: ["Node.js", "Express.js", "REST API", "JavaScript"],
    highlights: [
      "Architecture serveur modulaire avec Express.js",
      "Gestion des endpoints REST et middlewares"
    ]
  },
  {
    id: "tp-manager-php",
    badge: "PHP Web App",
    featured: false,
    year: "2024",
    dateLabel: "Déc 2024",
    stack: "PHP",
    competences: ["Backend & API REST", "Bases de données"],
    title: "TP Manager Project",
    subtitle: "Gestionnaire de Travaux Pratiques",
    description:
      "Application web développée en PHP permettant la gestion, le suivi et l'organisation des travaux pratiques et projets académiques.",
    category: "fullstack",
    categoryLabel: "Fullstack & Backend",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80",
    accentColor: "#6366f1",
    liveUrl: null,
    githubUrl: "https://github.com/AyaBouzommita/tp_manager_project",
    tags: ["PHP", "Web App", "CRUD", "Backend"],
    highlights: [
      "Gestion complète des TPs et suivi de progression",
      "Backend PHP structuré et interface claire"
    ]
  },
  {
    id: "tp-manager",
    badge: "Gestion Académique",
    featured: false,
    year: "2024",
    dateLabel: "Déc 2024",
    stack: "Gestion Académique",
    competences: ["Gestion de Projet"],
    title: "TpManager",
    subtitle: "Outil de Suivi & Organisation",
    description:
      "Système de gestion et de centralisation des travaux pratiques et rendus étudiants.",
    category: "fullstack",
    categoryLabel: "Fullstack & Backend",
    image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&w=800&q=80",
    accentColor: "#64748b",
    liveUrl: null,
    githubUrl: "https://github.com/AyaBouzommita/TpManager",
    tags: ["Gestion", "Organisation", "GitHub"],
    highlights: [
      "Centralisation et suivi structuré des travaux pratiques"
    ]
  },

  // === MOBILE FLUTTER ===
  {
    id: "gestion-oleiculture",
    badge: "PFA · IA & Mobile",
    featured: true,
    year: "2026",
    dateLabel: "Mars 2026",
    stack: "Flutter / IA",
    competences: ["OCR & Computer Vision", "NLP & LLM", "RAG & Recherche d'Info", "Machine Learning", "Mobile Flutter", "Backend & API REST", "Bases de données", "Docker & CI/CD"],
    categories: ["mobile", "ai"],
    title: "Oliveya — Gestion Oléicole IA",
    subtitle: "Application Mobile RAG, LLM & Vision (PFA)",
    description:
      "Plateforme mobile intelligente de gestion oléicole adaptée au contexte tunisien (PFA). Côté métier : diagnostic des maladies foliaires par image (avec fallback par symptômes) et score de santé dynamique, estimation stratégique (rendement kg/Weba, vente olives vs huile, calcul de la Zakat), planning saisonnier et suivi financier/analytique. Côté technique : Flutter/Dart, backend FastAPI (Python), PostgreSQL, Docker Compose, Edge AI (EfficientNetB0 TFLite, 95,6 % accuracy) et RAG hybride (FAISS + BM25, LangChain, Gemini 1.5 Flash & Ollama Phi-3).",
    category: "mobile",
    categoryLabel: "Mobile Flutter",
    image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=800&q=80",
    accentColor: "#22c55e",
    liveUrl: null,
    videoUrl: "/demos/Oliveya.mp4",
    pdfUrl: "/reports/Rapport_PFA_Aya_Bouzommita.pdf",
    presentationUrl: "/reports/pfa-oliveya.pdf",
    githubUrl: "https://github.com/AyaBouzommita/gestion_oleiculture_app",
    tags: ["Flutter / Dart", "FastAPI", "RAG (FAISS + BM25)", "Gemini / Ollama", "EfficientNetB0 TFLite", "PostgreSQL / Docker"],
    highlights: [
      "Vision Edge AI (EfficientNetB0 → TFLite, 95,6 % accuracy) pour le diagnostic des maladies foliaires",
      "Moteur RAG hybride (FAISS + BM25, Recall@5 92 %, Precision@1 72 %) couplé à Gemini 1.5 Flash & Ollama",
      "Architecture conteneurisée (FastAPI + PostgreSQL sous Docker Compose) et suivi analytique (fl_chart)"
    ]
  },

  // === REACT & FRONTEND ===
  {
    id: "contact-book",
    badge: "React CRUD",
    featured: false,
    year: "2026",
    dateLabel: "Nov 2026",
    stack: "React",
    competences: ["Frontend React", "Déploiement Cloud"],
    title: "ContactBook",
    subtitle: "Gestionnaire de Contacts Moderne",
    description:
      "Application React complète de gestion de carnet d'adresses avec ajout, édition, suppression, recherche instantanée et persistance des contacts.",
    category: "frontend",
    categoryLabel: "React & Frontend",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
    accentColor: "#38bdf8",
    liveUrl: "https://contact-book-aya-135c.vercel.app",
    githubUrl: "https://github.com/AyaBouzommita/-ContactBook",
    tags: ["React", "CRUD", "Search", "Vercel"],
    highlights: [
      "Opérations CRUD complètes et recherche en temps réel",
      "Interface épurée et responsive déployée sur Vercel"
    ]
  },
  {
    id: "game-library-app",
    badge: "React App",
    featured: false,
    year: "2026",
    dateLabel: "Nov 2026",
    stack: "React",
    competences: ["Frontend React", "Déploiement Cloud"],
    title: "Game Library App",
    subtitle: "Catalogue Interactif de Jeux Vidéo",
    description:
      "Application React permettant d'explorer une bibliothèque de jeux vidéo, consulter les fiches détaillées, filtrer par genre et gérer ses favoris.",
    category: "frontend",
    categoryLabel: "React & Frontend",
    image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=800&q=80",
    accentColor: "#ec4899",
    liveUrl: "https://game-library-app-henna.vercel.app",
    githubUrl: "https://github.com/AyaBouzommita/Game-Library-App",
    tags: ["React", "Gaming", "UI/UX", "Vercel"],
    highlights: [
      "Catalogue interactif avec filtrage dynamique",
      "Cartes de jeux modernes et responsive"
    ]
  },
  {
    id: "agence-voyage",
    badge: "React Portal",
    featured: false,
    year: "2026",
    dateLabel: "Nov 2026",
    stack: "React",
    competences: ["Frontend React", "Déploiement Cloud"],
    title: "Agence de Voyage React",
    subtitle: "Plateforme Touristique Multi-Pages",
    description:
      "Portail complet d'agence de voyage conçu avec React. Permet d'explorer des destinations, consulter des séjours organisés, comparer les tarifs et réserver des formules.",
    category: "frontend",
    categoryLabel: "React & Frontend",
    image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=800&q=80",
    accentColor: "#0284c7",
    liveUrl: "https://agence-de-voyage-react.vercel.app/",
    githubUrl: "https://github.com/AyaBouzommita/agence-de-voyage-react",
    tags: ["React", "Travel Portal", "Forms", "Vercel"],
    highlights: [
      "Exploration de destinations et séjours organisés",
      "Formulaires de réservation interactifs"
    ]
  },
  {
    id: "food-app",
    badge: "React E-Commerce",
    featured: false,
    year: "2026",
    dateLabel: "Oct 2026",
    stack: "React",
    competences: ["Frontend React", "Déploiement Cloud"],
    title: "Food Delivery App",
    subtitle: "Application Gourmande de Commande",
    description:
      "Application de commande et découverte de recettes culinaires. Menus interactifs, fiches plats, ajout au panier express et sélection personnalisée.",
    category: "frontend",
    categoryLabel: "React & Frontend",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80",
    accentColor: "#10b981",
    liveUrl: "https://food-app-six-silk.vercel.app",
    githubUrl: "https://github.com/AyaBouzommita/FoodApp",
    tags: ["React", "Food Delivery", "Cart State", "Vercel"],
    highlights: [
      "Exploration de plats par catégories culinaires",
      "Ajout rapide au panier et gestion des quantités"
    ]
  },
  {
    id: "fifa-app",
    badge: "React Props",
    featured: false,
    year: "2026",
    dateLabel: "Oct 2026",
    stack: "React",
    competences: ["Frontend React", "Déploiement Cloud"],
    title: "FIFA Cards Showcase",
    subtitle: "Cartes Joueurs & Statistiques FUT",
    description:
      "Application interactive inspirée de FIFA Ultimate Team affichant des cartes de joueurs avec leurs statistiques détaillées et système de filtrage.",
    category: "frontend",
    categoryLabel: "React & Frontend",
    image: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=800&q=80",
    accentColor: "#f59e0b",
    liveUrl: "https://fifa-app-gold.vercel.app/",
    githubUrl: "https://github.com/AyaBouzommita/Fifa-App",
    tags: ["React", "FUT Cards", "Props & State", "Vercel"],
    highlights: [
      "Design de cartes FIFA avec notes globales et statistiques",
      "Rendu dynamique basé sur les props React"
    ]
  },
  {
    id: "messenger-clone",
    badge: "React UI",
    featured: false,
    year: "2026",
    dateLabel: "Oct 2026",
    stack: "React",
    competences: ["Frontend React", "Déploiement Cloud"],
    title: "Messenger Mobile Clone",
    subtitle: "Interface de Messagerie Instantanée",
    description:
      "Reproduction fidèle de l'expérience mobile Facebook Messenger avec gestion des conversations, bulles de messages stylisées et statuts en ligne.",
    category: "frontend",
    categoryLabel: "React & Frontend",
    image: "https://images.unsplash.com/photo-1611746872915-64382b5c76da?auto=format&fit=crop&w=800&q=80",
    accentColor: "#a855f7",
    liveUrl: "https://messenger-mobile-clone.vercel.app",
    githubUrl: "https://github.com/AyaBouzommita/messenger-mobile-clone",
    tags: ["React", "Mobile First", "Chat UI", "Vercel"],
    highlights: [
      "Interface épurée fidèle aux standards Messenger",
      "Envoi et affichage de messages instantanés"
    ]
  },
  {
    id: "react-mini-store",
    badge: "React State",
    featured: false,
    year: "2026",
    dateLabel: "Sept 2026",
    stack: "React",
    competences: ["Frontend React", "Déploiement Cloud"],
    title: "React Mini Store",
    subtitle: "E-Commerce & Gestion de Panier",
    description:
      "Boutique en ligne moderne développée avec React : ajout, modification et suppression de produits du panier avec calcul dynamique du total.",
    category: "frontend",
    categoryLabel: "React & Frontend",
    image: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=800&q=80",
    accentColor: "#38bdf8",
    liveUrl: "https://p1-react-mini-store.vercel.app/",
    githubUrl: "https://github.com/AyaBouzommita/p1-react-mini-store",
    tags: ["React", "E-Commerce", "State Management", "Vercel"],
    highlights: [
      "Panier interactif avec calcul automatique du sous-total",
      "Design adaptatif mobile, tablette et desktop"
    ]
  },
  {
    id: "web-dynamique-cpi2",
    badge: "Web Dynamique",
    featured: false,
    year: "2024",
    dateLabel: "Mai 2024",
    stack: "Web (HTML/CSS)",
    competences: ["Frontend React"],
    title: "Web Dynamique CPI2",
    subtitle: "Examen Pratique Développement Web",
    description:
      "Projet d'examen de développement web dynamique réalisé en cycle préparatoire intégré (CPI2), mettant en œuvre HTML, CSS et interactivité.",
    category: "frontend",
    categoryLabel: "React & Frontend",
    image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=800&q=80",
    accentColor: "#64748b",
    liveUrl: null,
    githubUrl: "https://github.com/AyaBouzommita/ExTpWebDynamicCpi2AyaBouzommita",
    tags: ["HTML", "CSS", "Web Dynamique"],
    highlights: [
      "Intégration web structurée et dynamique"
    ]
  }
];

const matchesCategory = (project, categoryId) =>
  project.category === categoryId ||
  (Array.isArray(project.categories) && project.categories.includes(categoryId));

export const categories = [
  { id: "all", label: "Tous les projets", count: projects.length },
  { id: "ai", label: "AI Engineering, Multi-Agents & Vision", count: projects.filter(p => matchesCategory(p, "ai")).length },
  { id: "devops", label: "DevOps", count: projects.filter(p => matchesCategory(p, "devops")).length },
  { id: "fullstack", label: "Fullstack & Backend", count: projects.filter(p => matchesCategory(p, "fullstack")).length },
  { id: "mobile", label: "Mobile Flutter", count: projects.filter(p => matchesCategory(p, "mobile")).length },
  { id: "frontend", label: "React & Frontend", count: projects.filter(p => matchesCategory(p, "frontend")).length }
];

export const skills = [
  {
    category: "AI Engineering, Multi-Agents & Vision",
    items: ["Python", "YOLOv11s / Florence-2 (LoRA)", "PaddleOCR / EasyOCR / Tesseract", "AraBERT / MARBERT / RoBERTa", "RAG (FAISS + BM25)", "LLM (Gemini / Ollama)", "LangGraph / LangChain (Multi-Agents)", "CNN / TFLite (EfficientNet)"]
  },
  {
    category: "Fullstack & Backend",
    items: ["Django REST Framework", "FastAPI", "PostgreSQL", "Node.js / Express", "MongoDB (Atlas)", "ASP.NET Core MVC (EF Core)", "SQL Server", "Java EE (Servlets / JSP)"]
  },
  {
    category: "Frontend & Mobile",
    items: ["React.js", "Flutter & Dart", "Tailwind CSS", "JavaScript (ES6+)", "HTML5 & CSS3", "Responsive UI"]
  },
  {
    category: "Outils & Déploiement",
    items: ["Render", "Vercel & Vite", "Docker & Compose", "Git & GitHub Actions (CI)", "Azure DevOps (Agile)", "Figma", "GED (NeoLedge)", "Postman"]
  }
];

export const demos = [
  {
    id: "demo-docuscan",
    title: "DocuScanIA",
    category: "Mobile Flutter & IA (OCR + LLM)",
    description: "Démonstration de l'application mobile Flutter/Dart : scan caméra/PDF, OCR, correction, résumé paramétrable et traduction via Ollama 3 (.NET & Node.js).",
    videoUrl: "/demos/DocUScanIA.mp4",
    poster: null
  },
  {
    id: "demo-oliveya",
    title: "Oliveya — Gestion Oléicole IA",
    category: "Mobile Flutter · RAG & Vision",
    description: "Démonstration d'Oliveya (PFA) : diagnostic foliaire par EfficientNetB0/TFLite, expertise agronomique RAG (FAISS+BM25) + Gemini/Ollama, calcul Zakat et analytics.",
    videoUrl: "/demos/Oliveya.mp4",
    poster: null
  },
  {
    id: "demo-coworking",
    title: "Coworking Space Reservation",
    category: "Fullstack Java EE (JEE)",
    description: "Démonstration de la plateforme JEE de réservation de salles : catalogue, calendrier des disponibilités, emails SMTP asynchrones et dashboard admin (KPIs & Chart.js).",
    videoUrl: "/demos/coworkingSpace.MP4",
    poster: null
  },
  {
    id: "demo-dotnet",
    title: "E-Commerce ASP.NET Core",
    category: "Fullstack .NET 6 MVC",
    description: "Démonstration de la boutique ASP.NET Core MVC 6.0 (EF Core, SQL Server, Identity) : filtrage multicritères, cross-selling, panier par taille, checkout et wishlist AJAX.",
    videoUrl: "/demos/DotNet.mp4",
    poster: null
  }
];

export const reports = [
  {
    id: "report-neoledge-2026",
    title: "Rapport de Stage — Arabic Multimodal OCR",
    context: "NeoLedge (Zarzis) · Stage d'été (9 sem.)",
    year: "2026",
    description: "Pipeline OCR multimodal (AR/FR/EN → Markdown) via API Django REST : détection YOLOv11s, EasyOCR/PaddleOCR, correction AraBERT/RoBERTa, évaluateur CER/WER (45 tests), baseline 4 824 docs (CER 92,69 % → 43,64 %), LoRA Florence-2 & prototype MARBERT.",
    pdfUrl: "/reports/rapport_stage_neoledge%202026.pdf"
  },
  {
    id: "report-pfa",
    title: "Rapport PFA — Oliveya (RAG, LLM & Vision)",
    context: "Ingénierie GL & SI · ISIMG",
    year: "2026",
    description: "Application mobile oléicole (Flutter, FastAPI, PostgreSQL, Docker) intégrant EfficientNetB0/TFLite (95,6 % acc.) et un moteur RAG hybride FAISS+BM25 avec Gemini 1.5 Flash & Ollama.",
    pdfUrl: "/reports/Rapport_PFA_Aya_Bouzommita.pdf"
  },
  {
    id: "report-docuscan",
    title: "Rapport Technique — DocuScanIA",
    context: "Mobile Flutter & IA (OCR / Ollama 3)",
    year: "2025",
    description: "Conception UML, architecture Flutter/Dart + backend .NET/C# (JWT, Tesseract) & Node.js/Ollama 3 : numérisation, correction, résumé et traduction de documents.",
    pdfUrl: "/reports/rapport%20DocUScanIA.pdf"
  },
  {
    id: "report-dotnet",
    title: "Rapport de Projet — E-Commerce ASP.NET Core",
    context: "Fullstack .NET 6 MVC & EF Core",
    year: "2025",
    description: "Architecture MVC, schéma SQL Server (Identity, Panier, Commandes, Wishlist, Feedbacks), requêtes LINQ dynamiques et logique transactionnelle sous ASP.NET Core 6.0.",
    pdfUrl: "/reports/Rapport%20Projet_DotNet.pdf"
  },
  {
    id: "report-coworking",
    title: "Documentation Technique — CoworkingSpace",
    context: "Fullstack Java EE (JEE)",
    year: "2025",
    description: "Architecture MVC (Servlets, JSP, DAO), service email JavaMail SMTP asynchrone, vue calendrier et tableau de bord analytique (KPIs, Chart.js) de l'application CoworkingSpace.",
    pdfUrl: "/reports/Documentation%20technique_CoworkingSpace.pdf"
  }
];

export const presentations = [
  {
    id: "pres-neoledge-2026",
    title: "Présentation Stage 2026 — Arabic Multimodal OCR",
    context: "NeoLedge (Zarzis) · Stage d'été 2026",
    year: "2026",
    projectTitle: "Arabic Multimodal OCR",
    description:
      "Support de présentation de soutenance du stage chez NeoLedge : pipeline OCR multimodal (AR/FR/EN → Markdown), détection YOLOv11s, PaddleOCR/EasyOCR, correction AraBERT/RoBERTa, évaluateur CER/WER et fine-tuning LoRA Florence-2.",
    pdfUrl: "/reports/stage2026.pdf"
  },
  {
    id: "pres-pfa-oliveya",
    title: "Présentation PFA — Oliveya (Gestion Oléicole IA)",
    context: "Projet de Fin d'Année · Ingénierie GL & SI",
    year: "2026",
    projectTitle: "Oliveya — Gestion Oléicole IA",
    description:
      "Support de présentation de soutenance PFA : application mobile Flutter, diagnostic foliaire Edge AI (EfficientNetB0 TFLite, 95,6 %), moteur RAG hybride (FAISS + BM25) avec Gemini 1.5 Flash & Ollama, backend FastAPI & PostgreSQL.",
    pdfUrl: "/reports/pfa-oliveya.pdf"
  },
  {
    id: "pres-pfe-manager",
    title: "Présentation Projet DevOps — PFE Manager",
    context: "FIGL3 · DevOps, IA (Gemini) & Fullstack",
    year: "2026",
    projectTitle: "PFE Manager",
    description:
      "Support de présentation du projet DevOps PFE Manager : architecture 4 services (React/Vite + Nginx, Flask, Service IA Gemini, PostgreSQL 16), Docker Compose, Terraform/Vagrant/VirtualBox (Ubuntu 24.04) et pipeline CI/CD Jenkins multibranch.",
    pdfUrl: "/reports/pfe-manager.pdf"
  }
];
