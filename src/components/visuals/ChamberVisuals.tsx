import { useEffect, useRef, useState } from 'react';

/**
 * Chamber visuals — abstract, system-truthful representations.
 * No fake screenshots: each project is shown as the system it is.
 * Phase II: the chambers answer back — numbers can be reserved (demo),
 * the payload reveals its meaning on hover, the board token can be stepped.
 * Parents toggle `.active` (in-view); `interactive` enables input.
 */

/* 01 — xNaMai: a number grid living through its states */
export function XnamaiVisual({ interactive = false }: { interactive?: boolean }) {
  const [userReserved, setUserReserved] = useState<Set<number>>(new Set());
  const timers = useRef<number[]>([]);

  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);

  const cells = Array.from({ length: 40 }, (_, i) => {
    const h = (i * 2654435761) % 100;
    const state = h < 58 ? 'free' : h < 80 ? 'reserved' : 'paid';
    return { label: String(i).padStart(3, '0'), state, d: (h % 10) * 0.14 };
  });

  const reserve = (i: number) => {
    setUserReserved((prev) => new Set(prev).add(i));
    timers.current.push(
      window.setTimeout(() => {
        setUserReserved((prev) => {
          const next = new Set(prev);
          next.delete(i);
          return next;
        });
      }, 4000),
    );
  };

  return (
    <div className="viz viz-xnamai" aria-hidden={!interactive}>
      {cells.map((c, i) => {
        const cls = `cell cell--${userReserved.has(i) ? 'user' : c.state}`;
        return interactive && c.state === 'free' ? (
          <button
            key={i}
            type="button"
            className={cls}
            style={{ ['--d' as string]: `${c.d}s` }}
            aria-label={`Reserve number ${c.label} (demo — reverts in 4s)`}
            onClick={() => reserve(i)}
          >
            {c.label}
          </button>
        ) : (
          <span key={i} className={cls} style={{ ['--d' as string]: `${c.d}s` }}>
            {c.label}
          </span>
        );
      })}
      <span className="viz-caption mono">free · reserved · paid{interactive ? ' — tap a free number' : ''}</span>
    </div>
  );
}

/* 02 — NITRUS: model → agent → adapter → commerce, signals travelling */
export function NitrusVisual(_props: { interactive?: boolean } = {}) {
  return (
    <div className="viz viz-nitrus" aria-hidden="true">
      <svg viewBox="0 0 320 240" fill="none">
        <g className="edges" stroke="currentColor" strokeWidth="1">
          <path className="edge" d="M160 34 V 86" />
          <path className="edge" d="M160 118 V 156" />
          <path className="edge" d="M160 188 C 160 206, 96 200, 88 214" />
          <path className="edge" d="M160 188 C 160 206, 224 200, 232 214" />
        </g>
        {['M160 34 V 86', 'M160 118 V 156', 'M160 188 C 160 206, 96 200, 88 214', 'M160 188 C 160 206, 224 200, 232 214'].map(
          (d, i) => (
            <circle key={i} className="signal" r="2.6" style={{ ['--path' as string]: `path("${d}")`, ['--sd' as string]: `${i * 0.55}s` }} />
          ),
        )}
        <g className="nodes" fontFamily="var(--font-mono)" fontSize="9" textAnchor="middle">
          <g className="node">
            <rect x="112" y="14" width="96" height="22" rx="2" />
            <text x="160" y="29">MODEL</text>
          </g>
          <g className="node">
            <rect x="112" y="88" width="96" height="28" rx="2" />
            <text x="160" y="106">AGENT</text>
          </g>
          <g className="node">
            <rect x="96" y="158" width="128" height="28" rx="2" />
            <text x="160" y="176">COMMERCE ADAPTER</text>
          </g>
          <g className="node">
            <rect x="46" y="214" width="84" height="22" rx="2" />
            <text x="88" y="229">TRAY</text>
          </g>
          <g className="node">
            <rect x="190" y="214" width="84" height="22" rx="2" />
            <text x="232" y="229">MERCOS</text>
          </g>
        </g>
      </svg>
    </div>
  );
}

/* 03 — SignGuard: a payload under inspection; rows reveal their meaning */
export function SignguardVisual(_props: { interactive?: boolean } = {}) {
  const rows: [string, string][] = [
    ['a94f…c201  approve', 'method: approve — token allowance'],
    ['spender  0x7d3e…91af', 'target: external contract'],
    ['amount   MAX_UINT256', 'risk: HIGH — unlimited'],
    ['chainId  1 ⇄ 137', 'network: mismatch detected'],
  ];
  return (
    <div className="viz viz-signguard" aria-hidden="true">
      <div className="sg-card">
        <span className="mono sg-head">eth_signTypedData_v4</span>
        {rows.map(([l, meta], i) => (
          <span key={i} className="mono sg-row" data-meta={meta} style={{ ['--d' as string]: `${0.15 * i}s` }}>
            {l}
          </span>
        ))}
        <div className="sg-scan" />
      </div>
      <div className="sg-findings">
        <span className="mono sg-chip sg-chip--high" style={{ ['--d' as string]: '0.7s' }}>
          HIGH · unlimited approval
        </span>
        <span className="mono sg-chip sg-chip--med" style={{ ['--d' as string]: '0.95s' }}>
          MED · chainId mismatch
        </span>
        <span className="mono sg-chip sg-chip--info" style={{ ['--d' as string]: '1.2s' }}>
          INFO · contract interaction
        </span>
      </div>
    </div>
  );
}

/* 04 — SalesGame: a board ring; the visitor can step the token */
const BOARD_CELLS: [number, number][] = [
  [40, 30], [120, 30], [200, 30], [280, 30],
  [280, 105], [280, 180],
  [200, 180], [120, 180], [40, 180],
  [40, 105],
];

export function SalesgameVisual({ interactive = false }: { interactive?: boolean }) {
  const [pos, setPos] = useState<number | null>(null); // null → ambient loop

  const step = () => setPos((p) => ((p ?? 0) + 1) % BOARD_CELLS.length);
  const [x, y] = BOARD_CELLS[pos ?? 0];

  return (
    <div className="viz viz-salesgame" aria-hidden={!interactive}>
      <svg viewBox="0 0 320 210" fill="none">
        {BOARD_CELLS.map(([cx, cy], i) => (
          <rect
            key={i}
            className={`sg-cell${i % 4 === 1 ? ' sg-cell--event' : ''}${pos === i ? ' sg-cell--here' : ''}`}
            x={cx - 24}
            y={cy - 16}
            width="48"
            height="32"
            rx="3"
          />
        ))}
        <circle
          className={`sg-token${pos !== null ? ' manual' : ''}`}
          r="7"
          style={pos !== null ? { transform: `translate(${x}px, ${y}px)` } : undefined}
        />
        <text className="sg-round mono" x="160" y="110" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)">
          ROUND 03 · EQUITY ↑
        </text>
      </svg>
      {interactive && (
        <button type="button" className="mono viz-step" onClick={step} aria-label="Advance the token one cell (demo)">
          STEP ▸
        </button>
      )}
    </div>
  );
}
