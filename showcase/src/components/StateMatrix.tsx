import { useI18n } from '../i18n/I18nProvider';

export function StateMatrix() {
  const { t } = useI18n();
  return (
    <section className="section-shell state-section" id="contract" aria-labelledby="states-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">{t.settingsEyebrow}</p>
          <h2 id="states-title">{t.settingsTitle}</h2>
          <p>{t.settingsSummary}</p>
        </div>
      </div>

      <div className="precision-shell material material-main" data-token-demo="concentric system">
        <div className="state-grid">
          <article className="state-card">
            <div className="state-card-heading"><span>{t.controls}</span><small>{t.pointerKeyboard}</small></div>
            <div className="button-matrix">
              <button type="button" className="button button-primary">{t.defaultState}</button>
              <button type="button" className="button button-primary is-hovered">{t.hoverState}</button>
              <button type="button" className="button button-primary is-pressed">{t.pressedState}</button>
              <button type="button" className="button button-primary focus-demo">{t.focusState}</button>
              <button type="button" className="button button-primary" disabled>{t.disabledState}</button>
              <button type="button" className="button button-primary is-loading"><span className="spinner" />{t.loadingState}</button>
            </div>
          </article>

          <article className="state-card">
            <div className="state-card-heading"><span>{t.fields}</span><small>{t.validationRecovery}</small></div>
            <label className="field">
              <span>{t.projectName}</span>
              <input defaultValue="Launch narrative" />
              <small>{t.looksGood}</small>
            </label>
            <label className="field field-error">
              <span>{t.releaseDate}</span>
              <input defaultValue="Before evidence is ready" aria-invalid="true" />
              <small>{t.dateError}</small>
            </label>
            <label className="field">
              <span>{t.workspaceUrl}</span>
              <input defaultValue="studio.example.invalid" disabled />
              <small>{t.managedByOrg}</small>
            </label>
          </article>

          <article className="state-card">
            <div className="state-card-heading"><span>{t.system}</span><small>{t.asyncResilience}</small></div>
            <div className="system-states">
              <div><span className="system-icon is-success">✓</span><p><strong>{t.evidenceVerified}</strong><small>{t.checksCurrent}</small></p></div>
              <div><span className="system-icon is-warning">!</span><p><strong>{t.connectionStale}</strong><small>{t.refreshPublishing}</small></p></div>
              <div><span className="system-icon is-error">×</span><p><strong>{t.uploadInterrupted}</strong><small>{t.draftSafe}</small></p></div>
              <div><span className="system-icon">↺</span><p><strong>{t.recovered}</strong><small>{t.contextRestored}</small></p></div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
