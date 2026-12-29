import { useState } from 'react';
import auditSummary from '../generated/audit-summary.json';
import { scenarioIds } from '../data';
import { useI18n } from '../i18n/I18nProvider';
import { Reveal } from './Reveal';
import type { MotionMode, ScenarioId } from '../types';
import { AfterFixture } from './AfterFixture';
import { BeforeFixture } from './before-fixtures/BeforeFixture';

export function Comparator({ motion, capture }: { motion: MotionMode; capture: boolean }) {
  const { t } = useI18n();
  const [scenario, setScenario] = useState<ScenarioId>('command');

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
      summary: t.trustSummary,
      annotations: [t.annotationFour, t.annotationFive, t.annotationSix],
    },
    motion: {
      eyebrow: t.motionEyebrow,
      title: t.motionTitle,
      summary: t.motionSummary,
      annotations: [t.annotationSeven, t.annotationEight, t.annotationNine],
    },
  };
  const activeScenario = scenarioContent[scenario];

  return (
    <section className="section-shell comparator-section" id="proof" aria-labelledby="proof-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">{t.comparatorEyebrow}</p>
          <h2 id="proof-title">{t.comparatorTitle}</h2>
        </div>
        <div className="audit-badge">
          <span>{t.auditLabel}</span>
          <strong>{auditSummary.before.total}</strong>
          <span aria-hidden="true">→</span>
          <strong>{auditSummary.after.total}</strong>
        </div>
      </div>

      <Reveal
        motion={motion}
        capture={capture}
        before={<BeforeFixture scenario={scenario} />}
        after={<AfterFixture scenario={scenario} />}
      >
        <div className="scenario-tabs" role="group" aria-label={t.comparatorEyebrow}>
          {scenarioIds.map(id => (
            <button key={id} type="button" aria-pressed={scenario === id} onClick={() => setScenario(id)}>
              {scenarioLabels[id]}
            </button>
          ))}
        </div>
      </Reveal>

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
