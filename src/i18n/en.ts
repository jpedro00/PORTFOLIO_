export const en = {
  meta: {
    skip: 'Skip to content',
    skipIntro: 'Skip intro',
    theme: 'Toggle theme',
    lang: 'Ler em português',
    langShort: 'PT',
    viewCase: 'View case',
    explore: 'Explore',
    back: 'Back to index',
    next: 'Next system',
    icarus: 'TOO CLOSE TO THE SUN.',
    statusActive: 'STATUS // ACTIVE',
    statusIdle: 'STATUS // IDLE — AWAITING INPUT',
  },

  nav: {
    work: 'Work',
    about: 'About',
    contact: 'Contact',
  },

  chapters: {
    hero: 'HERO',
    manifesto: 'MANIFESTO',
    systems: 'SELECTED SYSTEMS',
    provenance: 'PROVENANCE',
    meridian: 'MERIDIAN',
    chronos: 'CHRONOS',
    about: 'ABOUT',
    contact: 'CONTACT',
  },

  hero: {
    eyebrow: 'TECH LEAD & AI ENGINEER',
    intro: 'I conceive and lead products at TironiTech, connecting AI, interfaces and services that run in production.',
    poleEngA: 'FULL STACK',
    poleEngB: 'DEVELOPER',
    poleIntA: 'AI',
    poleIntB: 'ENGINEER',
    microEng: ['SYSTEMS', 'APIS', 'DATABASES', 'PAYMENTS', 'PRODUCTION'],
    microInt: ['AGENTS', 'AUTOMATION', 'LLM INTEGRATION', 'INTERFACES'],
    balance: 'Engineering ↔ Intelligence balance',
    scroll: 'SCROLL',
    cta: 'SELECTED SYSTEMS',
  },

  manifesto: {
    lines: ['I build systems where', 'interfaces, data and', 'intelligence meet —', 'and keep them running', 'in production.'],
  },

  systems: {
    tag: 'SELECTED SYSTEMS',
    intro: 'Four systems, four different problem shapes. Real rules, real users, real production.',
  },

  meridian: {
    tag: 'MERIDIAN',
    intro: 'One developer, two poles. Move the pointer — the field responds.',
    engTitle: 'SYSTEMS',
    intTitle: 'INTELLIGENCE',
    engList: ['React', 'Node.js · Express', 'PostgreSQL', 'REST APIs', 'Payments · PIX', 'Integrations', 'Deploy · Vercel · Render'],
    intList: ['AI agents', 'Automation', 'LLM integration', 'Commerce intelligence', 'Data-driven interfaces', 'Prediction concepts'],
    capTitle: 'CAPABILITIES',
    capabilities: [
      { n: '01', t: 'Frontend engineering', d: 'Interfaces, dashboards and admin systems in React — responsive, multilingual, componentized.' },
      { n: '02', t: 'Backend & APIs', d: 'Node.js and Express services: routes, auth, business rules, external integrations.' },
      { n: '03', t: 'Databases', d: 'PostgreSQL modeling and queries for real applications, on Supabase and Neon.' },
      { n: '04', t: 'Payments & automation', d: 'PIX via Mercado Pago, recurring billing via Vindi, guarded automation flows.' },
      { n: '05', t: 'AI systems', d: 'Agents connected to real commerce data through adapter architectures.' },
      { n: '06', t: 'Integrations', d: 'Tray, Mercos, Google Ads, WhatsApp — systems talking to systems.' },
      { n: '07', t: 'Debugging', d: 'Tracing behavior across UI → API → database → integration, in production.' },
      { n: '08', t: 'Deployment', d: 'Shipping and maintaining applications on Vercel and Render.' },
    ],
  },

  chronos: {
    tag: 'CHRONOS',
    now: 'PRESENT',
    entries: [
      {
        period: 'DEC 2025 —',
        org: 'TironiTech',
        role: 'AI Engineer (ML/DL), Analyst & Tester',
        points: [
          'Development and maintenance of the company’s live applications, frontend to backend.',
          'REST APIs, authentication, PostgreSQL, and integrations with payments and e-commerce platforms.',
          'Bug investigation and fixes in production; deploys on Vercel and Render.',
          'Commercial integrations: WhatsApp conversion tracking wired to Google Ads.',
        ],
      },
      {
        period: '2026 —',
        org: 'TironiTech',
        role: 'Tech Lead & AI Engineer',
        points: ['Technical direction from requirements through release validation.', 'Hands-on implementation of core product features and AI integrations.'],
      },
    ],
    education: {
      org: 'FATEC Ourinhos',
      course: 'Systems Analysis and Development — 3rd semester, 2025–present',
    },
  },

  about: {
    tag: 'ABOUT',
    paragraphs: [
      'João Pedro Ferreira Matos is a full-stack developer at TironiTech and a Systems Analysis and Development student at FATEC. Most of his work happens inside systems that already exist: understanding code he didn’t write, preserving rules that already work, changing only what’s needed — and keeping it all running after deploy.',
      'The projects here cover different problem shapes on purpose: payments and automation, AI over commerce data, Web3 security, multiplayer game logic. The common thread is the full path — interface → API → database → integration → production.',
    ],
    archiveTitle: 'ARCHIVE',
    archive: {
      'tironitech-site': {
        title: 'TironiTech website',
        desc: 'Institutional site in three languages: animated partner sections, cookie policy, and WhatsApp conversion tracking wired to Google Ads.',
      },
      deleteactpro: {
        title: 'DeleteActPro',
        desc: 'Commercial product site focused on communication and acquisition — landing, messaging and conversion.',
      },
      fatecconect: {
        title: 'FatecConect',
        desc: 'Academic community app: institutional auth, roles for students, professors and monitors, chat and feedback.',
      },
      'dna-analyzer': {
        title: 'DNA Analyzer',
        desc: 'Modular sequence analyzer in C — registration, analysis, sorting, file handling and comparison, built with Make.',
      },
      'clube-da-rifa': { title: 'Clube da Rifa', desc: 'A funded original idea: a multi-tenant campaign and community SaaS currently in development.' },
      agrogestor: { title: 'AgroGestor', desc: 'FATEC rural-management project documented through 44 requirements, 30 business rules and UML.' },
    },
  },

  contact: {
    tag: 'CONTACT',
    lines: ['SYSTEMS ARE', 'NEVER', 'FINISHED.'],
    sub: 'The next one starts with a conversation.',
    github: 'GITHUB',
    linkedin: 'LINKEDIN',
  },

  footer: {
    place: 'BRAZIL',
    built: 'BUILT WITH REACT · TYPESCRIPT · GSAP',
  },

  caseLabels: {
    overview: 'Overview',
    problem: 'The problem',
    role: 'My role',
    system: 'Inside the system',
    flow: 'Flow',
    challenge: 'The hard part',
    decisions: 'Decisions',
    results: 'What shipped',
    stack: 'Stack',
  },

  cases: {
    xnamai: {
      tag: 'RAFFLE PLATFORM — PAYMENTS & AUTOMATION',
      title: 'xNaMai Sorteios',
      summary:
        'A full-stack raffle platform: dynamic number grids, timed reservations, PIX payments, recurring customers and post-draw automation.',
      overview:
        'xNaMai — evolved from the legacy NewStore codebase — runs promotional raffles end to end: a public storefront where buyers pick numbers, and an admin area that manages draws, buyers, payments, history and notifications.',
      problem:
        'A raffle is a state machine wearing a storefront. Every number moves through free → reserved → paid, reservations expire, PIX confirmations arrive asynchronously and recurring “cativo” customers are charged automatically. One wrong transition means charging someone who should never have been charged.',
      role:
        'Full-stack development on a live system: evolving the number grid, payment flows, recurring-customer rules and post-draw automation — while preserving business logic already validated in production.',
      system: [
        'Dynamic grids for 100, 500 or 1000 numbers, driven by metadata (number_count, total_numbers, label_digits) so labels render correctly as 00–99, 000–499 or 000–999.',
        'Temporary reservations of ~30 minutes — a distinct state, never confused with a sold number.',
        'PIX payments through Mercado Pago: creation, payment, confirmation and state updates tied to buyer and number.',
        'Recurring customers via Vindi, with a pre-authorization flow when a new draw costs more than the standard value: numbers held for ~12 hours while pending, and explicit guards against improper automatic charges.',
        'Post-draw automation: closing, winner events, e-mails, remaining-number thresholds (25 left, 10 left), balance messages and deduplication.',
      ],
      flow: [
        { k: 'USER', d: 'opens a draw on the public storefront' },
        { k: 'NUMBER', d: 'picks numbers from the dynamic grid' },
        { k: 'RESERVATION', d: '~30 min hold; expires back to free' },
        { k: 'PIX', d: 'Mercado Pago charge is created' },
        { k: 'CONFIRMATION', d: 'payment confirms; number becomes paid' },
        { k: 'AUTOMATION', d: 'closing, draw, notifications, thresholds' },
      ],
      challenge:
        'The D+1 closing bug: events that should run after a draw closed weren’t being processed. The fix required tracing the raffle’s full lifecycle and adjusting event processing without touching the closing rule that was already validated — then locking it in with regression tests: 25 tests around the D+1 flow, ~50 passing in total.',
      decisions: [
        'Minimal-diff fixes over refactors — production rules that work are preserved, not rewritten.',
        'State lives in PostgreSQL; the interface reflects it, never invents it.',
        'Every automation is guarded by explicit state checks before it can charge or notify.',
      ],
      results: [
        'Number-grid support expanded from 100 to 500 and 1000 with correct labeling.',
        'Pre-authorization flow for above-standard draws shipped for recurring customers.',
        'D+1 lifecycle fixed and protected by regression tests.',
        'System running in production on Vercel and Render, PostgreSQL on Supabase/Neon.',
      ],
    },

    nitrus: {
      tag: 'AI SALES ASSISTANT FOR WHATSAPP',
      title: 'ChatBô',
      summary:
        'An AI sales assistant for WhatsApp that turns conversation into a complete commerce flow.',
      overview:
        'ChatBô was conceived and led by me with TironiTech funding. GPT conducts the conversation while Python services control cart, customer, shipping, payment and orders through a FastAPI adapter for Tray.',
      problem:
        'An AI agent that hardcodes one ERP dies with that ERP. The agent needs live commerce data — products, customers, orders — without carrying Tray’s or Mercos’s implementation details inside itself.',
      role:
        'Frontend architecture and progressive modularization, the platform’s full visual redesign, and work on the adapter-based architecture that connects the agent to commercial systems.',
      system: [
        'Model → Agent → Commerce Adapter → Tray / Mercos: the adapter exposes stable interfaces, so the agent never speaks ERP.',
        'Python services keep cart, customer, postal-code shipping, PIX discount, payment and order state explicit.',
        'Async orchestration kept centralized while presentation was decomposed into focused components.',
        'A complete visual redesign: clearer hierarchy, proportional typography, an identity of its own.',
      ],
      flow: [
        { k: 'MODEL', d: 'language model provides the reasoning' },
        { k: 'AGENT', d: 'holds conversation and business intent' },
        { k: 'ADAPTER', d: 'stable interface over commerce systems' },
        { k: 'TRAY / MERCOS', d: 'real products, customers and orders' },
        { k: 'CHECKOUT', d: 'postal-code shipping, PIX discount and official payment link' },
      ],
      challenge:
        'The adapter first rejected the request locally with HTTP 422. After its contract was corrected, Tray returned HTTP 400 for a required field. Fixing both layers enabled the first complete purchase.',
      decisions: [
        'An adapter layer isolates ERPs: adding a platform means adding an adapter, not rewriting the agent.',
        'Extract components progressively instead of a big-bang rewrite.',
        'Separation of responsibilities as the architectural principle — the agent reasons, the adapter translates.',
      ],
      results: [
        'Workspace decomposed into focused, maintainable dashboard modules.',
        'Adapter architecture in place for Tray and Mercos.',
        'Redesigned interface with its own visual identity and clearer hierarchy.',
      ],
    },

    signguard: {
      tag: 'WEB3 SECURITY LAYER',
      title: 'CryptoWalletSignGuard',
      summary:
        'A verification layer before the signature: decodes wallet requests, groups findings by risk and explains what is actually being authorized.',
      overview:
        'SignGuard explains wallet connections, signatures and transactions before confirmation, highlighting phishing, risky token approvals and suspicious smart-contract interactions.',
      problem:
        'Wallet prompts are difficult to understand at the moment a decision matters most.',
      role:
        'Product and security UX implementation for a JavaScript Chrome extension published in the Chrome Web Store as v1.0.2 in PT/EN.',
      system: [
        'Explains connections, signatures and transactions before confirmation.',
        'Flags phishing, risky token approvals and suspicious smart-contract interactions.',
        'buildCapabilityFindings produces typed CapabilityFinding entries; RiskGroups organize them by severity.',
        'Cross-checks such as chainId mismatch detection catch requests aimed at the wrong network.',
      ],
      flow: [
        { k: 'REQUEST', d: 'wallet interaction is intercepted' },
        { k: 'INSPECT', d: 'the request becomes an understandable action' },
        { k: 'ANALYZE', d: 'capability findings are built' },
        { k: 'RISK', d: 'findings grouped by severity' },
        { k: 'EXPLAIN', d: 'plain language, technically exact' },
        { k: 'DECISION', d: 'the user signs — or refuses — informed' },
      ],
      challenge:
        'Explaining without lying: raw calldata has to become human language while staying technically exact — “unlimited approval of this token to this contract”, not “transaction detected”.',
      decisions: [
        'Findings modeled as typed structures, never loose strings.',
        'Risk is grouped, not flattened into a single score that hides nuance.',
        'Explain-then-decide UX: the tool informs; the user keeps the final call.',
      ],
      results: [
        'Analysis pipeline covering the main wallet interaction types.',
        'Typed model of capability findings and risk groups.',
        'A security UX that explains the operation before the signature happens.',
      ],
    },

    salesgame: {
      tag: 'MULTIPLAYER BUSINESS SIMULATION',
      title: 'SalesGame',
      summary:
        'A multiplayer business board game — rounds, equity, luck & setback, loans and bankruptcy — with shared state synchronized on Supabase.',
      overview:
        'SalesGame simulates running a business on a board: players move through Revenue, Expenses, Luck & Setback, Maintenance and Purchases across rounds, until equity — with defined tiebreakers — decides the winner.',
      problem:
        'Multiplayer turns every rule into a synchronization problem: round progression depends on all players’ movement, modals queue up, events fire, loans and bankruptcy change what a player can do — and every client has to agree on the result.',
      role:
        'Full-stack development of game logic and interface: the rules state machine, round management, the event queue and multiplayer synchronization.',
      system: [
        'Lobby and shared game state on Supabase; the server state is authoritative.',
        'Board cells — Revenue, Expenses, Luck & Setback, Maintenance, Purchases — each with its own rule set.',
        'Round progression tied to players’ movement across the board.',
        'Equity calculation with victory conditions and tiebreakers; loans and bankruptcy as first-class states.',
        'Luck & Setback card states, purchase categories and a deterministic modal/event queue.',
      ],
      flow: [
        { k: 'LOBBY', d: 'players join; host configures the match' },
        { k: 'ROUND', d: 'turns advance as players move' },
        { k: 'CELL', d: 'landed cell triggers its rules' },
        { k: 'EVENT', d: 'modals resolve through a priority queue' },
        { k: 'EQUITY', d: 'assets recalculated after every action' },
        { k: 'WINNER', d: 'equity + tiebreakers decide the match' },
      ],
      challenge:
        'The modal queue: dice, events, purchases and loans all want the screen at once. An explicit priority queue keeps the multiplayer flow deterministic — including rerolls, HUD state and hosts starting new matches with different player counts.',
      decisions: [
        'Rules written as an explicit state machine, not scattered conditionals.',
        'Server state authoritative; clients render, never arbitrate.',
        'Victory by equity with defined tiebreakers — no ambiguous endings.',
      ],
      results: [
        'A playable multiplayer loop: rounds, events, loans and bankruptcy.',
        'Deterministic modal and event queue across clients.',
        'New-match flow supporting variable player counts.',
      ],
    },
  },
};

export type Dict = typeof en;
