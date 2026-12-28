export function StateMatrix() {
  return (
    <section className="section-shell state-section" id="contract" aria-labelledby="states-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Complete state system</p>
          <h2 id="states-title">Premium is what happens outside the default.</h2>
          <p>Every state keeps hierarchy, feedback, and recovery visible without moving the surrounding interface.</p>
        </div>
      </div>

      <div className="state-grid">
        <article className="state-card" data-token-demo="control states">
          <div className="state-card-heading"><span>Controls</span><small>Pointer + keyboard</small></div>
          <div className="button-matrix">
            <button type="button" className="button button-primary">Default</button>
            <button type="button" className="button button-primary is-hovered">Hover</button>
            <button type="button" className="button button-primary is-pressed">Pressed</button>
            <button type="button" className="button button-primary focus-demo">Focus</button>
            <button type="button" className="button button-primary" disabled>Disabled</button>
            <button type="button" className="button button-primary is-loading"><span className="spinner" />Loading</button>
          </div>
        </article>

        <article className="state-card" data-token-demo="form states">
          <div className="state-card-heading"><span>Fields</span><small>Validation + recovery</small></div>
          <label className="field">
            <span>Project name</span>
            <input defaultValue="Launch narrative" />
            <small>Looks good.</small>
          </label>
          <label className="field field-error">
            <span>Release date</span>
            <input defaultValue="Before evidence is ready" aria-invalid="true" />
            <small>Choose a date after verification is complete.</small>
          </label>
          <label className="field">
            <span>Workspace URL</span>
            <input defaultValue="aster.example.invalid" disabled />
            <small>Managed by your organization.</small>
          </label>
        </article>

        <article className="state-card" data-token-demo="asynchronous states">
          <div className="state-card-heading"><span>System</span><small>Async + resilience</small></div>
          <div className="system-states">
            <div><span className="system-icon is-success">✓</span><p><strong>Evidence verified</strong><small>All checks are current.</small></p></div>
            <div><span className="system-icon is-warning">!</span><p><strong>Connection is stale</strong><small>Refresh before publishing.</small></p></div>
            <div><span className="system-icon is-error">×</span><p><strong>Upload interrupted</strong><small>Your draft is safe. Retry when ready.</small></p></div>
            <div><span className="system-icon">↺</span><p><strong>Recovered</strong><small>The previous context is restored.</small></p></div>
          </div>
        </article>
      </div>
    </section>
  );
}
