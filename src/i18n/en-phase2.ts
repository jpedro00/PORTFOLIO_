/**
 * Phase II dictionary — additive keys merged over the base dictionary.
 * PROOF > CLAIM: every block here backs a visible piece of evidence.
 */
export const en2 = {
  memory: {
    traced: 'TRACED',
    tracedCount: 'SYSTEMS TRACED',
  },

  controls: {
    blueprint: 'BLUEPRINT',
    source: 'SOURCE',
    atlas: 'ATLAS',
    blueprintHint: 'G',
    sourceHint: 'S',
    close: 'CLOSE',
  },

  lens: {
    badge: 'SOURCE // ACTIVE — S',
    note: 'NO PREBUILT THEME DETECTED.',
    caption: 'The files that build this part of the experience.',
  },

  atlas: {
    title: 'ATLAS',
    subtitle: 'A live map of this portfolio — modules, experiences and their connections.',
    close: 'Close (Esc)',
    fingerprintTitle: 'BUILD FINGERPRINT',
    fingerprintNote: 'Measured from the real project at build time — never typed by hand.',
    fp: {
      sourceFiles: 'source files',
      tsModules: 'ts modules',
      tsxComponents: 'tsx components',
      stylesheets: 'stylesheets',
      caseRoutes: 'case routes',
      languages: 'languages',
      linesOfSource: 'lines of source',
      commit: 'commit',
      builtAt: 'generated',
    },
    memoryTitle: 'SESSION MEMORY',
    groups: [
      { name: 'MOTION', items: ['λ engine', 'stelae transitions', 'scroll reveals', 'reduced-motion paths'] },
      { name: 'EXPERIENCE', items: ['hero', 'manifesto', 'systems', 'provenance', 'meridian', 'chronos', 'about', 'contact'] },
      { name: 'DATA', items: ['profile', 'projects + ownership', 'source map', 'i18n en/pt', 'build meta'] },
      { name: 'INTERACTION', items: ['cursor', 'blueprint', 'source lens', 'constellation', 'system memory', 'state labs'] },
    ],
  },

  provenance: {
    tag: 'PROVENANCE',
    statement:
      'This portfolio was not assembled from a theme. Its identity, motion system, interactions and component architecture were designed and coded specifically for this experience — and it can prove it.',
    bridge:
      'The same hands-on approach is how I work on products: components, routes, services, database state, integrations — and the awkward bugs that live between them.',
    siteAsSystem: 'THIS SITE IS ALSO A SYSTEM',
    lambdaPipeline: ['pointer / slider', 'target', 'smoothed λ (one RAF loop)', '--lambda · --accent · weights', 'CSS consumers + cursor'],
    lambdaNote: 'One animation loop drives color, light, typography weight and the cursor. React never re-renders on mousemove.',
    codeCaption: 'src/features/lambda/lambda.ts — reduced excerpt of the real engine',
    workbenchTitle: 'HOW I WORK',
    workbench: ['READ THE SYSTEM', 'TRACE THE STATE', 'FIND THE FAILURE', 'CHANGE THE MINIMUM', 'PROVE THE FIX', 'SHIP', 'OBSERVE'],
    workbenchNote:
      'Most of my work happens inside systems that already exist. Changing the minimum — and proving the rest still works — is the discipline.',
    pathTitle: 'FULL STACK PATH',
    path: ['INTERFACE', 'REQUEST', 'ROUTE', 'SERVICE', 'DATABASE', 'INTEGRATION', 'RESPONSE', 'UI STATE'],
    pathNote: 'The work rarely ends at the component boundary. I follow the problem through the stack.',
    openAtlas: 'OPEN ATLAS',
    toggleSource: 'REVEAL SOURCE',
    toggleBlueprint: 'REVEAL GEOMETRY',
  },

  intel: {
    title: 'INTELLIGENCE LAYER',
    intro: 'AI engineering is not "call a model and print text". It is architecture:',
    layers: [
      { k: 'LLM', d: 'the reasoning engine — replaceable, never the product' },
      { k: 'AGENT', d: 'holds the conversation, the intent and the limits' },
      { k: 'TOOL', d: 'a capability the agent can decide to use' },
      { k: 'ADAPTER', d: 'stable interface over commerce systems' },
      { k: 'BUSINESS DATA', d: 'products, customers, orders — the truth' },
      { k: 'UI', d: 'where a person supervises the system' },
    ],
    anatomyTitle: 'AGENT ANATOMY',
    anatomy: ['INPUT', 'CONTEXT', 'REASONING LAYER', 'TOOL DECISION', 'COMMERCE ACTION', 'RESULT', 'RESPONSE'],
    capsHint: 'Hover or focus a capability — the field answers.',
  },

  /** per-capability field response (index-aligned with meridian.capabilities) */
  capStage: [
    ['INTERFACE', 'COMPONENT', 'STATE'],
    ['ROUTE', 'SERVICE', 'DATA'],
    ['TABLES', 'RELATIONS', 'QUERIES'],
    ['CHARGE', 'CONFIRM', 'GUARD'],
    ['AGENT', 'TOOLS', 'ADAPTER'],
    ['SYSTEM ⇄ SYSTEM', 'CONTRACTS', 'WEBHOOKS'],
    ['SYMPTOM', 'TRACE', 'CAUSE'],
    ['BUILD', 'RELEASE', 'OBSERVE'],
  ],

  ownershipStates: {
    BUILT: 'BUILT',
    EXTENDED: 'EXTENDED',
    DEBUGGED: 'DEBUGGED',
    INTEGRATED: 'INTEGRATED',
    MAINTAINED: 'MAINTAINED',
    RESTRUCTURED: 'RESTRUCTURED',
  },

  aboutAuthor: [
    'I work directly in the code. Components, routes, services, database state, integrations — and the awkward bugs that live between them, even when they cross the frontend/backend boundary.',
    'Some of these systems started before me. That is part of the job: reading what already exists, understanding why it behaves the way it does, changing the right part and proving that the rest still works. When I start from zero, the internal structure matters to me as much as the screen.',
    'The four systems here cover different problem shapes on purpose — payments and automation, AI over commerce data, Web3 security, multiplayer state. The common thread is the full path: interface → API → database → integration → production.',
  ],

  caseExtra: {
    labels: {
      ownership: 'WHAT I TOUCHED',
      handsOn: 'HANDS-ON',
      incident: 'INCIDENT',
      ledger: 'DECISION LEDGER',
      lab: 'STATE LAB',
      related: 'RELATED SYSTEM',
      dna: 'PROJECT DNA',
      privateCode: 'PRIVATE CODEBASE',
      symptom: 'SYMPTOM',
      trace: 'TRACE',
      cause: 'CAUSE',
      decision: 'DECISION',
      fix: 'FIX',
      validation: 'VALIDATION',
      why: 'WHY',
      alternative: 'ALTERNATIVE',
      whyNot: 'REJECTED BECAUSE',
      before: 'BEFORE — ONE WORKSPACE',
      after: 'AFTER — FOCUSED MODULES',
    },

    xnamai: {
      role:
        'Extended the number engine from 100-number draws to 500 and 1000 while preserving numeric IDs and changing only presentation metadata. Implemented the pre-authorization flow for above-standard draws, traced the D+1 lifecycle failure to its cause, fixed it with a minimal diff and guarded it with regression tests.',
      incident: {
        title: 'THE D+1 CLOSING',
        symptom: 'Events expected after a draw closed were silently never processed.',
        trace: ['draw status', 'number lifecycle', 'event window', 'deduplication rules'],
        cause: 'Post-closing events fell outside the processing window the automation was checking.',
        decision: 'Adjust event processing only — the closing rule was already validated in production and stayed untouched.',
        fix: 'A minimal diff around the event window, with explicit state guards before any charge or notification.',
        validation: '25 regression tests around the D+1 flow; ~50 passing in total.',
      },
      ledger: [
        {
          decision: 'CHANGE THE MINIMUM, NOT THE MODULE',
          why: 'The closing rule already worked in production; the failure lived beside it, not inside it.',
          alternative: 'Refactor the whole post-draw automation while fixing the bug.',
          whyNot: 'It would mix a behavioral fix with a structural change — untestable as one step.',
        },
        {
          decision: 'STATE LIVES IN POSTGRESQL',
          why: 'Reservations, payments and automation must agree on one truth.',
          alternative: 'Let the interface hold transient number states.',
          whyNot: 'Two sources of truth is how someone gets charged twice.',
        },
      ],
      lab: {
        title: 'NUMBER LIFECYCLE — INTERACTIVE',
        note: 'The real business rule, deterministic. Press an event; watch the state respond.',
        states: ['FREE', 'RESERVED', 'PIX PENDING', 'PAID'],
        events: { select: 'SELECT NUMBER', pay: 'CREATE PIX', confirm: 'CONFIRM PAYMENT', timeout: 'RESERVATION TIMEOUT', reset: 'RESET' },
        happened: 'event',
      },
    },

    nitrus: {
      role:
        'Restructured the frontend: extracted dashboard responsibilities from an oversized workspace into focused modules while keeping asynchronous orchestration centralized, redesigned the platform’s visual identity, and worked on the adapter architecture that separates the agent from any single ERP.',
      incident: {
        title: 'THE OVERSIZED WORKSPACE',
        symptom: 'One workspace component had absorbed executive summary, forecasting, pipeline health, lead scoring and more — every change risked everything.',
        trace: ['component boundaries', 'async call sites', 'shared state', 'render paths'],
        cause: 'Presentation and data orchestration had grown together with no module seams.',
        decision: 'Extract presentation progressively, module by module, without moving async behavior in the same step.',
        fix: 'Focused modules — Executive Summary, Revenue Forecast, Pipeline Health, Lead Scoring and others — around a centralized orchestration core.',
        validation: 'Behavior compared after each extraction; no regression window spanning more than one module.',
      },
      ledger: [
        {
          decision: 'KEEP ASYNC ORCHESTRATION CENTRALIZED',
          why: 'Avoid changing behavior during modularization.',
          alternative: 'Move data fetching into every extracted component.',
          whyNot: 'It would mix the refactor with behavioral change.',
        },
        {
          decision: 'ADAPTER OVER DIRECT ERP CALLS',
          why: 'Adding a commerce platform must mean adding an adapter, not rewriting the agent.',
          alternative: 'Let the agent call Tray and Mercos APIs directly.',
          whyNot: 'The agent would inherit every ERP’s quirks and die with them.',
        },
      ],
      lab: {
        title: 'REQUEST ROUTING — INTERACTIVE',
        note: 'How a question becomes commerce data. Architecture, not a live model.',
        sample: '“is product X available?”',
        run: 'ROUTE THE REQUEST',
        steps: ['AGENT', 'COMMERCE INTERFACE', 'ADAPTER', 'TRAY / MERCOS', 'DATA', 'AGENT RESPONSE'],
      },
    },

    signguard: {
      role:
        'Intercepted the main wallet interaction types, decoded ABI and EIP-712 typed data into structure, modeled typed capability findings (buildCapabilityFindings → CapabilityFinding), classified them into risk groups and explained each operation before the signature.',
      incident: {
        title: 'THE OPAQUE REQUEST',
        symptom: 'A signature request reaches the user as bytes — an unlimited approval looks identical to a harmless one.',
        trace: ['method', 'payload', 'ABI', 'typed data', 'chainId', 'permissions'],
        cause: 'Wallet UX shows the request, not its meaning; the risk is in the decoded semantics.',
        decision: 'Model findings as typed structures and group by severity — never a single score that hides nuance.',
        fix: 'buildCapabilityFindings turns decoded requests into CapabilityFinding entries organized in RiskGroups, including chainId mismatch checks and Permit2 analysis.',
        validation: 'Deterministic decoding across the covered request types; explanation matches the decoded payload, not a heuristic guess.',
      },
      ledger: [
        {
          decision: 'TYPED FINDINGS, NOT STRINGS',
          why: 'Structure can be grouped, tested and rendered consistently.',
          alternative: 'Emit human-readable warnings directly from the decoder.',
          whyNot: 'Loose strings can’t be classified or verified.',
        },
        {
          decision: 'EXPLAIN, THEN LET THE USER DECIDE',
          why: 'A security tool that decides for people teaches them nothing.',
          alternative: 'Auto-block risky requests.',
          whyNot: 'False positives would train users to disable the guard.',
        },
      ],
      lab: {
        title: 'REQUEST INSPECTION — INTERACTIVE',
        note: 'A fictional, safe request moving through the real pipeline stages.',
        tabs: ['RAW', 'DECODED', 'FINDINGS', 'EXPLANATION'],
        raw: '0x095ea7b3…  ·  eth_sendTransaction  ·  data: a94f…c201',
        decoded: 'approve(spender: 0x7d3e…91af, amount: MAX_UINT256)  ·  chainId: 1 → request built for 137',
        findings: 'HIGH · unlimited approval — MED · chainId mismatch — INFO · permit2 grant',
        explanation: 'This grants a contract permission to move ALL of this token, on a different network than your wallet is on. Nothing is signed until you decide.',
      },
    },

    salesgame: {
      role:
        'Modeled the rules as an explicit state machine, synchronized multiplayer state over Supabase, implemented the priority queue that resolves colliding modals and events, and debugged state synchronization across clients.',
      incident: {
        title: 'THE MODAL COLLISION',
        symptom: 'Dice, a Luck & Setback card, a purchase and a loan all requested the screen at once — clients diverged on what happened first.',
        trace: ['event origins', 'modal open order', 'per-client state', 'round progression'],
        cause: 'Events resolved in arrival order, and arrival order differed between clients.',
        decision: 'One explicit priority queue; the server state is authoritative, clients render.',
        fix: 'A deterministic modal/event queue covering dice, events, purchases, loans and rerolls — including hosts starting new matches with different player counts.',
        validation: 'Cross-client sessions replayed the same sequence; synchronization issues resolved in production debugging.',
      },
      ledger: [
        {
          decision: 'SERVER STATE IS AUTHORITATIVE',
          why: 'Every client must agree on equity, turns and events.',
          alternative: 'Let each client resolve its own events optimistically.',
          whyNot: 'Divergence is unfixable after the fact in a board game.',
        },
        {
          decision: 'VICTORY BY EQUITY WITH DEFINED TIEBREAKERS',
          why: 'A simulation needs unambiguous endings.',
          alternative: 'End on last player standing only.',
          whyNot: 'Matches could stall indefinitely without a decidable condition.',
        },
      ],
      lab: {
        title: 'EVENT QUEUE — INTERACTIVE',
        note: 'Fire events out of order; the queue resolves them by priority, deterministically.',
        enqueue: { luck: '+ LUCK & SETBACK', purchase: '+ PURCHASE', loan: '+ LOAN' },
        resolve: 'RESOLVE NEXT',
        queue: 'QUEUE',
        empty: 'queue empty — deterministic and calm',
        resolved: 'resolved',
      },
    },
  },
};

export type Dict2 = typeof en2;
