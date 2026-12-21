import {
  AppstoreOutlined,
  CheckCircleOutlined,
  ExperimentOutlined,
  RocketOutlined,
  ThunderboltOutlined,
} from '@ant-design/icons';
import {
  Alert,
  Badge,
  Button,
  DecisionRow,
  GateChecklist,
  GlassPanel,
  MetricCard,
  PageHeader,
  ProgressRing,
  StatusPill,
  ThemeStudio,
  useTheme,
} from '@xaylpq/ui-kit';
import { t } from '../l10n';

const codeSample = [
  "import { ThemeProvider, ThemeBackdrop } from '@xaylpq/ui-kit';",
  "import '@xaylpq/ui-kit/styles.css';",
  '',
  '<ThemeProvider>',
  '  <ThemeBackdrop />',
  '  <App />',
  '</ThemeProvider>',
].join('\n');

export function ThemeLab() {
  const { prefs, resolved } = useTheme();
  return (
    <>
      <PageHeader
        eyebrow={t('ref.common.themeAndBackground')}
        title={t('ref.theme.header.title')}
        description={t('ref.theme.header.description')}
        actions={<><Badge tone="teal" dot>{resolved} theme</Badge><Badge tone="info">opacity {prefs.opacity}%</Badge></>}
      />

      <div className="theme-lab-grid">
        <GlassPanel tone="strong" padding="md" className="theme-lab-controls">
          <div className="theme-lab-panel-head">
            <span className="theme-lab-panel-icon"><ExperimentOutlined /></span>
            <div><div className="dk-eyebrow">Theme Studio</div><h2>{t('ref.theme.studio.title')}</h2></div>
          </div>
          <ThemeStudio />
        </GlassPanel>

        <div className="theme-lab-preview-col">
          <GlassPanel tone="strong" padding="md" className="theme-preview-panel">
            <div className="theme-preview-head">
              <div><Badge tone="ok" dot>{t('ref.theme.preview.live')}</Badge><span className="theme-preview-mode">{resolved === 'dark' ? t('ref.theme.preview.darkTheme') : t('ref.theme.preview.lightTheme')} · {prefs.background}</span></div>
              <span className="theme-preview-dot-row"><i /><i /><i /></span>
            </div>
            <div className="theme-preview-inner">
              <div className="theme-preview-topbar">
                <div><span className="theme-preview-mark">d</span><strong>{t('ref.theme.preview.desktop')}</strong></div>
                <span className="theme-preview-search">{t('ref.theme.preview.searchPlaceholder')}</span>
                <span className="theme-preview-avatar">{t('ref.theme.preview.avatarInitial')}</span>
              </div>
              <div className="theme-preview-metrics">
                <MetricCard label={t('ref.theme.preview.metricInProgress')} value="10" caption={t('ref.theme.preview.metricInProgressCaption')} icon={<AppstoreOutlined />} tone="violet" spark={[3, 5, 4, 6, 5, 8, 7, 10]} />
                <MetricCard label={t('ref.theme.preview.metricPending')} value="3" caption={t('ref.theme.preview.metricPendingCaption')} icon={<CheckCircleOutlined />} tone="amber" />
                <MetricCard label={t('ref.theme.preview.metricCoverage')} value="88" suffix="%" caption={t('ref.theme.preview.metricCoverageCaption')} icon={<ThunderboltOutlined />} tone="blue" spark={[6, 7, 6, 8, 7, 9, 8, 9]} />
              </div>
              <GlassPanel tone="default" padding="sm" className="theme-preview-decision">
                <div className="theme-preview-section-head"><div><div className="dk-eyebrow">{t('ref.theme.preview.onlyYourDecisions')}</div><h3>{t('ref.theme.preview.awaitingAnswer')}</h3></div><span>3</span></div>
                <DecisionRow
                  kind="release"
                  meta={t('ref.theme.preview.releaseMeta')}
                  title={t('ref.theme.preview.releaseTitle')}
                  description={t('ref.theme.preview.releaseDescription')}
                  actions={<Button variant="success" size="sm">{t('ref.common.approve')}</Button>}
                />
                <DecisionRow
                  kind="ticket"
                  meta={t('ref.theme.preview.ticketMeta')}
                  title={t('ref.theme.preview.ticketTitle')}
                  description={t('ref.theme.preview.ticketDescription')}
                  actions={<Button variant="glass" size="sm">{t('ref.common.open')}</Button>}
                />
              </GlassPanel>
              <div className="theme-preview-bottom">
                <GlassPanel tone="default" padding="sm" className="theme-preview-gate-mini">
                  <GateChecklist
                    eyebrow={t('ref.theme.preview.gateEyebrow')}
                    title={t('ref.theme.preview.gateTitle')}
                    items={[
                      { label: t('ref.theme.preview.gateReviewerLabel'), detail: t('ref.theme.preview.gateReviewerDetail'), state: 'ok' },
                      { label: t('ref.theme.preview.gateCiLabel'), detail: 'head a83f2c4', state: 'ok' },
                      { label: t('ref.theme.preview.gateApprovalLabel'), detail: t('ref.theme.preview.gateApprovalDetail'), state: 'wait' },
                    ]}
                  />
                </GlassPanel>
                <div className="theme-preview-side-stack">
                  <GlassPanel tone="default" padding="sm" className="theme-preview-progress">
                    <ProgressRing value={94} size={58} stroke={5} />
                    <div><strong>{t('ref.theme.preview.progressTitle')}</strong><span>{t('ref.theme.preview.progressCaption')}</span></div>
                  </GlassPanel>
                  <GlassPanel tone="dark" padding="sm" className="theme-preview-note">
                    <RocketOutlined />
                    <div><strong>{t('ref.theme.preview.releaseReadyTitle')}</strong><span>{t('ref.theme.preview.releaseReadyBody')}</span></div>
                    <StatusPill tone="teal">Release</StatusPill>
                  </GlassPanel>
                </div>
              </div>
            </div>
          </GlassPanel>
        </div>
      </div>

      <div className="theme-lab-notes">
        <GlassPanel padding="md">
          <div className="dk-eyebrow">{t('ref.theme.notes.eyebrow')}</div>
          <h3 className="theme-lab-note-title">{t('ref.theme.notes.title')}</h3>
          <div className="theme-bg-list">
            <span><i className="theme-bg-dot theme-bg-dot-aurora" /> {t('ref.theme.notes.bg.aurora')}</span>
            <span><i className="theme-bg-dot theme-bg-dot-lagoon" /> {t('ref.theme.notes.bg.lagoon')}</span>
            <span><i className="theme-bg-dot theme-bg-dot-dusk" /> {t('ref.theme.notes.bg.dusk')}</span>
            <span><i className="theme-bg-dot theme-bg-dot-paper" /> {t('ref.theme.notes.bg.paper')}</span>
            <span><i className="theme-bg-dot theme-bg-dot-photo" /> {t('ref.theme.notes.bg.photo')}</span>
            <span><i className="theme-bg-dot theme-bg-dot-none" /> {t('ref.theme.notes.bg.none')}</span>
          </div>
          <p className="theme-lab-note-copy">{t('ref.theme.notes.body')}</p>
        </GlassPanel>
        <GlassPanel padding="md" tone="dark" className="theme-lab-code-card">
          <div className="dk-eyebrow">{t('ref.theme.code.eyebrow')}</div>
          <pre><code>{codeSample}</code></pre>
          <div className="theme-lab-code-foot"><CheckCircleOutlined /> {t('ref.theme.code.footPrefix')} <code>devkit.uikit.theme.v1</code></div>
        </GlassPanel>
      </div>
      <Alert tone="info" title={t('ref.theme.tokensAlert.title')}>
        {t('ref.theme.tokensAlert.bodyLead')} <code>--dk-blur</code>, <code>--dk-opacity</code>{t('ref.theme.tokensAlert.bodyDerivativeSuffix')} <code>--dk-radius</code>, <code>--dk-accent</code> {t('ref.theme.tokensAlert.bodyMid')} <code>ConfigProvider</code>.
      </Alert>
    </>
  );
}
