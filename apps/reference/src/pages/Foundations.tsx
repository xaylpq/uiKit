import { BgColorsOutlined, CheckOutlined, ClockCircleOutlined } from '@ant-design/icons';
import {
  ACCENT_PRESETS,
  Alert,
  Badge,
  Button,
  GLASS_PRESETS,
  GlassPanel,
  PageHeader,
  ProgressRing,
  StatusPill,
  useTheme,
} from '@xaylpq/ui-kit';
import { t } from '../l10n';

export function Foundations() {
  const { prefs, setPrefs } = useTheme();
  return (
    <>
      <PageHeader
        eyebrow={t('ref.foundations.header.eyebrow')}
        title={t('ref.foundations.header.title')}
        description={t('ref.foundations.header.description')}
        actions={<Badge tone="info" dot>{prefs.mode} · {prefs.background}</Badge>}
      />

      <div className="found-grid-two">
        <GlassPanel padding="md" className="found-card">
          <div className="dk-eyebrow">{t('ref.foundations.accent.eyebrow')}</div>
          <h2 className="found-title">{t('ref.foundations.accent.title')}</h2>
          <p className="found-lead">{t('ref.foundations.accent.lead')}</p>
          <div className="found-swatches">
            {ACCENT_PRESETS.map((color) => (
              <button
                key={color}
                className={`found-swatch ${prefs.accent.toLowerCase() === color ? 'is-active' : ''}`}
                onClick={() => setPrefs({ ...prefs, accent: color })}
                aria-label={t('ref.foundations.accent.swatchAria', { color })}
              >
                <span style={{ background: color }} />
                <small>{color}</small>
              </button>
            ))}
          </div>
          <div className="found-accent-demo">
            <Button variant="primary">{t('ref.foundations.accent.primaryAction')}</Button>
            <Button variant="glass">{t('ref.foundations.accent.glassButton')}</Button>
            <StatusPill tone="info" dot>{t('ref.foundations.accent.inProgress')}</StatusPill>
          </div>
        </GlassPanel>

        <GlassPanel padding="md" className="found-card">
          <div className="dk-eyebrow">{t('ref.foundations.semantics.eyebrow')}</div>
          <h2 className="found-title">{t('ref.foundations.semantics.title')}</h2>
          <p className="found-lead">{t('ref.foundations.semantics.lead')}</p>
          <div className="found-tones">
            <StatusPill tone="ok">{t('ref.foundations.semantics.confirmed')}</StatusPill>
            <StatusPill tone="warn">{t('ref.foundations.semantics.pending')}</StatusPill>
            <StatusPill tone="danger">{t('ref.foundations.semantics.needsFixes')}</StatusPill>
            <StatusPill tone="info">Research</StatusPill>
            <StatusPill tone="violet">Inbox</StatusPill>
            <StatusPill tone="teal">Release</StatusPill>
            <StatusPill tone="neutral">Backlog</StatusPill>
          </div>
          <div className="found-alert-stack">
            <Alert tone="ok" title={t('ref.foundations.semantics.evidenceTitle')}>{t('ref.foundations.semantics.evidenceBody')}</Alert>
            <Alert tone="warn" title={t('ref.foundations.semantics.decisionTitle')}>{t('ref.foundations.semantics.decisionBody')}</Alert>
          </div>
        </GlassPanel>
      </div>

      <section className="found-section">
        <div className="ov-section-head">
          <div>
            <div className="dk-eyebrow">Liquid glass</div>
            <h2>{t('ref.foundations.glass.title')}</h2>
          </div>
          <span className="ov-section-note">{t('ref.foundations.glass.note')}</span>
        </div>
        <div className="found-glass-demo">
          <div className="found-glass-scene" aria-hidden="true"><i /><i /><i /><i /><span>{t('ref.foundations.glass.sceneLabel')}</span></div>
          <div className="found-glass-cards">
            {GLASS_PRESETS.map((preset) => {
              const active = prefs.opacity === preset.opacity && prefs.blur === preset.blur && prefs.saturation === preset.saturation;
              return (
                <button
                  key={preset.label}
                  className={`found-glass-option ${active ? 'is-active' : ''}`}
                  onClick={() => setPrefs({ ...prefs, opacity: preset.opacity, blur: preset.blur, saturation: preset.saturation })}
                >
                  <span className={`found-glass-sample found-glass-${preset.opacity}`}><BgColorsOutlined /></span>
                  <span><strong>{preset.label}</strong><small>{preset.opacity}% · blur {preset.blur}px · sat {preset.saturation}%</small></span>
                  {active && <CheckOutlined />}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <div className="found-grid-two found-grid-lower">
        <GlassPanel padding="md" className="found-card">
          <div className="dk-eyebrow">{t('ref.foundations.type.eyebrow')}</div>
          <h2 className="found-title">{t('ref.foundations.type.title')}</h2>
          <div className="found-type">
            <div><span>Display · 46 / 0.68</span><strong>{t('ref.foundations.type.displaySample')}</strong></div>
            <div><span>Heading · 23 / 0.67</span><h3>{t('ref.foundations.type.headingSample')}</h3></div>
            <div><span>Body · 13 / 1.6</span><p>{t('ref.foundations.type.bodySample')}</p></div>
            <div><span>Label · 10 / uppercase</span><b className="found-label-example">{t('ref.foundations.type.labelSample')}</b></div>
          </div>
          <div className="found-font-stack"><span>--dk-font</span><code>Onest Variable · self-hosted woff2 · system-ui</code></div>
        </GlassPanel>

        <GlassPanel padding="md" className="found-card">
          <div className="dk-eyebrow">{t('ref.foundations.motion.eyebrow')}</div>
          <h2 className="found-title">{t('ref.foundations.motion.title')}</h2>
          <p className="found-lead">{t('ref.foundations.motion.lead')}</p>
          <div className="found-radius-row">
            <button onClick={() => setPrefs({ ...prefs, radius: 12 })} className={prefs.radius === 12 ? 'is-active' : ''}>12</button>
            <button onClick={() => setPrefs({ ...prefs, radius: 22 })} className={prefs.radius === 22 ? 'is-active' : ''}>22</button>
            <button onClick={() => setPrefs({ ...prefs, radius: 30 })} className={prefs.radius === 30 ? 'is-active' : ''}>30</button>
          </div>
          <div className="found-motion-row">
            <div className="found-motion-demo"><ProgressRing value={64} size={62} stroke={5}><strong>64<small>%</small></strong></ProgressRing><div><strong>{t('ref.foundations.motion.progressLabel')}</strong><span>{t('ref.foundations.motion.progressCaption')}</span></div></div>
            <div className="found-motion-demo"><span className="found-pulse"><i /><i /></span><div><strong>{t('ref.foundations.motion.statusLabel')}</strong><span>{t('ref.foundations.motion.statusCaption')}</span></div></div>
            <div className="found-motion-demo"><ClockCircleOutlined /><div><strong>{t('ref.foundations.motion.duration')}</strong><span>cubic-bezier(.2, .8, .2, 1)</span></div></div>
          </div>
          <Alert tone="info" title={t('ref.foundations.motion.a11yTitle')}>{t('ref.foundations.motion.a11yBody')}</Alert>
        </GlassPanel>
      </div>
    </>
  );
}
