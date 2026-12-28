function Mark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <span />
      <span />
    </span>
  );
}

export function ProductHero() {
  return (
    <section className="hero section-shell" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow">Design engineering, made executable</p>
        <h1 id="hero-title">Precision you can see.<br />Rules you can run.</h1>
        <p className="hero-summary">
          Apple UI Craft turns visual judgment into a token contract, complete
          state system, original motion model, and an audit that proves the work.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#proof">Explore the proof</a>
          <a className="button button-secondary" href="#contract">View the contract</a>
        </div>
        <div className="hero-proof" data-token-demo="semantic hierarchy">
          <span>Product-first Showcase</span>
          <strong>Zero-error formal audit</strong>
          <span>Light + Dark</span>
        </div>
      </div>

      <div className="product-window" data-token-demo="surface hierarchy">
        <div className="product-sidebar">
          <div className="product-brand"><Mark /><strong>Aster</strong></div>
          <nav aria-label="Product preview navigation">
            <button type="button" className="product-nav is-active">Overview</button>
            <button type="button" className="product-nav">Projects</button>
            <button type="button" className="product-nav">Signals</button>
            <button type="button" className="product-nav">Library</button>
          </nav>
          <div className="sidebar-note">
            <span className="status-dot" />
            <div><strong>Systems calm</strong><small>All checks current</small></div>
          </div>
        </div>

        <div className="product-main">
          <header className="product-topbar">
            <div><span className="product-kicker">Monday, 09:42</span><h2>Daily brief</h2></div>
            <button type="button" className="icon-button" aria-label="Search">
              <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6" /><path d="m16 16 4 4" /></svg>
            </button>
          </header>

          <div className="product-grid">
            <article className="focus-card" data-token-demo="focal surface">
              <div className="card-heading"><span>Focus block</span><strong>92 min</strong></div>
              <h3>Shape the launch narrative</h3>
              <p>One clear story, three proof points, no decorative noise.</p>
              <div className="focus-progress"><span /></div>
              <div className="focus-footer"><span>Deep work</span><strong>68%</strong></div>
            </article>

            <article className="metric-card" data-token-demo="metric surface">
              <span>Momentum</span>
              <strong>8.4</strong>
              <small>+12% this week</small>
              <div className="spark-bars" aria-hidden="true"><i /><i /><i /><i /><i /><i /></div>
            </article>

            <article className="agenda-card">
              <div className="card-heading"><span>Next up</span><button type="button">View day</button></div>
              <ol className="agenda-list">
                <li><time>10:30</time><span><strong>Design review</strong><small>Product language</small></span></li>
                <li><time>13:00</time><span><strong>Prototype pass</strong><small>Motion continuity</small></span></li>
                <li><time>15:30</time><span><strong>Release check</strong><small>Evidence and risk</small></span></li>
              </ol>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
