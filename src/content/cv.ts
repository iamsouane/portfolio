/**
 * Contenu du CV en ligne, repris du CV de l'utilisateur (le CV fait foi).
 * Règles : pas de téléphone, pas de classement, UADB = Université Alioune Diop de Bambey.
 */
type L = { fr: string; en: string };
type Link = { label: string; href: string };

export const cv = {
  title: {
    fr: "Développeur full-stack junior, orientation Data Engineering",
    en: "Junior full-stack developer, Data Engineering focus",
  } as L,
  location: { fr: "Dakar, Sénégal", en: "Dakar, Senegal" } as L,
  profile: {
    fr: "Étudiant en Master 2 Systèmes d'Information, développeur full-stack junior avec trois expériences en React, Laravel et Supabase, dont l'interface de la librairie en ligne begglire.com. Je m'oriente vers le Data Engineering, avec des bases en SQL, Python (pandas, scikit-learn), bases de données réparties et deux pipelines de machine learning publiés sur GitHub. Je recherche un stage ou un premier emploi en Data Engineering, en développement full-stack ou backend.",
    en: "Master's student in Information Systems (M2) and junior full-stack developer with three hands-on experiences in React, Laravel and Supabase, including the interface of the online bookstore begglire.com. Moving toward Data Engineering, with foundations in SQL, Python (pandas, scikit-learn), distributed databases and two machine learning pipelines published on GitHub. I am looking for an internship or a first job in Data Engineering, full-stack or backend development.",
  } as L,
  skills: [
    {
      label: { fr: "En stage", en: "Used in internships" },
      items: "React, JavaScript, TypeScript, Three.js, Laravel (Filament), PHP, Supabase, Vercel, Netlify, Git, GitHub",
    },
    {
      label: { fr: "Data (en orientation)", en: "Data (focus)" },
      items: {
        fr: "SQL (MySQL, PostgreSQL), Python (pandas, NumPy, scikit-learn), pipelines de machine learning, bases de données réparties",
        en: "SQL (MySQL, PostgreSQL), Python (pandas, NumPy, scikit-learn), machine learning pipelines, distributed databases",
      },
    },
    {
      label: { fr: "Projets et études", en: "Projects and coursework" },
      items: "NestJS, Drizzle ORM, Zod, Vitest, Java, Spring Boot, Next.js, Docker, Kubernetes",
    },
    {
      label: { fr: "Projets Data et systèmes répartis", en: "Data and distributed systems projects" },
      items: "Kafka, Spark Structured Streaming, PySpark, Amazon S3, Amazon EMR, MongoDB, Hadoop, ELK, Prometheus, Grafana, k6",
    },
    {
      label: { fr: "Notions", en: "Working knowledge" },
      items: "C, Flutter, React Native, Jenkins, Ansible, Odoo",
    },
  ] as { label: L; items: string | L }[],
  experience: [
    {
      role: { fr: "Développeur Full-Stack (stage)", en: "Full-Stack Developer (internship)" },
      org: "Bëgg Lire",
      dates: { fr: "Janvier – Mars 2026", en: "January – March 2026" },
      context: {
        fr: "Startup, librairie en ligne et communauté littéraire, Sénégal · React",
        en: "Startup, online bookstore and reading community, Senegal · React",
      },
      link: { label: "begglire.com", href: "https://begglire.com" },
      points: {
        fr: [
          "Développement de l'interface React de la plateforme de vente de livres et fournitures : parcours de vente, affichage et édition des articles et des chroniques.",
          "Coordination de l'intégration avec le développeur backend de l'équipe.",
        ],
        en: [
          "Built the React interface of the platform selling books and school supplies: purchase flow, display and editing of articles and chronicles.",
          "Coordinated integration work with the team's backend developer.",
        ],
      },
    },
    {
      role: { fr: "Développeur Full-Stack (stage)", en: "Full-Stack Developer (internship)" },
      org: "Bakeli",
      dates: { fr: "Juin – Septembre 2025", en: "June – September 2025" },
      context: {
        fr: "Plateforme de gestion de rendez-vous · React, Laravel Filament, Vercel, Netlify",
        en: "Appointment management platform · React, Laravel Filament, Vercel, Netlify",
      },
      points: {
        fr: [
          "Développement du tableau de bord administrateur en React : gestion des créneaux, des utilisateurs et des notifications.",
          "Mise en place du back-office avec Laravel Filament : gestion des données (CRUD) et validation des rendez-vous.",
          "Déploiement du frontend sur Vercel et du backend sur Netlify.",
        ],
        en: [
          "Built the React admin dashboard: management of time slots, users and notifications.",
          "Set up the Laravel Filament back office: data management (CRUD) and appointment validation.",
          "Deployed the frontend on Vercel and the backend on Netlify.",
        ],
      },
    },
    {
      role: { fr: "Projet de fin de cycle de Licence", en: "Bachelor's final project" },
      org: { fr: "Laboratoire virtuel de SVT", en: "Virtual life-sciences lab (SVT)" },
      dates: { fr: "Avril – Juillet 2025", en: "April – July 2025" },
      context: {
        fr: "Université Alioune Diop de Bambey · en binôme avec Hadia Rougui SOW · React, TypeScript, Three.js, Supabase",
        en: "Université Alioune Diop de Bambey · built as a pair with Hadia Rougui SOW · React, TypeScript, Three.js, Supabase",
      },
      points: {
        fr: [
          "Conception d'une application interactive pour les classes de Seconde, avec des simulations 3D de travaux pratiques de SVT en Three.js.",
          "Gestion des comptes enseignants et élèves, des classes, des notes, des quiz et des résultats avec Supabase.",
        ],
        en: [
          "Designed an interactive application for 10th-grade classes with 3D simulations of life-sciences practicals built with Three.js.",
          "Handled teacher and student accounts, classes, grades, quizzes and results with Supabase.",
        ],
      },
    },
  ] as {
    role: L;
    org: string | L;
    dates: L;
    context: L;
    link?: Link;
    points: { fr: string[]; en: string[] };
  }[],
  projects: [
    {
      name: "Linea Concept",
      slug: "linea-concept",
      text: {
        fr: "projet client, refonte du logo et charte graphique, site vitrine administrable depuis un téléphone (Astro, Sanity, Cloudflare Pages).",
        en: "client project, logo redesign and brand guidelines, showcase site managed from a phone (Astro, Sanity, Cloudflare Pages).",
      },
      link: { label: "lineaconcept221.com", href: "https://lineaconcept221.com" },
    },
    {
      name: "Olist streaming",
      slug: "olist-streaming",
      text: {
        fr: "chaîne de données complète sur les commandes Olist, en binôme avec Moussa NIANG : 197 664 événements publiés dans Kafka, traités par Spark Structured Streaming et écrits en Parquet, puis modèle de retard de livraison réentraîné sur Amazon EMR (Python, Kafka, Spark, Docker, S3, EMR).",
        en: "end-to-end data pipeline on Olist orders, built as a pair with Moussa NIANG: 197,664 events published to Kafka, processed by Spark Structured Streaming and written as Parquet, then a late-delivery model retrained on Amazon EMR (Python, Kafka, Spark, Docker, S3, EMR).",
      },
      link: {
        label: "github.com/iamsouane/olist-streaming",
        href: "https://github.com/iamsouane/olist-streaming",
      },
    },
    {
      name: { fr: "Covoiturage JOJ Dakar 2026", en: "JOJ Dakar 2026 carpooling" },
      text: {
        fr: "application web de covoiturage vers les sites des Jeux (Dakar, Diamniadio, Saly) : départs, réservation et retrait par code. Réalisée en spec-driven development et TDD sur le monorepo du bootcamp (NestJS, React, Zod, Drizzle, PostgreSQL).",
        en: "carpooling web application to the Games venues (Dakar, Diamniadio, Saly): departures, booking and retrieval by code. Built with spec-driven development and TDD on the bootcamp monorepo (NestJS, React, Zod, Drizzle, PostgreSQL).",
      },
      link: { label: "github.com/iamsouane/formation-joj", href: "https://github.com/iamsouane/formation-joj" },
    },
    {
      name: { fr: "Détection de fraude bancaire", en: "Credit card fraud detection" },
      text: {
        fr: "pipeline de machine learning sur des transactions par carte (0,17 % de fraudes), Random Forest à classes pondérées ; rappel de 81,6 % et F1 de 86,9 % (Python, scikit-learn).",
        en: "machine learning pipeline on card transactions (0.17% fraud), class-weighted Random Forest; 81.6% recall and 86.9% F1 (Python, scikit-learn).",
      },
      link: { label: "github.com/iamsouane/fraud_detection", href: "https://github.com/iamsouane/fraud_detection" },
    },
    {
      name: { fr: "Prédiction de survie au Titanic", en: "Titanic survival prediction" },
      text: {
        fr: "pipeline de machine learning sans fuite de données, trois modèles comparés en validation croisée ; environ 82 % d'exactitude (Python, scikit-learn).",
        en: "machine learning pipeline without data leakage, three models compared with cross-validation; about 82% accuracy (Python, scikit-learn).",
      },
      link: {
        label: "github.com/iamsouane/titanic-survival-prediction",
        href: "https://github.com/iamsouane/titanic-survival-prediction",
      },
    },
  ] as { name: string | L; slug?: string; text: L; link?: Link }[],
  education: [
    {
      degree: { fr: "Master 2 Systèmes d'Information", en: "Master's (M2) in Information Systems" },
      school: "Université Alioune Diop de Bambey (UADB)",
      dates: { fr: "2026 – 2027 (en cours)", en: "2026 – 2027 (ongoing)" },
      note: {
        fr: "Master 1 validé en 2025-2026, moyenne 15,26/20 : systèmes répartis, applications d'entreprise, bases de données réparties, traitement et analyse de données, cloud.",
        en: "Master 1 completed in 2025-2026, average 15.26/20: distributed systems, enterprise applications, distributed databases, data processing and analysis, cloud.",
      },
    },
    {
      degree: {
        fr: "Licence en Développement et Administration d'Applications",
        en: "Bachelor's in Application Development and Administration",
      },
      school: "Université Alioune Diop de Bambey (UADB)",
      dates: { fr: "2021 – 2024", en: "2021 – 2024" },
      note: {
        fr: "Mention Assez Bien · diplôme délivré en juillet 2025 (calendrier universitaire décalé).",
        en: "With honours (Assez Bien) · degree awarded July 2025 (delayed academic calendar).",
      },
    },
    {
      degree: { fr: "Baccalauréat scientifique (série S2)", en: "Scientific Baccalaureate (S2 track)" },
      school: { fr: "Sénégal", en: "Senegal" },
      dates: { fr: "2021", en: "2021" },
    },
  ] as { degree: L; school: string | L; dates: L; note?: L }[],
  certifications: {
    fr: [
      "Bootcamp AI Programming (Claude Code), Dakar, 7 novembre 2026 : 39 retenus sur 700 candidatures ; attestation de participation (Ministère des Télécommunications et du Numérique, Artefact, Anthropic).",
      "Oracle Academy, « Artificial Intelligence with Machine Learning in Java » : Award of Completion, 14 octobre 2026.",
      "Certificats FORCE-N (Mastercard Foundation) : Développement Front-end (janvier 2024) ; Intelligence artificielle (mars 2024).",
    ],
    en: [
      "AI Programming Bootcamp (Claude Code), Dakar, 7 November 2026: 39 participants selected from 700 applications; certificate of participation (Ministry of Telecommunications and Digital Affairs, Artefact, Senegal AI Scaling Hub, Anthropic).",
      "Oracle Academy, “Artificial Intelligence with Machine Learning in Java”: Award of Completion, 14 October 2026.",
      "FORCE-N certificates (Mastercard Foundation): Front-end Development (January 2024); Artificial Intelligence (March 2024).",
    ],
  },
  languages: {
    fr: "Français courant ; anglais intermédiaire avancé (non certifié).",
    en: "French (fluent); English (upper intermediate, not certified).",
  } as L,
  community: {
    fr: "Formation de secouriste de la Croix-Rouge sénégalaise (2024).",
    en: "First-aid training with the Senegalese Red Cross (2024).",
  } as L,
  pdf: {
    fr: "/cv/CV_Serigne_Ismaila_SOUANE_FR.pdf",
    en: "/cv/CV_Serigne_Ismaila_SOUANE_EN.pdf",
  } as L,
};
