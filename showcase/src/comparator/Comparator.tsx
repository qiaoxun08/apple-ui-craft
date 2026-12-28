import { useState, type CSSProperties } from 'react';
import auditSummary from '../generated/audit-summary.json';
import { scenarioIds } from '../data';
import { useI18n } from '../i18n/I18nProvider';
import type { CompareMode, ScenarioId } from '../types';
import { AfterFixture } from './AfterFixture';
import { BeforeFixture } from './before-fixtures/BeforeFixture';

export function Comparator() {
  const { t } = useI18n();
  const [scenario, setScenario] = useState<ScenarioId>('command');
  const [mode, setMode] = useState<CompareMode>('split');
  const [split, setSplit] = useState(52);

  const scenarioLabels: Record<ScenarioId, string> = {
    command: t.commandScenario,
    trust: t.trustScenario,
    motion: t.motionScenario,
  };
  const scenarioContent: Record<ScenarioId, { eyebrow: string; title: string; summary: string; annotations: string[] }> = {
    command: {
      eyebrow: t.commandEyebrow,
      title: t.commandHeading,
      summary: t.commandSummary,
      annotations: [t.annotationOne, t.annotationTwo, t.annotationThree],
    },
    trust: {
      eyebrow: t.trustEyebrow,
      title: t.trustTitle,
      summary: t.settingsSummary,
      annotations: [t.annotationFour, t.annotationFive, t.annotationSix],
    },
    motion: {
      eyebrow: t.motionEyebrow,
      title: t.motionTitle,
      summary: t.motionLabSummary,
      annotations: [t.annotationSeven, t.annotationEight, t.annotationNine],
    },
  };
  const activeScenario = scenarioContent[scenario];
  const modes: Array<{ value: CompareMode; label: string }> = [
    { value: 'before', label: t.before },
    { value: 'split', label: t.split },
    { value: 'after', label: t.after },
  ];

  return (
    <section className="section-shell comparator-section" id="proof" aria-labelledby="proof-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">{t.comparatorEyebrow}</p>
          <h2 id="proof-title">{t.comparatorTitle}</h2>
          <p>{t.comparatorSummary}</p>
        </div>
        <div className="audit-badge" aria-label={`${t.before} ${auditSummary.before.total}, ${t.after} ${auditSummary.after.total}`}>
          <span>{t.before}</span><strong>{auditSummary.before.total}</strong>
          <i aria-hidden="true" />
          <span>{t.after}</span><strong>{auditSummary.after.total}</strong>
        </div>
      </div>

      <div className="comparator-toolbar">
        <div className="scenario-tabs" role="tablist" aria-label={t.comparatorEyebrow}>
          {scenarioIds.map(id => (
            <button key={id} type="button" role="tab" aria-selected={scenario === id} onClick={() => setScenario(id)}>
              {scenarioLabels[id]}
            </button>
          ))}
        </div>
        <div className="compare-modes segmented-control" aria-label={t.comparatorTitle}>
          {modes.map(item => (
            <button key={item.value} type="button" aria-pressed={mode === item.value} onClick={() => setMode(item.value)}>
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="comparison-stage" data-mode={mode}>
        {(mode === 'before' || mode === 'split') && <BeforeFixture scenario={scenario} />}
        {(mode === 'after' || mode === 'split') && (
          <div className="after-layer" style={{ '--compare-split': `${split}%` } as CSSProperties}>
            <AfterFixture scenario={scenario} />
          </div>
        )}
        {mode === 'split' && (
          <label className="split-control">
            <span>{t.compareSplit}</span>
            <input type="range" min="20" max="80" value={split} onChange={event => setSplit(Number(event.target.value))} />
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
