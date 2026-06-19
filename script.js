/**
 * Boris.ai Lab - interactions du portfolio
 * Boris Koulevo Portfolio
 */

// ==========================================================================
// CENTRALIZED INLINE SVG ICONS
// ==========================================================================
const SVGIcons = {
  truck: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="miter"><rect x="1" y="3" width="15" height="13" rx="2"/><polygon points="16 8 20 8 23 11 23 16 16 16"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>`,
  house: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="miter"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
  globe: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
  robot: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="miter"><rect x="3" y="11" width="18" height="10" rx="2"/><circle cx="8" cy="16" r="1.5"/><circle cx="16" cy="16" r="1.5"/><path d="M9 7l3 3 3-3M12 10v1"/></svg>`,
  
  // Pipeline-specific Icons
  excel: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="miter"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="16" y2="17"/></svg>`,
  code: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="miter"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
  agent: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="miter"><rect x="4" y="6" width="16" height="12" rx="2"/><circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/><line x1="12" y1="2" x2="12" y2="6"/><circle cx="12" cy="2" r="1"/></svg>`,
  xml: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="miter"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><path d="M8 15h2M8 18h5"/></svg>`,
  chart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="miter"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>`,
  chat: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="miter"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
  filter: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>`,
  tag: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="miter"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><circle cx="7" cy="7" r="1"/></svg>`,
  shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="miter"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
  dataset: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/><path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3"/></svg>`,
  face: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"/></svg>`,
  lightbulb: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A7 7 0 0 0 5 8c0 1.3.5 2.6 1.5 3.5.7.8 1.3 1.5 1.5 2.5h7z"/><line x1="9" y1="18" x2="15" y2="18"/></svg>`,
  heart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="miter"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,
  chip: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="miter"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 15h3M1 9h3M1 15h3"/></svg>`,
  experiment: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="miter"><path d="M10 2v7.31L3.75 19.38A2 2 0 0 0 5.46 22h13.08a2 2 0 0 0 1.71-2.62L14 9.31V2z"/><line x1="8.5" y1="2" x2="15.5" y2="2"/></svg>`
};

// ==========================================================================
// CENTRALIZED MISSIONS DATA
// ==========================================================================
const missionsData = [
  {
    id: 'geodis',
    badge: '[01]',
    tag: 'LIVRÉ',
    tagClass: 'tag--deployed',
    title: 'GEODIS',
    summary: 'Conversion automatique de grilles tarifaires Excel en XML métier.',
    metric: 'Orchestration multi-agent · LLM · XML · extraction structurée',
    desc: 'Pipeline multi-agent conçu pour comprendre des fichiers Excel hétérogènes de tarifs transport, extraire les bonnes informations et générer un XML exploitable par les outils métier.',
    icon: 'truck',
    accentClass: 'missions__card--yellow',
    pipeline: [
      { label: 'Fichiers Excel', desc: 'Lecture des grilles tarifaires.', icon: 'excel' },
      { label: 'Analyse métier', desc: 'Repérage des zones utiles.', icon: 'code' },
      { label: 'Agents IA', desc: 'Extraction et mapping contrôlés.', icon: 'agent' },
      { label: 'XML structuré', desc: 'Format prêt pour intégration.', icon: 'xml' },
      { label: 'Contrôle qualité', desc: 'Comparaison avec les attendus.', icon: 'chart' }
    ]
  },
  {
    id: 'lmh',
    badge: '[02]',
    tag: 'LIVRÉ',
    tagClass: 'tag--deployed',
    title: 'Lyon Métropole Habitat',
    summary: 'Classification automatique des demandes de locataires.',
    metric: 'NLP · classification · RGPD',
    desc: 'Système NLP de classification automatique des demandes de locataires pour qualifier les requêtes entrantes et les distribuer vers les bonnes divisions opérationnelles, tout en préservant l\'anonymisation RGPD.',
    icon: 'house',
    accentClass: 'missions__card--coral',
    pipeline: [
      { label: 'Demande locataire', desc: 'Message initial ou e-mail.', icon: 'chat' },
      { label: 'Anonymisation', desc: 'Nettoyage compatible RGPD.', icon: 'filter' },
      { label: 'Classification NLP', desc: 'Prédiction de la catégorie.', icon: 'robot' },
      { label: 'Routage métier', desc: 'Orientation vers le bon service.', icon: 'tag' },
      { label: 'Suivi modèle', desc: 'Contrôle des performances.', icon: 'shield' }
    ]
  },
  {
    id: 'princeton',
    badge: '[03]',
    tag: 'R&D',
    tagClass: 'tag--benchmark',
    title: 'DataFab / Princeton',
    summary: 'Analyse de discours climato-sceptiques sur Reddit.',
    metric: 'NLP · stance detection · détection d\'émotion',
    desc: 'Travail d\'analyse NLP sur un corpus massif de publications Reddit liées au climat pour détecter les positions exprimées, les émotions et les signaux de discours récurrents.',
    icon: 'globe',
    accentClass: 'missions__card--cyan',
    pipeline: [
      { label: 'Corpus Reddit', desc: 'Collecte des publications.', icon: 'dataset' },
      { label: 'Nettoyage NLP', desc: 'Filtrage et préparation.', icon: 'filter' },
      { label: 'Analyse texte', desc: 'Extraction de signaux.', icon: 'code' },
      { label: 'Stance / émotions', desc: 'Positionnement et tonalité.', icon: 'face' },
      { label: 'Restitution', desc: 'Synthèse des enseignements.', icon: 'lightbulb' }
    ]
  },
  {
    id: 'alteca',
    badge: '[04]',
    tag: 'R&D',
    tagClass: 'tag--rd',
    title: 'Alteca R&D',
    summary: 'Modèles conversationnels pour réponses empathiques.',
    metric: 'Mistral · fine-tuning · CVAE',
    desc: 'Recherche et développement sur des modèles génératifs empathiques à base de fine-tuning du modèle Mistral 7B et de structures d\'auto-encodeurs variationnels conditionnels (CVAE) appliquées à la conversation.',
    icon: 'robot',
    accentClass: 'missions__card--yellow',
    pipeline: [
      { label: 'Corpus dialogue', desc: 'Base de conversations.', icon: 'chat' },
      { label: 'Marqueurs empathie', desc: 'Repérage émotionnel.', icon: 'heart' },
      { label: 'Fine-tuning Mistral', desc: 'Adaptation supervisée.', icon: 'chip' },
      { label: 'Expériences CVAE', desc: 'Diversité des réponses.', icon: 'experiment' },
      { label: 'Assistant IA', desc: 'Réponses plus empathiques.', icon: 'agent' }
    ]
  }
];

const missionCopyEn = {
  geodis: {
    tag: 'DELIVERED',
    summary: 'Automatic conversion of Excel transport rate sheets into business-ready XML.',
    metric: 'Multi-agent orchestration · LLM · XML · structured extraction',
    desc: 'A multi-agent pipeline built to understand heterogeneous Excel transport pricing files, extract the right information and generate XML that can be used by business systems.',
    pipeline: [
      { label: 'Excel files', desc: 'Reading transport rate sheets.' },
      { label: 'Business analysis', desc: 'Detecting useful zones.' },
      { label: 'AI agents', desc: 'Controlled extraction and mapping.' },
      { label: 'Structured XML', desc: 'Ready for integration.' },
      { label: 'Quality checks', desc: 'Comparison with expected outputs.' }
    ]
  },
  lmh: {
    tag: 'DELIVERED',
    title: 'Lyon Métropole Habitat',
    summary: 'Automatic classification of tenant requests.',
    metric: 'NLP · classification · GDPR',
    desc: 'An NLP classification system for tenant requests, designed to qualify incoming messages and route them to the right operational teams while preserving GDPR-compliant anonymisation.',
    pipeline: [
      { label: 'Tenant request', desc: 'Initial message or email.' },
      { label: 'Anonymisation', desc: 'GDPR-compliant cleaning.' },
      { label: 'NLP classification', desc: 'Category prediction.' },
      { label: 'Business routing', desc: 'Sent to the right team.' },
      { label: 'Model monitoring', desc: 'Performance checks.' }
    ]
  },
  princeton: {
    tag: 'R&D',
    title: 'DataFab / Princeton',
    summary: 'Analysis of climate-sceptic discourse on Reddit.',
    metric: 'NLP · stance detection · emotion detection',
    desc: 'NLP work on a large Reddit climate corpus to detect expressed positions, emotions and recurring discourse patterns.',
    pipeline: [
      { label: 'Reddit corpus', desc: 'Collecting posts.' },
      { label: 'NLP cleaning', desc: 'Filtering and preparation.' },
      { label: 'Text analysis', desc: 'Signal extraction.' },
      { label: 'Stance / emotions', desc: 'Position and tone.' },
      { label: 'Insights', desc: 'Synthesis of findings.' }
    ]
  },
  alteca: {
    tag: 'R&D',
    title: 'Alteca R&D',
    summary: 'Conversational models for empathetic responses.',
    metric: 'Mistral · fine-tuning · CVAE',
    desc: 'Research and development on empathetic generative models using Mistral 7B fine-tuning and conditional variational auto-encoders applied to dialogue.',
    pipeline: [
      { label: 'Dialogue corpus', desc: 'Conversation dataset.' },
      { label: 'Empathy markers', desc: 'Emotion signals.' },
      { label: 'Mistral fine-tuning', desc: 'Supervised adaptation.' },
      { label: 'CVAE experiments', desc: 'Response diversity.' },
      { label: 'AI assistant', desc: 'More empathetic answers.' }
    ]
  }
};

const uiLabels = {
  fr: {
    menu: 'MENU',
    close: 'FERMER',
    contact: '> CONTACT',
    cvPath: 'assets/cv-boris-koulevo-fr.pdf',
    cvFile: 'cv-boris-koulevo-fr.pdf',
    pageTitle: 'Boris Koulevo | Ingénieur IA & concepteur agentique',
    pageDescription: 'Portfolio de Boris Koulevo, ingénieur IA et concepteur agentique. Explorez ses missions IA, ses systèmes agentiques et ses produits comme Pass ATS.',
    missionDetail: 'Détail mission',
    pipelineView: 'Vue du pipeline',
    viewCase: '> Voir le cas',
    closeFile: 'FERMER LA FICHE'
  },
  en: {
    menu: 'MENU',
    close: 'CLOSE',
    contact: '> CONTACT',
    cvPath: 'assets/cv-boris-koulevo-en.pdf',
    cvFile: 'cv-boris-koulevo-en.pdf',
    pageTitle: 'Boris Koulevo | AI Engineer & Agentic Systems Builder',
    pageDescription: 'Portfolio of Boris Koulevo, AI engineer and agentic systems builder. Explore AI missions, agent ecosystems and products like Pass ATS.',
    missionDetail: 'Mission detail',
    pipelineView: 'Pipeline view',
    viewCase: '> View case',
    closeFile: 'CLOSE FILE'
  }
};

const textTranslations = {
  'IA utile · agents · produits': 'Useful AI · agents · products',
  '[04] COMMUNAUTÉ': '[04] COMMUNITY',
  '[05] CONTACT': '[05] CONTACT',
  'Ingénieur IA / concepteur agentique': 'AI Engineer / Agentic Systems Builder',
  'Je construis des systèmes IA utiles : agents, produits, pipelines et outils qui passent du prototype à l\'usage réel.': 'I build useful AI systems: agents, products, pipelines and tools that move from prototype to real-world use.',
  'Explorer le Lab': 'Explore the Lab',
  'Voir les projets': 'View projects',
  'Télécharger le CV': 'Download CV',
  'Contact & communauté': 'Contact & community',
  'Terrain signals': 'Field signals',
  'clients, veille, contenu': 'clients, research, content',
  'Ingénierie IA': 'AI engineering',
  'LLM, Python, données': 'LLMs, Python, data',
  'Boucle pédagogique': 'Learning loop',
  'contenus, communauté': 'content, community',
  'Systèmes clients': 'Client systems',
  'Agents personnels': 'Personal agents',
  'Nao, hub, mode mission': 'Nao, hub, mission mode',
  'Produits & contenus': 'Products & content',
  'Pass ATS, Parlons IA': 'Pass ATS, Parlons IA',
  'Construire. Connecter. Déléguer.': 'Build. Connect. Delegate.',
  'Mon écosystème personnel d\'agents IA. La conversation comme interface. Un agent central qui relie mémoire, outils, MCP et mini-apps pour agir dans mon quotidien.': 'My personal AI agent ecosystem. Conversation as the interface. A central agent connects memory, tools, MCP and mini-apps to act in my daily workflows.',
  'ÉCOSYSTEME': 'ECOSYSTEM',
  'Messages & commandes': 'Messages & commands',
  'Note vocale': 'Voice note',
  'Parler pour déléguer': 'Speak to delegate',
  'Fichiers': 'Files',
  'Documents, notes, données': 'Documents, notes, data',
  'Mémoire persistante': 'Persistent memory',
  'Contexte, préférences, historique': 'Context, preferences, history',
  'Outils / Connecteurs': 'Tools / Connectors',
  'API, services, intégrations': 'APIs, services, integrations',
  'Protocole de contexte pour agents': 'Context protocol for agents',
  'Mode mission': 'Mission mode',
  'Objectifs & exécution auto': 'Goals & autonomous execution',
  'Hub personnel': 'Personal hub',
  'Mini-apps & tableau de bord': 'Mini-apps & dashboard',
  'Sorties': 'Outputs',
  'Actions, digests, code...': 'Actions, digests, code...',
  'Agent personnel': 'Personal agent',
  'Mémoire': 'Memory',
  'Contexte long terme': 'Long-term context',
  'API & intégrations': 'APIs & integrations',
  'Protocole de contexte': 'Context protocol',
  'Objectifs & exéc. auto': 'Goals & auto execution',
  'Entrées': 'Inputs',
  'Telegram, notes vocales, fichiers': 'Telegram, voice notes, files',
  'Outils': 'Tools',
  'Connecteurs & API': 'Connectors & APIs',
  'Protocole agents': 'Agent protocol',
  'Mission': 'Mission',
  'Exéc. auto': 'Auto exec.',
  'Couches agentiques': 'Agentic layers',
  'Inputs': 'Inputs',
  'Messages Telegram, vocal, fichiers et contexte utilisateur.': 'Telegram messages, voice, files and user context.',
  'Comprend le besoin, choisit les outils et orchestre l\'exécution.': 'Understands the need, chooses tools and orchestrates execution.',
  'Mémoire + MCP': 'Memory + MCP',
  'Relie mémoire persistante, données et connecteurs externes.': 'Connects persistent memory, data and external connectors.',
  'Produit des actions concrètes : digests, code, rappels, documents.': 'Produces concrete actions: digests, code, reminders, documents.',
  'Timeline verticale': 'Vertical timeline',
  'TELEGRAM | VOCAL | FICHIERS': 'TELEGRAM | VOICE | FILES',
  'Canaux de commande et d\'entrée de données.': 'Command and data input channels.',
  'AGENT PERSONNEL': 'PERSONAL AGENT',
  'Comprend le contexte, prend les décisions et planifie l\'exécution.': 'Understands context, makes decisions and plans execution.',
  'MÉMOIRE': 'MEMORY',
  'Préférences, historique et contexte utilisateur long terme.': 'Preferences, history and long-term user context.',
  'OUTILS / CONNECTEURS': 'TOOLS / CONNECTORS',
  'Appels d\'APIs tierces, intégration de services, et actions concrètes.': 'Third-party API calls, service integrations and concrete actions.',
  'Model Context Protocol pour connecter dynamiquement les sources de données.': 'Model Context Protocol to dynamically connect data sources.',
  'MODE MISSION': 'MISSION MODE',
  'Planification autonome et résolution asynchrone d\'objectifs complexes.': 'Autonomous planning and asynchronous resolution of complex goals.',
  'PERSONAL HUB': 'PERSONAL HUB',
  'Interface de contrôle pour les mini-applications (Budget, Planner, Notes).': 'Control interface for mini-apps: budget, planner, notes.',
  'MISSIONS IA': 'AI MISSIONS',
  'Des systèmes IA appliqués à des problèmes métier concrets.': 'AI systems applied to concrete business problems.',
  'Plateforme IA de recherche d\'emploi & CV': 'AI job search & resume platform',
  'Plateforme IA complète pour la recherche d\'offres d\'emploi, l\'analyse de profil candidat et la génération automatique de CV optimisé et adapté aux critères ATS.': 'A complete AI platform for job search, candidate profile analysis and automatic generation of optimized resumes tailored to ATS criteria.',
  'Produit déployé →': 'Live product →',
  'Flux produit': 'Product flow',
  'Profil candidat': 'Candidate profile',
  'Offre d\'emploi / API': 'Job offer / API',
  '[03] MOTEUR IA': '[03] AI ENGINE',
  'Agent de matching IA': 'AI matching agent',
  'Adaptation du CV': 'Resume adaptation',
  'Export Word / PDF': 'Word / PDF export',
  'Plateforme IA pour adapter son CV à une offre.': 'AI platform to adapt a resume to a job offer.',
  'Parcours': 'Flow',
  '1. CV / profil': '1. Resume / profile',
  '2. Offre d\'emploi': '2. Job offer',
  '3. Agent de matching IA': '3. AI matching agent',
  '4. Adaptation du CV': '4. Resume adaptation',
  '5. CV Word / PDF': '5. Word / PDF resume',
  'LA COMMUNAUTÉ': 'THE COMMUNITY',
  'EN MOUVEMENT': 'IN MOTION',
  'Une communauté active autour de l\'IA utile, du build et du partage.': 'An active community around useful AI, building and knowledge sharing.',
  'ABONNÉS': 'FOLLOWERS',
  'CHAÎNE': 'CHANNEL',
  'MEMBRES': 'MEMBERS',
  'COMMUNAUTÉ': 'COMMUNITY',
  'WEBINAIRES': 'WEBINARS',
  '& FORMATIONS IA': '& AI TRAINING',
  'RESTONS': 'LET\'S',
  'EN CONTACT': 'CONNECT',
  'Vous cherchez quelqu\'un capable de comprendre le métier, construire le système IA et l\'expliquer aux équipes ?': 'Looking for someone who can understand the business, build the AI system and explain it to teams?',
  'VOIR PROJETS →': 'VIEW PROJECTS →',
  'TÉLÉCHARGER CV →': 'DOWNLOAD CV →',
  '© 2026 Boris Koulevo • Tous droits réservés.': '© 2026 Boris Koulevo • All rights reserved.',
  'FAIT AVEC INTENTION': 'MADE WITH INTENTION',
  'ET CODE': 'AND CODE',
  'PARLONS': 'LET\'S TALK',
  'Une communauté en mouvement.': 'A community in motion.',
  'Vulgarisation IA, retours d\'expérience, ressources pratiques, webinaires et échanges autour des usages concrets de l\'IA.': 'AI education, field notes, practical resources, webinars and discussions around concrete AI use cases.',
  'ABONNÉS TIKTOK': 'TIKTOK FOLLOWERS',
  'CHAÎNE WHATSAPP': 'WHATSAPP CHANNEL',
  'COMMUNAUTÉ WHATSAPP': 'WHATSAPP COMMUNITY',
  'WEBINAIRES & FORMATIONS': 'WEBINARS & TRAINING',
  'Restons en contact.': 'Let\'s connect.',
  'Je peux cadrer le besoin, concevoir l\'architecture, construire le produit et l\'expliquer aux équipes.': 'I can frame the need, design the architecture, build the product and explain it to teams.',
  'VOIR PROJETS': 'VIEW PROJECTS',
  'TÉLÉCHARGER CV': 'DOWNLOAD CV',
  'MERCI D\'AVOIR PARCOURU LE LAB': 'THANKS FOR EXPLORING THE LAB',
  'A BIENTOT !': 'SEE YOU SOON!'
};

let currentLang = localStorage.getItem('portfolio-lang') || 'fr';
let activeMissionsData = getLocalizedMissions(currentLang);

function getLocalizedMissions(lang) {
  if (lang !== 'en') return missionsData;

  return missionsData.map((mission) => {
    const copy = missionCopyEn[mission.id];
    if (!copy) return mission;

    return {
      ...mission,
      ...copy,
      pipeline: mission.pipeline.map((step, index) => ({
        ...step,
        ...(copy.pipeline[index] || {})
      }))
    };
  });
}

// ==========================================================================
// CORE APPLICATION INITS
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
  
  // Custom console branding log
  console.log(
    `%c[SYSTEM]%c Boris.ai Lab initialisé.\n%c● STATUT:%c EN LIGNE\n%c● HUB AGENTIQUE:%c ACTIF`,
    'color: #E86F56; font-weight: bold; font-family: monospace;',
    'color: #121212; font-family: monospace;',
    'color: #39C05E; font-weight: bold; font-family: monospace;',
    'color: #121212; font-family: monospace;',
    'color: #FAD77A; font-weight: bold; font-family: monospace;',
    'color: #121212; font-family: monospace;'
  );

  // Mobile navigation drawer toggle
  const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
  const mobileNavDrawer = document.getElementById('mobile-nav-drawer');

  if (mobileMenuToggle && mobileNavDrawer) {
    mobileMenuToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      mobileNavDrawer.classList.toggle('open');
      
      // Update hamburger icon or text dynamically
      const isOpened = mobileNavDrawer.classList.contains('open');
      const textSpan = mobileMenuToggle.querySelector('span');
      if (textSpan) {
        textSpan.textContent = isOpened ? uiLabels[currentLang].close : uiLabels[currentLang].menu;
      }
    });

    // Close mobile nav drawer when clicking outside
    document.addEventListener('click', (e) => {
      if (!mobileNavDrawer.contains(e.target) && e.target !== mobileMenuToggle) {
        mobileNavDrawer.classList.remove('open');
        const textSpan = mobileMenuToggle.querySelector('span');
        if (textSpan) {
          textSpan.textContent = uiLabels[currentLang].menu;
        }
      }
    });

    // Close mobile nav drawer when clicking on links
    const drawerLinks = mobileNavDrawer.querySelectorAll('a');
    drawerLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileNavDrawer.classList.remove('open');
        const textSpan = mobileMenuToggle.querySelector('span');
        if (textSpan) {
          textSpan.textContent = uiLabels[currentLang].menu;
        }
      });
    });
  }

  // ==========================================================================
  // MODULE 02: AI MISSIONS RENDER & INTERACTIONS
  // ==========================================================================
  const missionsGrid = document.getElementById('missions-grid');
  const missionsDetail = document.getElementById('missions-detail');
  const mobileOverlay = document.getElementById('mobile-mission-overlay');
  const mobileDialog = mobileOverlay ? mobileOverlay.querySelector('.mobile-dialog') : null;

  setupLanguageSwitch();
  applyLanguage(currentLang, { renderMissions: false });

  if (missionsGrid) {
    // 1. Render all cards dynamically
    renderMissionCards();
    
    // 2. Select first mission (GEODIS) by default on Desktop
    selectMission('geodis');

    // 3. Handle card click events (distinguishing Desktop / Mobile actions)
    bindMissionCards();
  }

  function setupLanguageSwitch() {
    const languageButtons = document.querySelectorAll('[data-lang-option]');
    languageButtons.forEach(button => {
      button.addEventListener('click', () => {
        applyLanguage(button.getAttribute('data-lang-option'));
      });
    });
  }

  function applyLanguage(lang, options = { renderMissions: true }) {
    currentLang = lang === 'en' ? 'en' : 'fr';
    localStorage.setItem('portfolio-lang', currentLang);
    activeMissionsData = getLocalizedMissions(currentLang);

    document.documentElement.lang = currentLang;
    document.title = uiLabels[currentLang].pageTitle;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute('content', uiLabels[currentLang].pageDescription);

    document.querySelectorAll('[data-lang-option]').forEach(button => {
      button.classList.toggle('active', button.getAttribute('data-lang-option') === currentLang);
    });

    document.querySelectorAll('[data-cv-link]').forEach(link => {
      link.setAttribute('href', uiLabels[currentLang].cvPath);
      link.setAttribute('download', uiLabels[currentLang].cvFile);
    });

    const menuText = mobileMenuToggle ? mobileMenuToggle.querySelector('span') : null;
    if (menuText) {
      menuText.textContent = mobileNavDrawer && mobileNavDrawer.classList.contains('open')
        ? uiLabels[currentLang].close
        : uiLabels[currentLang].menu;
    }

    translateStaticText(currentLang);

    if (options.renderMissions && missionsGrid) {
      const activeCard = missionsGrid.querySelector('.missions__card.active');
      const activeId = activeCard ? activeCard.getAttribute('data-id') : 'geodis';
      renderMissionCards();
      selectMission(activeId);
      bindMissionCards();
    }
  }

  function translateStaticText(lang) {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        const parent = node.parentElement;
        if (!parent || ['SCRIPT', 'STYLE'].includes(parent.tagName)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });

    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);

    nodes.forEach(node => {
      if (!node.__i18nOriginal) node.__i18nOriginal = node.nodeValue;
      if (lang === 'fr') {
        node.nodeValue = node.__i18nOriginal;
        return;
      }

      const original = node.__i18nOriginal;
      const leading = original.match(/^\s*/)[0];
      const trailing = original.match(/\s*$/)[0];
      const normalized = original.replace(/\s+/g, ' ').trim();
      const translated = textTranslations[normalized];

      if (translated) {
        node.nodeValue = `${leading}${translated}${trailing}`;
      }
    });
  }

  function bindMissionCards() {
    const cards = missionsGrid.querySelectorAll('.missions__card');
    cards.forEach(card => {
      card.addEventListener('click', (e) => {
        e.preventDefault();
        const id = card.getAttribute('data-id');
        if (window.innerWidth > 900) {
          selectMission(id);
        } else {
          openMobileOverlay(id);
        }
      });
    });
  }

  function renderMissionCards() {
    missionsGrid.innerHTML = activeMissionsData.map(m => `
      <button class="missions__card ${m.accentClass}" role="tab" aria-selected="false" aria-controls="missions-detail" data-id="${m.id}">
        <div class="missions__card-header">
          <span class="missions__card-badge">${m.badge}</span>
          <span class="missions__card-tag ${m.tagClass}">${m.tag}</span>
        </div>
        <div class="missions__card-icon">
          ${SVGIcons[m.icon]}
        </div>
        <h3 class="missions__card-title">${m.title}</h3>
        <p class="missions__card-summary">${m.summary}</p>
        <div class="missions__card-metric">${m.metric}</div>
      </button>
    `).join('');
  }

  function selectMission(missionId) {
    const mission = activeMissionsData.find(m => m.id === missionId);
    if (!mission || !missionsDetail) return;

    // Toggle active state on grid cards
    const cards = missionsGrid.querySelectorAll('.missions__card');
    cards.forEach(c => {
      const isActive = c.getAttribute('data-id') === missionId;
      c.classList.toggle('active', isActive);
      c.setAttribute('aria-selected', isActive ? 'true' : 'false');
    });

    // Build horizontal pipeline HTML
    const stepsHtml = [];
    mission.pipeline.forEach((step, idx) => {
      stepsHtml.push(`
        <div class="pipeline-step">
          <div class="pipeline-step__icon-box">
            ${SVGIcons[step.icon]}
          </div>
          <div class="pipeline-step__label">${step.label}</div>
          <div class="pipeline-step__desc">${step.desc}</div>
        </div>
      `);
      if (idx < mission.pipeline.length - 1) {
        stepsHtml.push(`<div class="pipeline-arrow">&rarr;</div>`);
      }
    });

    // Inject content into desktop detail board
    missionsDetail.innerHTML = `
      <div class="missions__detail-meta">
        <span class="missions__detail-badge">${mission.badge} ${uiLabels[currentLang].missionDetail}</span>
        <h3 class="missions__detail-title">${mission.title}</h3>
        <p class="missions__detail-desc">${mission.desc}</p>
        <a href="#case-study-${mission.id}" class="btn-case-study brutalist-border brutalist-shadow btn-hover-effect">
          ${uiLabels[currentLang].viewCase}
        </a>
      </div>
      <div class="missions__detail-pipeline">
        <h4 class="pipeline-title">${uiLabels[currentLang].pipelineView}</h4>
        <div class="pipeline-flow">
          ${stepsHtml.join('')}
        </div>
      </div>
    `;
  }

  function openMobileOverlay(missionId) {
    const mission = activeMissionsData.find(m => m.id === missionId);
    if (!mission || !mobileOverlay || !mobileDialog) return;

    // Build vertical pipeline HTML
    const stepsHtml = [];
    mission.pipeline.forEach((step, idx) => {
      stepsHtml.push(`
        <div class="pipeline-step--vertical">
          <div class="pipeline-step--vertical__icon">
            ${SVGIcons[step.icon]}
          </div>
          <div class="pipeline-step--vertical__text">
            <span class="pipeline-step--vertical__label">${step.label}</span>
            <span class="pipeline-step--vertical__desc">${step.desc}</span>
          </div>
        </div>
      `);
      if (idx < mission.pipeline.length - 1) {
        stepsHtml.push(`<div class="pipeline-arrow--vertical">&darr;</div>`);
      }
    });

    // Inject overlay drawer content
    mobileDialog.innerHTML = `
      <div class="mobile-dialog__header">
        <div class="mobile-dialog__title-block">
          <div class="mobile-dialog__badge-row">
            <span class="mobile-dialog__badge">${mission.badge}</span>
            <span class="missions__card-tag ${mission.tagClass}">${mission.tag}</span>
          </div>
          <h3 class="mobile-dialog__title">${mission.title}</h3>
        </div>
        <button class="mobile-dialog__close-x" id="mobile-dialog-close-x" aria-label="${uiLabels[currentLang].closeFile}">X</button>
      </div>
      <div class="mobile-dialog__body">
        <div class="mobile-dialog__metric-box">
          ${mission.metric}
        </div>
        <p class="mobile-dialog__desc">${mission.desc}</p>
        <div class="pipeline-flow--vertical">
          ${stepsHtml.join('')}
        </div>
        <button class="mobile-dialog__close-btn brutalist-border btn-hover-effect" id="mobile-dialog-close-btn">
          ${uiLabels[currentLang].closeFile}
        </button>
      </div>
    `;

    // Show panel overlay
    mobileOverlay.classList.add('open');
    mobileOverlay.setAttribute('aria-hidden', 'false');

    // Close binding event listeners
    const closeDialog = () => {
      mobileOverlay.classList.remove('open');
      mobileOverlay.setAttribute('aria-hidden', 'true');
    };

    document.getElementById('mobile-dialog-close-x').addEventListener('click', closeDialog);
    document.getElementById('mobile-dialog-close-btn').addEventListener('click', closeDialog);
  }

  // Handle mobile dialog click outside to close
  if (mobileOverlay) {
    mobileOverlay.addEventListener('click', (e) => {
      if (e.target === mobileOverlay) {
        mobileOverlay.classList.remove('open');
        mobileOverlay.setAttribute('aria-hidden', 'true');
      }
    });
  }

  // ==========================================================================
  // MODULE 03: AGENTIC LAB INTERACTION (HIGHLIGHT NODE & LEGEND CORRESPONDENCE)
  // ==========================================================================
  const legendItems = document.querySelectorAll('.agentic-legend__item');
  legendItems.forEach(item => {
    const targetId = item.getAttribute('data-target');
    const targetNode = document.getElementById(targetId);
    
    if (targetNode) {
      // Highlight diagram node when hovering legend item
      item.addEventListener('mouseenter', () => {
        item.classList.add('active');
        targetNode.classList.add('highlighted');
      });
      
      item.addEventListener('mouseleave', () => {
        item.classList.remove('active');
        targetNode.classList.remove('highlighted');
      });
      
      // Highlight legend item when hovering diagram node
      targetNode.addEventListener('mouseenter', () => {
        targetNode.classList.add('highlighted');
        item.classList.add('active');
      });
      
      targetNode.addEventListener('mouseleave', () => {
        targetNode.classList.remove('highlighted');
        item.classList.remove('active');
      });
    }
  });

  // Highlight center Personal Agent node separately
  const agentNode = document.getElementById('node-agent');
  if (agentNode) {
    agentNode.addEventListener('mouseenter', () => {
      agentNode.classList.add('highlighted');
    });
    agentNode.addEventListener('mouseleave', () => {
      agentNode.classList.remove('highlighted');
    });
  }

  // Handle mobile contact scroll redirect
  const contactLinks = document.querySelectorAll('a[href="#contact"]');
  contactLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      if (window.innerWidth <= 768) {
        const target = document.getElementById('contact-mobile');
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });
});
