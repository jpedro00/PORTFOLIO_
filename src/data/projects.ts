/**
 * Project registry. All narrative copy lives in src/i18n (en/pt),
 * keyed by these slugs. Links are only present when confirmed —
 * a null link means the project renders without an external URL.
 *
 * Phase II: ownership uses QUALITATIVE states (never fake percentages),
 * dna lists real category fingerprints, related links cross-connect systems.
 */

export type ProjectSlug = 'xnamai' | 'nitrus' | 'signguard' | 'salesgame';

export type OwnershipState =
  | 'BUILT'
  | 'EXTENDED'
  | 'DEBUGGED'
  | 'INTEGRATED'
  | 'MAINTAINED'
  | 'RESTRUCTURED';

export interface Project {
  slug: ProjectSlug;
  index: string;
  /** visual weight on the home (relative emphasis, from the brief) */
  weight: number;
  stack: string[];
  repo: string | null;
  url: string | null;
  /** professional codebases without a public repo */
  privateCodebase: boolean;
  /** chamber vocabulary — drives the per-project micro-universe */
  language: string[];
  /** what João personally touched — qualitative, factual */
  ownership: { area: string; state: OwnershipState }[];
  /** real category fingerprint (no percentages) */
  dna: string[];
  /** conceptual cross-link to another system/principle */
  related: { slug: ProjectSlug; concept: string } | null;
}

export const projects: Project[] = [
  {
    slug: 'xnamai',
    index: '01',
    weight: 30,
    stack: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Supabase', 'Neon', 'Mercado Pago · PIX', 'Vindi', 'Vercel', 'Render'],
    repo: null,
    url: null,
    privateCodebase: true,
    language: ['numbers', 'states', 'reservation', 'automation'],
    ownership: [
      { area: 'FRONTEND', state: 'EXTENDED' },
      { area: 'API', state: 'EXTENDED' },
      { area: 'DATABASE', state: 'DEBUGGED' },
      { area: 'PAYMENTS', state: 'INTEGRATED' },
      { area: 'AUTOMATION', state: 'DEBUGGED' },
      { area: 'DEPLOY', state: 'MAINTAINED' },
    ],
    dna: ['FRONTEND', 'BACKEND', 'DATA', 'INTEGRATION', 'AUTOMATION'],
    related: { slug: 'salesgame', concept: 'STATE MACHINES' },
  },
  {
    slug: 'nitrus',
    index: '02',
    weight: 30,
    stack: ['React', 'Node.js', 'AI agents', 'Commerce Adapter', 'Tray', 'Mercos'],
    repo: null,
    url: null,
    privateCodebase: true,
    language: ['nodes', 'signals', 'agent', 'prediction'],
    ownership: [
      { area: 'FRONTEND', state: 'RESTRUCTURED' },
      { area: 'DESIGN SYSTEM', state: 'BUILT' },
      { area: 'ADAPTER LAYER', state: 'INTEGRATED' },
      { area: 'ASYNC ORCHESTRATION', state: 'MAINTAINED' },
    ],
    dna: ['FRONTEND', 'AI', 'INTEGRATION', 'DATA'],
    related: { slug: 'xnamai', concept: 'COMMERCE DATA' },
  },
  {
    slug: 'signguard',
    index: '03',
    weight: 22,
    stack: ['TypeScript', 'Browser extension', 'ABI decoding', 'EIP-712 typed data', 'Permit2'],
    repo: null,
    url: null,
    privateCodebase: false,
    language: ['request', 'decode', 'risk', 'signature'],
    ownership: [
      { area: 'ANALYSIS PIPELINE', state: 'BUILT' },
      { area: 'ABI / TYPED DATA', state: 'BUILT' },
      { area: 'RISK MODEL', state: 'BUILT' },
      { area: 'SECURITY UX', state: 'BUILT' },
    ],
    dna: ['SECURITY', 'FRONTEND', 'PROTOCOL'],
    related: { slug: 'xnamai', concept: 'PROVE THE FIX' },
  },
  {
    slug: 'salesgame',
    index: '04',
    weight: 18,
    stack: ['React', 'Supabase', 'Realtime state', 'Game rules engine'],
    repo: null,
    url: null,
    privateCodebase: false,
    language: ['board', 'rounds', 'probability', 'state machine'],
    ownership: [
      { area: 'STATE MACHINE', state: 'BUILT' },
      { area: 'MULTIPLAYER SYNC', state: 'DEBUGGED' },
      { area: 'EVENT QUEUE', state: 'BUILT' },
      { area: 'UI / HUD', state: 'BUILT' },
    ],
    dna: ['FRONTEND', 'REALTIME', 'STATE', 'DATA'],
    related: { slug: 'nitrus', concept: 'DISTRIBUTED STATE' },
  },
];

export const archive = [
  { id: 'tironitech-site', stack: ['React', 'i18n PT/EN/ES', 'Google Ads', 'WhatsApp'] },
  { id: 'deleteactpro', stack: ['Landing', 'Conversion', 'Product marketing'] },
  { id: 'fatecconect', stack: ['Web app', 'Auth', 'Community'] },
  { id: 'dna-analyzer', stack: ['C', 'Make', 'Algorithms'] },
] as const;

export type ArchiveId = (typeof archive)[number]['id'];
