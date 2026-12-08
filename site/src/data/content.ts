// Tout le contenu du portfolio, en un seul endroit.
// Source de vérité : le CV officiel (public/cv-idy-cissokho.pdf). Projets phares complétés par les README des dépôts.

export const profile = {
  name: 'Idy Cissokho',
  firstName: 'Idy',
  lastName: 'Cissokho',
  title: 'Ingénieur Logiciel | Backend',
  tagline:
    'Je conçois des backends fiables et sécurisés, et des plateformes cartographiques utiles sur le terrain, de l’API jusqu’à la donnée géolocalisée.',
  // Profil du CV
  about:
    'Ingénieur logiciel orienté backend, actuellement à la DRS-SFD (Ministère des Finances), où je développe des outils numériques de supervision de la microfinance. En Master 2 Génie Logiciel, j’ai une expérience en Spring Boot, en API REST, en temps réel et en données géospatiales.',
  location: 'Dakar, Médina',
  coords: '14.69° N · 17.44° O',
  email: 'idycissokh554@gmail.com',
  phone: '+221 78 330 88 11',
  phoneHref: 'tel:+221783308811',
  linkedin: 'https://www.linkedin.com/in/idy-cissokho-117aaa2a9/',
  github: 'https://github.com/idycissokho',
  gitlab: 'https://gitlab.com/idycissokh554',
  cv: '/cv-idy-cissokho.pdf',
};

export const featured = [
  {
    id: 'yoonu-wer',
    kicker: 'Hackathon des 20 ans de l’ANSD · Dakar, nov. 2026',
    title: 'Yoonu Wër',
    subtitle: '« Le chemin de la santé » en wolof',
    award: { label: '3ᵉ place', detail: 'sur plus de 300 projets soumis' },
    summary:
      'Atlas national d’accès aux soins vitaux au Sénégal. Le projet croise le recensement RGPH-5 (2023) et l’enquête ECPSS (2019) de l’ANSD avec les temps de trajet sur le réseau routier réel.',
    result: {
      figure: '15 905 – 72 425',
      text: 'femmes ayant accouché ces cinq dernières années vivent à plus de 2 h d’une structure capable de pratiquer une césarienne. En hivernage, elles sont entre 55 495 et 125 583.',
    },
    points: [
      'Temps d’accès réel : calcul, pour chaque localité du Sénégal, du temps d’accès aux structures de santé via le réseau routier',
      'Moteur d’optimisation : aide à la décision, par ex. où implanter une nouvelle structure pour couvrir le plus de population',
      'Indicateur composite d’accessibilité sanitaire : distance, temps de trajet et offre de soins pour classer les localités',
    ],
    stack: ['Python', 'OSRM', 'OpenStreetMap', 'PostGIS', 'FastAPI', 'React', 'Docker'],
    team: 'Équipe : Idy Cissokho, El Hadji Mamadou Sarr, Ndeye Bineta Mbaye',
    links: [{ label: 'Code source', href: 'https://gitlab.com/idycissokh554/yoonu-wer', kind: 'gitlab' }],
    // Régions mises en avant sur la carte du projet (zones les plus éloignées des soins)
    hotspots: ['Tambacounda', 'Bakel', 'Matam', 'Kédougou', 'Kolda', 'Sédhiou', 'Kaffrine'],
  },
  {
    id: 'imf',
    kicker: 'Ingénieur Logiciel · DRS-SFD, Ministère des Finances et du Budget',
    title: 'Géolocalisation des IMF',
    subtitle: 'Une carte des SFD du Sénégal, en appui à leur supervision',
    award: null,
    summary:
      'Conception et développement d’une carte des Systèmes Financiers Décentralisés (SFD) du Sénégal pour la Direction de la Réglementation et de la Supervision des SFD : référentiel des institutions de microfinance et de leurs points de service, en appui à leur supervision.',
    result: {
      figure: '14 régions',
      text: 'cartographiées au niveau macro et micro, avec import direct de la liste officielle des IMF (Excel), trois niveaux d’accès et journal d’audit de chaque action.',
    },
    points: [
      'Backend & données géospatiales : API REST, référentiel des institutions et de leurs points de service',
      'Cartographie & aide à la décision : visualisation interactive par région ou département, filtres par type d’institution',
      'Import de la liste officielle des IMF (Excel), trois niveaux d’accès et journal d’audit',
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

// Du plus récent au plus ancien, comme dans le CV
export const experiences = [
  {
    role: 'Ingénieur Logiciel',
    company: 'DRS-SFD, Ministère des Finances et du Budget',
    location: 'Dakar',
    period: 'Oct. 2026 – Aujourd’hui',
    badge: 'En poste',
    project: 'Plateforme de géolocalisation des IMF',
    desc: 'Direction de la Réglementation et de la Supervision des SFD : conception et développement d’une carte des SFD du Sénégal, en appui à leur supervision.',
    missions: [
      'Plateforme de géolocalisation des IMF : conception et développement d’une carte des SFD du Sénégal, en appui à leur supervision',
      'Backend & données géospatiales : API REST, référentiel des institutions et de leurs points de service',
      'Cartographie & aide à la décision : visualisation interactive par région ou département, filtres par type d’institution',
    ],
    techs: ['API REST', 'Django', 'PostgreSQL / PostGIS', 'React', 'Docker'],
  },
  {
    role: 'Yoonu Wër — Hackathon des 20 ans de l’ANSD',
    company: 'ANSD',
    location: 'Dakar',
    period: 'Nov. 2026',
    badge: '🏆 3ᵉ place',
    project: 'Atlas national d’accès aux soins vitaux au Sénégal',
    desc: 'Calcul, pour chaque localité du Sénégal, du temps d’accès aux structures de santé via le réseau routier, avec un moteur d’optimisation pour décider où implanter une nouvelle structure.',
    missions: [
      'Temps d’accès réel : calcul, pour chaque localité du Sénégal, du temps d’accès aux structures de santé via le réseau routier',
      'Moteur d’optimisation : aide à la décision, par ex. où implanter une nouvelle structure pour couvrir le plus de population',
      'Indicateur composite d’accessibilité sanitaire : distance, temps de trajet et offre de soins pour classer les localités',
    ],
    techs: ['Python', 'OSRM', 'OpenStreetMap', 'PostGIS', 'FastAPI', 'React', 'Docker'],
  },
  {
    role: 'Développeur Backend Spring Boot',
    company: 'BOKK DEM, startup basée à Rufisque',
    location: 'Rufisque',
    period: '2025 – Avr. 2026',
    badge: null,
    project: 'Livraison en temps réel, paiement et portefeuille virtuel',
    desc: 'Architecture N-Tiers et API REST, suivi GPS en direct, encaissement via Wave et Orange Money, sécurité et performance.',
    missions: [
      'Architecture N-Tiers & API REST : Spring Boot (MVC), Spring Data JPA / Hibernate, Swagger',
      'Temps réel & géolocalisation : suivi GPS en direct (WebSockets/STOMP), PostgreSQL, Google Maps API',
      'Paiement & push : encaissement et portefeuille virtuel (Wallet) via les API Wave et Orange Money',
      'Sécurité & performance : Spring Security et JWT, cache et sessions Redis, conteneurisation Docker',
    ],
    techs: ['Spring Boot', 'Spring Data JPA', 'Hibernate', 'WebSockets / STOMP', 'PostgreSQL', 'Redis', 'Spring Security', 'JWT', 'Docker'],
  },
  {
    role: 'SunuSanté — Hackathon AMREF / Docsen',
    company: 'AMREF / Docsen, à l’UCAD',
    location: 'Dakar',
    period: '2024 – 2025',
    badge: 'Hackathon',
    project: 'Vaccination communautaire et suivi prénatal (CPN)',
    desc: 'Backend Spring Boot de gestion des campagnes de vaccination communautaire et du suivi prénatal.',
    missions: [
      'Backend Spring Boot (hackathon à l’UCAD) de gestion des campagnes de vaccination communautaire et du suivi prénatal (CPN)',
      'Rappels automatisés (Spring Scheduler, Firebase Cloud Messaging), API REST sécurisée (Spring Security, JWT), gestion des rôles',
    ],
    techs: ['Spring Boot', 'Spring Scheduler', 'Firebase Cloud Messaging', 'Spring Security', 'JWT'],
  },
];

export const education = [
  { period: '2025 – 2027', degree: 'Master Génie Logiciel', school: 'Institut Supérieur d’Informatique' },
  { period: '2022 – 2025', degree: 'Licence Génie Logiciel', school: 'Institut Supérieur d’Informatique' },
  { period: '2021 – 2022', degree: 'Baccalauréat', school: 'Lycée Cheikh Hamidou Kane de Mbao' },
];

// Présentées comme des couches géologiques : le backend est le socle (compétences du CV).
export const skills = [
  { layer: 'Backend', code: 'S1', techs: ['Java SE', 'Spring Boot', 'Jakarta EE', 'Python', 'FastAPI', 'PHP & Laravel'], note: 'Le socle' },
  { layer: 'API & temps réel', code: 'S2', techs: ['API REST', 'WebSockets', 'JWT'], note: 'Les échanges' },
  { layer: 'Bases de données', code: 'S3', techs: ['PostgreSQL', 'PostGIS', 'Redis'], note: 'Les données' },
  { layer: 'SIG & Géospatial', code: 'S4', techs: ['OSRM', 'OpenStreetMap', 'MapLibre'], note: 'Le terrain' },
  { layer: 'Données & qualité', code: 'S5', techs: ['ETL', 'Tests automatisés (pytest)'], note: 'La fiabilité' },
  { layer: 'DevOps & Cloud', code: 'S6', techs: ['Docker', 'CI/CD', 'Cloud AWS'], note: 'L’infrastructure' },
  { layer: 'Interfaces', code: 'S7', techs: ['Angular', 'React JS', 'Flutter'], note: 'En surface' },
];

export const languages = [{ name: 'Français' }, { name: 'Anglais' }, { name: 'Wolof' }, { name: 'Pulaar' }];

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
