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
        textSpan.textContent = isOpened ? 'FERMER' : 'MENU';
      }
    });

    // Close mobile nav drawer when clicking outside
    document.addEventListener('click', (e) => {
      if (!mobileNavDrawer.contains(e.target) && e.target !== mobileMenuToggle) {
        mobileNavDrawer.classList.remove('open');
        const textSpan = mobileMenuToggle.querySelector('span');
        if (textSpan) {
          textSpan.textContent = 'MENU';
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
          textSpan.textContent = 'MENU';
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

  if (missionsGrid) {
    // 1. Render all cards dynamically
    renderMissionCards();
    
    // 2. Select first mission (GEODIS) by default on Desktop
    selectMission('geodis');

    // 3. Handle card click events (distinguishing Desktop / Mobile actions)
    const cards = missionsGrid.querySelectorAll('.missions__card');
    cards.forEach(card => {
      card.addEventListener('click', (e) => {
        e.preventDefault();
        const id = card.getAttribute('data-id');
        if (window.innerWidth > 900) {
          selectMission(id);
          // Smooth scroll slightly to target panel if needed, but not intrusive
        } else {
          openMobileOverlay(id);
        }
      });
    });
  }

  function renderMissionCards() {
    missionsGrid.innerHTML = missionsData.map(m => `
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
    const mission = missionsData.find(m => m.id === missionId);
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
        <span class="missions__detail-badge">${mission.badge} Détail mission</span>
        <h3 class="missions__detail-title">${mission.title}</h3>
        <p class="missions__detail-desc">${mission.desc}</p>
        <a href="#case-study-${mission.id}" class="btn-case-study brutalist-border brutalist-shadow btn-hover-effect">
          &gt; Voir le cas
        </a>
      </div>
      <div class="missions__detail-pipeline">
        <h4 class="pipeline-title">Vue du pipeline</h4>
        <div class="pipeline-flow">
          ${stepsHtml.join('')}
        </div>
      </div>
    `;
  }

  function openMobileOverlay(missionId) {
    const mission = missionsData.find(m => m.id === missionId);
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
        <button class="mobile-dialog__close-x" id="mobile-dialog-close-x" aria-label="Fermer la fiche">X</button>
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
          FERMER LA FICHE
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
