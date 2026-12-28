import { useI18n } from '../i18n/I18nProvider';

export function MaterialLab() {
  const { t } = useI18n();
  return (
    <section className="section-shell material-section" id="materials" aria-labelledby="materials-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">{t.materialEyebrow}</p>
          <h2 id="materials-title">{t.materialTitle}</h2>
          <p>{t.materialSummary}</p>
        </div>
      </div>

      <div className="material-canvas material material-main">
        <span className="material-canvas-light" aria-hidden="true" />
        <span className="material-noise" aria-hidden="true" />
        <article className="material-sample material-sample-floating" data-token-demo="floating glass">
          <span className="material-index">01</span>
          <h3>{t.floatingPanel}</h3>
          <p>{t.floatingPanelCopy}</p>
          <div className="material-mini-control"><i /><i /><i /></div>
        </article>
        <article className="material-sample material-sample-recessed" data-token-demo="concentric recess">
          <span className="material-index">02</span>
          <h3>{t.recessedWell}</h3>
          <p>{t.recessedWellCopy}</p>
          <div className="material-well"><span /><span /><span /></div>
        </article>
        <article className="material-sample material-sample-specular" data-token-demo="specular edge">
          <span className="material-index">03</span>
          <h3>{t.specularSurface}</h3>
          <p>{t.specularSurfaceCopy}</p>
          <div className="material-specular-line" aria-hidden="true" />
        </article>
      </div>
    </section>
  );
}
