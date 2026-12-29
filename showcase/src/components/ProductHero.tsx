import { useState } from 'react';
import { useI18n } from '../i18n/I18nProvider';
import { TactileSlider, TactileToggle } from './TactileControls';

function ControlGlyph({ kind }: { kind: 'focus' | 'audio' | 'power' }) {
  return (
    <span className="control-glyph" data-kind={kind} aria-hidden="true">
      <i />
      <i />
    </span>
  );
}

export function ProductHero() {
  const { t, language } = useI18n();
  const installUrl = language === 'zh'
    ? 'https://github.com/qiaoxun08/apple-ui-craft-skill/blob/main/README_CN.md#安装技能'
    : 'https://github.com/qiaoxun08/apple-ui-craft-skill#install-the-skill';
  const [volume, setVolume] = useState(68);
  const [brightness, setBrightness] = useState(74);
  const [focus, setFocus] = useState(52);
  const [focusEnabled, setFocusEnabled] = useState(true);
  const [spatialAudio, setSpatialAudio] = useState(true);
  const [lowPower, setLowPower] = useState(false);

  return (
    <section className="hero section-shell" aria-labelledby="hero-title">
      <div className="ambient-field" aria-hidden="true">
        <span className="ambient-orb ambient-orb-primary" />
        <span className="ambient-orb ambient-orb-secondary" />
        <span className="ambient-orb ambient-orb-tertiary" />
        <span className="ambient-noise" />
      </div>

      <div className="hero-copy">
        <p className="eyebrow">{t.heroEyebrow}</p>
        <h1 id="hero-title">
          <span>{t.heroTitleLine1}</span>
          <span>{t.heroTitleLine2}</span>
        </h1>
        <p className="hero-summary">{t.heroSummary}</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#proof">{t.heroPrimaryAction}</a>
          <a className="button button-secondary" href={installUrl}>{t.heroSecondaryAction}</a>
        </div>
        <div className="hero-proof">
          <span>{t.heroProofOne}</span>
          <strong>{t.heroProofTwo}</strong>
          <span>{t.heroProofThree}</span>
        </div>
      </div>

      <div className="control-center material material-main" data-token-demo="spatial material">
        <div className="control-center-header">
          <div>
            <span className="control-kicker">{t.controlCenterStatus}</span>
            <h2>{t.controlCenterTitle}</h2>
          </div>
          <span className="control-status"><i />{t.online}</span>
        </div>

        <div className="control-grid">
          <article className="control-tile control-tile-focus">
            <div className="control-tile-heading">
              <ControlGlyph kind="focus" />
              <div><span>{t.focusMode}</span><strong>{focus}{t.minutes}</strong></div>
            </div>
            <TactileSlider label={t.focusIntensity} value={focus} onChange={setFocus} />
            <TactileToggle label={t.focusMode} checked={focusEnabled} onChange={setFocusEnabled} />
            <div className="focus-meter" aria-hidden="true">
              <i style={{ transform: `scale(${focus / 100})` }} />
              <strong>{focus}%</strong>
            </div>
          </article>

          <article className="control-tile">
            <ControlGlyph kind="audio" />
            <TactileSlider label={t.volume} value={volume} onChange={setVolume} />
            <TactileToggle label={t.spatialAudio} checked={spatialAudio} onChange={setSpatialAudio} />
          </article>

          <article className="control-tile">
            <ControlGlyph kind="power" />
            <TactileSlider label={t.brightness} value={brightness} onChange={setBrightness} />
            <TactileToggle label={t.lowPower} checked={lowPower} onChange={setLowPower} />
          </article>
        </div>

        <div className="control-center-footer">
          <span>{t.theme} · {t.light} / {t.dark}</span>
          <strong>{t.heroProofThree}</strong>
        </div>
      </div>
    </section>
  );
}
