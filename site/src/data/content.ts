// Tout le contenu du portfolio, en un seul endroit.
// Expériences, formation, compétences et projets : repris tels quels de l'ancienne version.

export const profile = {
  name: 'Idy Cissokho',
  firstName: 'Idy',
  lastName: 'Cissokho',
  title: 'Ingénieur Logiciel | Backend',
  tagline:
    'Je conçois des backends robustes et des plateformes cartographiques qui aident à décider, de l’API jusqu’à la donnée géolocalisée.',
  location: 'Dakar, Sénégal',
  coords: '14.69° N · 17.44° O',
  email: 'idycissokh554@gmail.com',
  phone: '+221 78 330 88 11',
  phoneHref: 'tel:+221783308811',
  linkedin: 'https://www.linkedin.com/in/idy-cissokho',
  github: 'https://github.com/idycissokho',
  gitlab: 'https://gitlab.com/idycissokh554',
  cv: '/cv-idy-cissokho.pdf',
};

export const featured = [
  {
    id: 'yoonu-wer',
    kicker: 'Hackathon des 20 ans de l’ANSD · Dakar, 2026',
    title: 'Yoonu Wër',
    subtitle: '« Le chemin de la santé » en wolof',
    award: { label: '3ᵉ place', detail: 'sur plus de 300 projets soumis' },
    summary:
      'Atlas national du temps d’accès aux soins obstétricaux d’urgence au Sénégal. Le projet croise pour la première fois le recensement RGPH-5 (2023) et l’enquête ECPSS (2019) de l’ANSD avec les temps de trajet sur le réseau routier réel.',
    result: {
      figure: '15 905 – 72 425',
      text: 'femmes ayant accouché ces cinq dernières années vivent à plus de 2 h d’une structure capable de pratiquer une césarienne. En hivernage, elles sont entre 55 495 et 125 583.',
    },
    points: [
      'Temps de trajet calculés sur le réseau routier réel (OSRM), saison sèche et hivernage',
      'Indicateur national, régional et communal, recalculable à chaque campagne',
      'Simulateur : où ouvrir une structure pour couvrir le plus de femmes',
      'API documentée, fiches communales PDF, jeu de données ouvert',
    ],
    stack: ['Python', 'GeoPandas', 'OSRM', 'FastAPI', 'PostgreSQL / PostGIS', 'Redis', 'React', 'MapLibre GL', 'Docker'],
    team: 'Équipe : Idy Cissokho, El Hadji Mamadou Sarr, Ndeye Bineta Mbaye',
    links: [{ label: 'Code source', href: 'https://gitlab.com/idycissokh554/yoonu-wer', kind: 'gitlab' }],
    // Régions mises en avant sur la carte du projet (zones les plus éloignées des soins)
    hotspots: ['Tambacounda', 'Bakel', 'Matam', 'Kédougou', 'Kolda', 'Sédhiou', 'Kaffrine'],
  },
  {
    id: 'imf',
    kicker: 'DRS-SFD · Ministère des Finances et du Budget',
    title: 'Cartographie des IMF',
    subtitle: 'Gouvernance des institutions de microfinance',
    award: null,
    summary:
      'Application web institutionnelle de cartographie et de supervision des Institutions de Microfinance (IMF) et de leurs points de service sur tout le territoire sénégalais, pour la Direction de la Réglementation et de la Supervision des Systèmes Financiers Décentralisés.',
    result: {
      figure: '14 régions',
      text: 'cartographiées au niveau macro et micro, avec import direct de la liste officielle des IMF (Excel), trois niveaux d’accès et journal d’audit de chaque action.',
    },
    points: [
      'Cartes par région et carte détaillée des points de service',
      'Import de la liste officielle en un seul fichier, avec rapport des valeurs incohérentes',
      'Calcul d’itinéraire du superviseur vers une IMF (Valhalla interne)',
      'Assistant de recherche local, sans IA externe ; audit complet des actions',
    ],
    stack: ['Django 5.2', 'Django REST Framework', 'PostgreSQL 16 / PostGIS', 'React 18', 'TypeScript', 'Docker', 'Nginx', 'GitHub Actions'],
    team: null,
    links: [
      {
        label: 'Code source',
        href: 'https://github.com/idycissokho/app_interne_et_cartographie_des_institutions_de_microfinances',
        kind: 'github',
      },
    ],
    hotspots: ['Dakar', 'Thiès', 'Kaolack', 'Diourbel', 'Saint-Louis', 'Ziguinchor', 'Louga', 'Fatick', 'Tambacounda', 'Kolda'],
  },
] as const;

export const otherProjects = [
  {
    group: 'Réalisés et en ligne',
    items: [
      {
        title: 'Association des Anciens Élèves du Lycée de Tivaouane',
        period: '2025 — En ligne',
        desc: 'Site institutionnel premium pour la génération 1993–1997 : espace membre, actualités, événements, galerie et dashboard complet.',
        tags: ['Laravel', 'Tailwind CSS', 'MySQL'],
        links: [
          { label: 'Code', href: 'https://github.com/idycissokho/association_eleve_tivaoune' },
          { label: 'Site', href: 'https://gen9397.com/' },
        ],
      },
      {
        title: 'Cabinet Dentaire de Mbao',
        period: '2024 — En ligne',
        desc: 'Site vitrine pour un cabinet dentaire : présentation des services, système de réservation, FAQ, informations et témoignages patients.',
        tags: ['WordPress'],
        links: [{ label: 'Site', href: 'https://www.dentistembao.com/' }],
      },
    ],
  },
  {
    group: 'Projets académiques',
    items: [
      {
        title: 'M1GL 2026 — Gestion des Mémoires',
        period: '2025 – 2026',
        desc: 'Plateforme de gestion des mémoires de fin d’études : étudiants, encadreurs, filières, mémoires. API REST ASP.NET Core + Frontend Blazor + Interface Admin Razor Pages + Tests E2E.',
        tags: ['ASP.NET Core', 'Blazor', 'PostgreSQL', 'JWT', 'Docker'],
        links: [{ label: 'Code', href: 'https://github.com/idycissokho/M1GL2026C-' }],
      },
      {
        title: 'Application de Signature Électronique',
        period: '2023 – 2024',
        desc: 'Application complète de gestion et de validation de documents électroniques avec gestion des rôles, chaîne de validation et traçabilité des signatures.',
        tags: ['Spring Boot', 'React.js'],
        links: [
          { label: 'Backend', href: 'https://gitlab.com/endtoend3/parapheur_document_backend' },
          { label: 'Frontend', href: 'https://gitlab.com/endtoend3/Parapheur_Document_FrontEnd' },
        ],
      },
      {
        title: 'POC AWS S3 — Infrastructure Automatisée',
        period: '2024 – 2025',
        desc: 'POC d’infrastructure automatisée pour la création et gestion de buckets AWS S3 avec hébergement de sites web statiques. Intégration complète : interface web, backend Flask, Terraform et GitLab CI/CD.',
        tags: ['Flask', 'Terraform', 'AWS S3', 'GitLab CI/CD', 'Python'],
        links: [{ label: 'Code', href: 'https://gitlab.com/idycissokh554/poc-bucket-exam' }],
      },
    ],
  },
];

// Du plus récent au plus ancien, comme dans l'ancienne version
export const experiences = [
  {
    role: 'Développeur Mobile (Stage)',
    company: 'EndToEnd Developer',
    location: 'Dakar, Sénégal',
    period: 'Fév. 2025 – Fév. 2026',
    duration: '1 an',
    badge: null,
    project: 'Application de Recrutement Intelligent',
    desc: 'Développement d’une application mobile de recrutement intelligent permettant la mise en relation entre recruteurs et candidats avec matching automatique.',
    missions: [
      'Développement de l’application mobile avec Flutter',
      'Intégration des algorithmes de matching candidats/offres',
      'Implémentation des APIs REST backend',
      'Gestion des profils recruteurs et candidats',
      'Notifications push et système de messagerie',
    ],
    techs: ['Flutter', 'Dart', 'Laravel', 'MySQL', 'REST API', 'Firebase', 'Git'],
  },
  {
    role: 'Participant Hackathon — SunuSanté',
    company: 'Docsen / AMREF',
    location: 'Dakar, Sénégal',
    period: '2024 – 2025',
    duration: 'Hackathon',
    badge: '🏆 Lauréat',
    project: 'SunuSanté — Plateforme de Santé Communautaire',
    desc: 'Solution numérique d’une plateforme de gestion des campagnes de vaccination et de suivi des femmes enceintes, développée lors du hackathon organisé par Docsen sous AMREF.',
    missions: [
      'Conception et développement de la plateforme SunuSanté',
      'Gestion des campagnes de vaccination communautaires',
      'Suivi médical des femmes enceintes (rendez-vous, alertes)',
      'Interface mobile accessible pour les agents de santé',
    ],
    techs: ['Laravel', 'Flutter', 'MySQL', 'REST API', 'Tailwind CSS'],
  },
  {
    role: 'Développeur Backend Spring Boot',
    company: 'Dakar Dev',
    location: 'Dakar, Sénégal',
    period: '2023 – 2024',
    duration: '1 an',
    badge: null,
    project: 'Application de Signature Électronique',
    desc: 'Développement d’une application complète de gestion et validation de documents électroniques avec gestion des rôles, chaîne de validation et traçabilité des signatures.',
    missions: [
      'Implémentation des micro-services backend avec Spring Boot',
      'Conception de l’architecture de signature et des flux de validation',
      'Implémentation des tests unitaires et d’intégration',
      'Gestion des rôles et sécurité avec JWT',
    ],
    techs: ['Spring Boot', 'Java', 'React.js', 'PostgreSQL', 'JWT', 'Docker', 'Git'],
  },
  {
    role: 'Développeur Full Stack (Stage)',
    company: 'Dem Bok',
    location: 'Dakar, Sénégal',
    period: '2022 – 2023',
    duration: '4 mois',
    badge: 'En ligne',
    project: 'Plateforme de Livraison Moto',
    desc: 'Développement d’une plateforme web/mobile de gestion et suivi des livraisons à moto en temps réel.',
    missions: [
      'Implémentation des interfaces web et mobile',
      'Intégration de la géolocalisation en temps réel',
      'Développement des APIs REST backend',
      'Gestion des livreurs et suivi des commandes',
    ],
    techs: ['Laravel', 'Flutter', 'MySQL', 'REST API', 'Google Maps API', 'Git'],
  },
];

export const education = [
  { period: '2025 – 2027', degree: 'Master 1 (en cours)', school: 'Institut Supérieur Informatique (ISI)' },
  { period: '2022 – 2025', degree: 'Licence', school: 'Institut Supérieur Informatique (ISI)' },
  { period: '2021 – 2022', degree: 'BAC Scientifique', school: 'Lycée Cheikh Hamidou Kane' },
  { period: '2018 – 2019', degree: 'BFEM', school: 'Ama Coumba Seck' },
];

// Présentées comme des couches géologiques : le backend est le socle.
export const skills = [
  { layer: 'Développement Backend', code: 'S1', techs: ['Spring Boot', 'Laravel', 'Node.js', 'Python'], note: 'Le socle' },
  { layer: 'Bases de données', code: 'S2', techs: ['MySQL', 'PostgreSQL', 'Oracle'], note: 'Les données' },
  { layer: 'DevOps & Outils', code: 'S3', techs: ['Git', 'GitLab CI/CD', 'Docker', 'Linux'], note: 'L’infrastructure' },
  { layer: 'Développement Frontend', code: 'S4', techs: ['Angular', 'React.js', 'Vue.js', 'Next.js'], note: 'Les interfaces' },
  { layer: 'Mobile', code: 'S5', techs: ['Flutter', 'React Native'], note: 'Sur le terrain' },
  { layer: 'Autres', code: 'S6', techs: ['WordPress', 'Drupal', 'Microsoft Office'], note: 'En surface' },
];

export const languages = [
  { name: 'Français', level: 'Courant' },
  { name: 'Anglais', level: 'Intermédiaire' },
];

// Galerie : event = légende. Les photos dont l'événement n'est pas certain ne sont pas incluses.
export const gallery = [
  {
    id: 'ansd-podium',
    event: 'Hackathon des 20 ans de l’ANSD — Dakar, 2026',
    alt: 'Les trois membres de l’équipe Yoonu Wër, souriants, posent dans le hall du centre de conférences en tenant chacun un trophée en verre de la 3ᵉ place.',
    span: 'wide',
  },
  {
    id: 'ansd-pitch',
    event: 'Hackathon des 20 ans de l’ANSD — Dakar, 2026',
    alt: 'Sur scène, un membre de l’équipe en polo blanc du concours présente le projet au micro, ses deux coéquipiers derrière lui.',
    span: 'tall',
  },
  {
    id: 'ansd-trophee',
    event: 'Hackathon des 20 ans de l’ANSD — Dakar, 2026',
    alt: 'Gros plan sur le trophée en verre du 3ᵉ prix du concours de hackathon ANSD 2026, tenu à deux mains.',
    span: 'tall',
  },
  {
    id: 'forum-donnees',
    event: 'Forum International sur les Données — Dakar, 2026',
    alt: 'Panel sur la sécurisation des systèmes d’information, la digitalisation, l’interopérabilité et la souveraineté numérique : cinq intervenants assis sur scène et un orateur au pupitre.',
    span: 'wide',
  },
  {
    id: 'docsen-banniere',
    event: 'Hackathon Docsen, 1ʳᵉ édition — SunuSanté',
    alt: 'Un participant en t-shirt bleu SunuSanté se tient devant la grande bannière de la 1ʳᵉ édition du Hackathon Docsen et les logos de ses partenaires.',
    span: 'wide',
  },
  {
    id: 'docsen-pitch',
    event: 'Hackathon Docsen, 1ʳᵉ édition — SunuSanté',
    alt: 'Pitch au micro, en t-shirt bleu SunuSanté, devant les panneaux des partenaires du hackathon.',
    span: 'tall',
  },
  {
    id: 'ansd-salle',
    event: 'Hackathon des 20 ans de l’ANSD — Dakar, 2026',
    alt: 'Dans la salle, des participants en polo blanc du concours échangent penchés au-dessus d’un téléphone en attendant les résultats.',
    span: 'std',
  },
  {
    id: 'ansd-portrait',
    event: 'Hackathon des 20 ans de l’ANSD — Dakar, 2026',
    alt: 'Portrait en pied, bras croisés, en polo blanc aux couleurs des 20 ans de l’ANSD, devant une paroi en bois ornée d’une sculpture en métal.',
    span: 'std',
  },
  {
    id: 'docsen-attestation',
    event: 'Hackathon Docsen, 1ʳᵉ édition — SunuSanté',
    alt: 'Remise de l’attestation au projet SunuSanté : une organisatrice tient le diplôme, entourée de deux membres de l’équipe.',
    span: 'std',
  },
  {
    id: 'docsen-public',
    event: 'Hackathon Docsen, 1ʳᵉ édition — SunuSanté',
    alt: 'Participants attentifs, assis dans le public pendant les présentations des équipes.',
    span: 'std',
  },
];
