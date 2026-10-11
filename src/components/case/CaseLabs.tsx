import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { useI18n } from '../../i18n';

/**
 * STATE LABS — small deterministic simulations of REAL rules.
 * No fake demos, no live AI: the point is to make the business rule visible.
 * Keyboard-operable (buttons), reduced-motion safe (CSS transitions only).
 */

/* xNaMai — the number lifecycle: FREE → RESERVED → PIX PENDING → PAID (+timeout) */
export function XnamaiLab() {
  const { t } = useI18n();
  const lab = t.caseExtra.xnamai.lab;
  const [state, setState] = useState(0); // index into lab.states
  const [lastEvent, setLastEvent] = useState<string | null>(null);

  const fire = (label: string, next: number) => {
    setLastEvent(label);
    setState(next);
  };

  return (
    <div className="lab lab-xnamai" data-source="labs">
      <p className="mono lab-title">{lab.title}</p>
      <p className="lab-note">{lab.note}</p>

      <ol className="lab-states">
        {lab.states.map((s, i) => (
          <li key={s} className={`mono lab-state${i === state ? ' is-active' : ''}${i < state ? ' is-passed' : ''}`}>
            {s}
          </li>
        ))}
      </ol>

      <div className="lab-controls">
        <button type="button" className="mono lab-btn" disabled={state !== 0} onClick={() => fire(lab.events.select, 1)}>
          {lab.events.select}
        </button>
        <button type="button" className="mono lab-btn" disabled={state !== 1} onClick={() => fire(lab.events.pay, 2)}>
          {lab.events.pay}
        </button>
        <button type="button" className="mono lab-btn" disabled={state !== 2} onClick={() => fire(lab.events.confirm, 3)}>
          {lab.events.confirm}
        </button>
        <button
          type="button"
          className="mono lab-btn lab-btn--warn"
          disabled={state !== 1 && state !== 2}
          onClick={() => fire(lab.events.timeout, 0)}
        >
          {lab.events.timeout}
        </button>
        <button type="button" className="mono lab-btn" disabled={state !== 3} onClick={() => fire(lab.events.reset, 0)}>
          {lab.events.reset}
        </button>
      </div>

      {lastEvent && (
        <p className="mono lab-event" role="status">
          {lab.happened}: {lastEvent} → {lab.states[state]}
        </p>
      )}
    </div>
  );
}

/* NITRUS — a question routed through the architecture */
export function NitrusLab() {
  const { t } = useI18n();
  const lab = t.caseExtra.nitrus.lab;
  const [step, setStep] = useState(-1);
  const timer = useRef<number | null>(null);

  const run = () => {
    if (timer.current) window.clearInterval(timer.current);
    setStep(0);
    timer.current = window.setInterval(() => {
      setStep((s) => {
        if (s >= lab.steps.length - 1) {
          if (timer.current) window.clearInterval(timer.current);
          return s;
        }
        return s + 1;
      });
    }, 450);
  };

  useEffect(
    () => () => {
      if (timer.current) window.clearInterval(timer.current);
    },
    [],
  );

  return (
    <div className="lab lab-nitrus" data-source="labs">
      <p className="mono lab-title">{lab.title}</p>
      <p className="lab-note">{lab.note}</p>
      <p className="lab-sample">{lab.sample}</p>
      <button type="button" className="mono lab-btn" onClick={run}>
        {lab.run}
      </button>
      <ol className="lab-route">
        {lab.steps.map((s, i) => (
          <li key={s} className={`mono lab-route-step${i <= step ? ' is-active' : ''}${i === step ? ' is-current' : ''}`}>
            {s}
          </li>
        ))}
      </ol>
    </div>
  );
}

/* SignGuard — one request through RAW → DECODED → FINDINGS → EXPLANATION */
export function SignguardLab() {
  const { t } = useI18n();
  const lab = t.caseExtra.signguard.lab;
  const [tab, setTab] = useState(0);
  const content = [lab.raw, lab.decoded, lab.findings, lab.explanation];
  const tabsRef = useRef<Array<HTMLButtonElement | null>>([]);
  const selectFromKey = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = lab.tabs.length - 1;
    const next = event.key === 'ArrowRight' ? (index + 1) % lab.tabs.length : event.key === 'ArrowLeft' ? (index - 1 + lab.tabs.length) % lab.tabs.length : event.key === 'Home' ? 0 : event.key === 'End' ? last : index;
    if (next !== index) {
      event.preventDefault();
      setTab(next);
      tabsRef.current[next]?.focus();
    }
  };

  return (
    <div className="lab lab-signguard" data-source="labs">
      <p className="mono lab-title">{lab.title}</p>
      <p className="lab-note">{lab.note}</p>
      <div className="lab-tabs" role="tablist">
        {lab.tabs.map((name, i) => (
          <button
            key={name}
            type="button"
            role="tab"
            ref={(element) => { tabsRef.current[i] = element; }}
            id={`signguard-tab-${i}`}
            aria-controls="signguard-panel"
            aria-selected={tab === i}
            tabIndex={tab === i ? 0 : -1}
            className={`mono lab-tab${tab === i ? ' is-active' : ''}`}
            onClick={() => setTab(i)}
            onKeyDown={(event) => selectFromKey(event, i)}
          >
            {name}
          </button>
        ))}
      </div>
      <p id="signguard-panel" aria-labelledby={`signguard-tab-${tab}`} key={tab} className={`lab-payload${tab === 3 ? '' : ' mono'}`} role="tabpanel">
        {content[tab]}
      </p>
    </div>
  );
}

/* SalesGame — the priority queue that ended the modal collisions */
interface QEvent {
  id: number;
  label: string;
  priority: number;
}

export function SalesgameLab() {
  const { t } = useI18n();
  const lab = t.caseExtra.salesgame.lab;
  const nextId = useRef(1);
  const [queue, setQueue] = useState<QEvent[]>([]);
  const [resolved, setResolved] = useState<string[]>([]);

  const enqueue = (label: string, priority: number) =>
    setQueue((q) => [...q, { id: nextId.current++, label, priority }]);

  const resolve = () =>
    setQueue((q) => {
      if (!q.length) return q;
      // priority first, FIFO within the same priority — deterministic
      const next = [...q].sort((a, b) => a.priority - b.priority || a.id - b.id)[0];
      setResolved((r) => [...r, next.label]);
      return q.filter((e) => e.id !== next.id);
    });

  const ordered = [...queue].sort((a, b) => a.priority - b.priority || a.id - b.id);

  return (
    <div className="lab lab-salesgame" data-source="labs">
      <p className="mono lab-title">{lab.title}</p>
      <p className="lab-note">{lab.note}</p>
      <div className="lab-controls">
        <button type="button" className="mono lab-btn" onClick={() => enqueue(lab.enqueue.luck, 1)}>
          {lab.enqueue.luck}
        </button>
        <button type="button" className="mono lab-btn" onClick={() => enqueue(lab.enqueue.purchase, 2)}>
          {lab.enqueue.purchase}
        </button>
        <button type="button" className="mono lab-btn" onClick={() => enqueue(lab.enqueue.loan, 3)}>
          {lab.enqueue.loan}
        </button>
        <button type="button" className="mono lab-btn lab-btn--accent" disabled={!queue.length} onClick={resolve}>
          {lab.resolve}
        </button>
      </div>
      <div className="lab-queue-wrap">
        <p className="mono lab-queue-k">{lab.queue}</p>
        {ordered.length ? (
          <ol className="lab-queue">
            {ordered.map((e, i) => (
              <li key={e.id} className={`mono${i === 0 ? ' is-next' : ''}`}>
                {i + 1} · {e.label}
              </li>
            ))}
          </ol>
        ) : (
          <p className="mono lab-empty">{lab.empty}</p>
        )}
        {resolved.length > 0 && (
          <p className="mono lab-resolved" role="status">
            {lab.resolved}: {resolved.join(' → ')}
          </p>
        )}
      </div>
    </div>
  );
}
