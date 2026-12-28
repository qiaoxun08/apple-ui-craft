import { useState } from 'react';
import auditSummary from '../generated/audit-summary.json';
import { scenarios } from '../data';
import type { CompareMode, ScenarioId } from '../types';
import { AfterFixture } from './AfterFixture';
import { BeforeFixture } from './before-fixtures/BeforeFixture';

const modes: Array<{ value: CompareMode; label: string }> = [
  { value: 'before', label: 'Before' },
  { value: 'split', label: 'Split' },
  { value: 'after', label: 'After' },
];

export function Comparator() {
  const [scenario, setScenario] = useState<ScenarioId>('command');
  const [mode, setMode] = useState<CompareMode>('split');
  const [split, setSplit] = useState(52);
  const activeScenario = scenarios.find(item => item.id === scenario) ?? scenarios[0];

  return (
    <section className="section-shell comparator-section" id="proof" aria-labelledby="proof-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Interactive proof</p>
          <h2 id="proof-title">The same task. A different level of craft.</h2>
          <p>Switch between a generic output and the Apple UI Craft result without changing the underlying work.</p>
        </div>
        <div className="audit-badge" aria-label={`Before ${auditSummary.before.total} violations, after ${auditSummary.after.total} violations`}>
          <span>Before</span><strong>{auditSummary.before.total}</strong>
          <i aria-hidden="true" />
          <span>After</span><strong>{auditSummary.after.total}</strong>
        </div>
      </div>

      <div className="comparator-toolbar">
        <div className="scenario-tabs" role="tablist" aria-label="Comparison scenarios">
          {scenarios.map(item => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={scenario === item.id}
              onClick={() => setScenario(item.id)}
            >
              {item.eyebrow}
            </button>
          ))}
        </div>
        <div className="compare-modes segmented-control" aria-label="Comparison mode">
          {modes.map(item => (
            <button
              key={item.value}
              type="button"
              aria-pressed={mode === item.value}
              onClick={() => setMode(item.value)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="comparison-stage" data-mode={mode}>
        {(mode === 'before' || mode === 'split') && <BeforeFixture scenario={scenario} />}
        {(mode === 'after' || mode === 'split') && (
          <div
            className="after-layer"
            style={{ '--compare-split': `${split}%` } as React.CSSProperties}
          >
            <AfterFixture scenario={scenario} />
          </div>
        )}
        {mode === 'split' && (
          <label className="split-control">
            <span>Compare split</span>
            <input
              type="range"
              min="20"
              max="80"
              value={split}
              onChange={event => setSplit(Number(event.target.value))}
            />
          </label>
        )}
      </div>

      <div className="comparison-notes">
        <div>
          <p className="eyebrow">{activeScenario.eyebrow}</p>
          <h3>{activeScenario.title}</h3>
          <p>{activeScenario.summary}</p>
        </div>
        <ol>
          {activeScenario.annotations.map((annotation, index) => (
            <li key={annotation}><span>{String(index + 1).padStart(2, '0')}</span><p>{annotation}</p></li>
          ))}
        </ol>
      </div>
    </section>
  );
}
