import { useI18n } from '../i18n/I18nProvider';
import type { ScenarioId } from '../types';

export function ScenarioContent({ scenario }: { scenario: ScenarioId }) {
  const { t } = useI18n();

  if (scenario === 'trust') {
    return (
      <div className="scenario-content trust-scenario">
        <div className="scenario-heading">
          <div><span>{t.workspaceAccess}</span><h3>{t.trustHeading}</h3></div>
          <span className="secure-badge">{t.privateBadge}</span>
        </div>
        <label className="field">
          <span>{t.emailLabel}</span>
          <input type="email" defaultValue="alex@example.invalid" />
          <small>{t.emailHint}</small>
        </label>
        <fieldset>
          <legend>{t.accessLevel}</legend>
          <div className="access-options">
            <button type="button" className="is-selected">{t.canEdit}</button>
            <button type="button">{t.canComment}</button>
            <button type="button">{t.viewOnly}</button>
          </div>
        </fieldset>
        <div className="scenario-actions">
          <button type="button" className="button button-secondary">{t.cancel}</button>
          <button type="button" className="button button-primary">{t.sendInvitation}</button>
        </div>
      </div>
    );
  }

  if (scenario === 'motion') {
    return (
      <div className="scenario-content motion-scenario">
        <div className="scenario-heading">
          <div><span>{t.motionEyebrow}</span><h3>{t.motionHeading}</h3></div>
          <span className="status-pill">{t.stability}</span>
        </div>
        <div className="motion-track" aria-hidden="true">
          <span className="motion-orbit" />
          <i /><i /><i /><i /><i />
        </div>
        <div className="motion-dock">
          <button type="button">{t.home}</button>
          <button type="button" className="is-active">{t.focus}</button>
          <button type="button">{t.library}</button>
          <button type="button">{t.settings}</button>
        </div>
        <div className="motion-metrics">
          <span><small>{t.input}</small><strong>{t.immediate}</strong></span>
          <span><small>{t.interruption}</small><strong>{t.safe}</strong></span>
          <span><small>{t.reducedMotion}</small><strong>{t.clear}</strong></span>
        </div>
      </div>
    );
  }

  return (
    <div className="scenario-content command-scenario">
      <div className="scenario-heading">
        <div><span>{t.commandEyebrow}</span><h3>{t.commandTitle}</h3></div>
        <button type="button" className="button button-primary">{t.commandNewTask}</button>
      </div>
      <div className="command-metrics">
        <article><span>{t.openLoops}</span><strong>04</strong><small>{t.twoNeedAttention}</small></article>
        <article><span>{t.focusTime}</span><strong>3.8h</strong><small>{t.onTrackToday}</small></article>
        <article><span>{t.confidence}</span><strong>92%</strong><small>{t.evidenceCurrent}</small></article>
      </div>
      <div className="command-list">
        <div><span className="priority-mark" /><strong>{t.clarifyStory}</strong><small>{t.today}</small><button type="button">{t.open}</button></div>
        <div><span className="priority-mark" /><strong>{t.reviewStates}</strong><small>{t.today}</small><button type="button">{t.open}</button></div>
        <div><span className="priority-mark" /><strong>{t.prepareEvidence}</strong><small>{t.tomorrow}</small><button type="button">{t.open}</button></div>
      </div>
    </div>
  );
}
