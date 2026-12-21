import {
  AppstoreOutlined,
  ArrowRightOutlined,
  BgColorsOutlined,
  CheckCircleOutlined,
  ExperimentOutlined,
  LayoutOutlined,
  SafetyCertificateOutlined,
  ThunderboltOutlined,
} from '@ant-design/icons';
import {
  Badge,
  Button,
  DecisionRow,
  GlassPanel,
  HarnessAvatar,
  MetricCard,
  Monogram,
  PageHeader,
  ProgressRing,
  StatusPill,
} from '@xaylpq/ui-kit';
import { t } from '../l10n';

const pillars = [
  {
    no: '01',
    icon: <BgColorsOutlined />,
    title: 'Liquid glass',
    copy: t('ref.overview.pillar.glass.copy'),
  },
  {
    no: '02',
    icon: <ThunderboltOutlined />,
    title: 'Theme engine',
    copy: t('ref.overview.pillar.theme.copy'),
  },
  {
    no: '03',
    icon: <LayoutOutlined />,
    title: 'Ant Design layout',
    copy: t('ref.overview.pillar.layout.copy'),
  },
  {
    no: '04',
    icon: <SafetyCertificateOutlined />,
    title: t('ref.overview.pillar.source.title'),
    copy: t('ref.overview.pillar.source.copy'),
  },
];

const sources = [
  {
    code: 'AT',
    name: 'Atlas',
    color: '#128b70',
    soft: 'rgba(18, 139, 112, 0.12)',
    where: 'web/src/shared/ui · tokens.css',
    items: [t('ref.overview.source.atlas.themeProviders'), 'Button, Card, Panel, Alert', t('ref.overview.source.atlas.fields'), t('ref.overview.source.atlas.semanticTokens')],
  },
  {
    code: 'AP',
    name: 'Atlas Personal',
    color: '#5b5ce6',
    soft: 'rgba(91, 92, 230, 0.12)',
    where: 'libs/design-system · libs/ui',
    items: [t('ref.overview.source.atlasPersonal.publicApi'), t('ref.overview.source.atlasPersonal.controls'), t('ref.overview.source.atlasPersonal.motion'), t('ref.overview.source.atlasPersonal.stateTokens')],
  },
  {
    code: 'DK',
    name: 'Devkit prototype',
    color: '#d16a2e',
    soft: 'rgba(209, 106, 46, 0.12)',
    where: 'prototypes/devkit-web-console',
    items: ['Monogram, HarnessAvatar', 'MetricCard, ProgressRing', 'DecisionRow, GateChecklist', 'EvidenceTile, Checklist'],
  },
];

export function Overview({ navigate }: { navigate: (path: string) => void }) {
  return (
    <>
      <PageHeader
        eyebrow="Devkit shared UI · v0.1"
        title={t('ref.overview.header.title')}
        description={t('ref.overview.header.description')}
        actions={
          <>
            <Button variant="glass" icon={<BgColorsOutlined />} onClick={() => navigate('/theme')}>{t('ref.common.themeAndBackground')}</Button>
            <Button variant="primary" icon={<AppstoreOutlined />} iconAfter={<ArrowRightOutlined />} onClick={() => navigate('/components')}>{t('ref.overview.header.openComponents')}</Button>
          </>
        }
      />

      <section className="ov-hero">
        <GlassPanel tone="strong" padding="lg" className="ov-hero-copy">
          <div className="ov-kicker-row">
            <Badge tone="info" dot>v0.1 · liquid glass</Badge>
            <span>React 19 · TypeScript · Ant Design 6.7</span>
          </div>
          <h2>{t('ref.overview.hero.title')}<br /><em>{t('ref.overview.hero.titleAccent')}</em></h2>
          <p>
            {t('ref.overview.hero.lead')}
          </p>
          <div className="ov-hero-actions">
            <Button variant="primary" onClick={() => navigate('/foundations')} iconAfter={<ArrowRightOutlined />}>{t('ref.overview.hero.exploreFoundations')}</Button>
            <Button variant="ghost" onClick={() => navigate('/layout')}>{t('ref.overview.hero.layoutTools')}</Button>
          </div>
          <div className="ov-hero-stats">
            <div><strong>20+</strong><span>{t('ref.overview.hero.statComponents')}</span></div>
            <div><strong>12</strong><span>{t('ref.overview.hero.statLayoutTools')}</span></div>
            <div><strong>6</strong><span>{t('ref.overview.hero.statBackgrounds')}</span></div>
          </div>
        </GlassPanel>

        <div className="ov-hero-stage">
          <GlassPanel tone="dark" padding="lg" className="ov-material">
            <div className="ov-material-top">
              <div>
                <div className="dk-eyebrow">{t('ref.overview.material.eyebrow')}</div>
                <h3>{t('ref.overview.material.titleLine1')}<br />{t('ref.overview.material.titleLine2')}</h3>
              </div>
              <Badge tone="teal" dot>liquid glass</Badge>
            </div>
            <div className="ov-orb-wrap" aria-hidden="true">
              <span className="ov-orb-ring ov-orb-ring-one" />
              <span className="ov-orb-ring ov-orb-ring-two" />
              <span className="ov-orb" />
              <span className="ov-orb-spec" />
            </div>
            <p>{t('ref.overview.material.body')}</p>
            <div className="ov-material-tags"><span>backdrop blur</span><span>saturate</span><span>specular edge</span></div>
          </GlassPanel>

          <GlassPanel tone="strong" padding="sm" className="ov-float-card ov-float-one">
            <div className="ov-mini-label">{t('ref.overview.material.coverageLabel')}</div>
            <div className="ov-mini-ring-row">
              <ProgressRing value={94} size={54} stroke={5} />
              <div><strong>94%</strong><span>{t('ref.overview.material.coverageCaption')}</span></div>
            </div>
          </GlassPanel>

          <GlassPanel tone="strong" padding="sm" className="ov-float-card ov-float-two">
            <div className="ov-mini-top"><span className="ov-live-dot" /> {t('ref.overview.material.releaseReady')}</div>
            <strong>{t('ref.overview.material.ticketTitle')}</strong>
            <small>{t('ref.overview.material.ticketMeta')}</small>
            <div className="ov-mini-status"><StatusPill tone="teal">Release</StatusPill><HarnessAvatar kind="dsh" size={21} /></div>
          </GlassPanel>
        </div>
      </section>

      <section className="ov-pillars">
        {pillars.map((pillar) => (
          <GlassPanel key={pillar.no} padding="md" className="ov-pillar">
            <div className="ov-pillar-top"><span className="ov-pillar-icon">{pillar.icon}</span><span className="ov-pillar-no">{pillar.no}</span></div>
            <h3>{pillar.title}</h3>
            <p>{pillar.copy}</p>
          </GlassPanel>
        ))}
      </section>

      <section className="ov-section">
        <div className="ov-section-head">
          <div>
            <div className="dk-eyebrow">{t('ref.overview.includes.eyebrow')}</div>
            <h2>{t('ref.overview.includes.title')}</h2>
          </div>
          <span className="ov-section-note">{t('ref.overview.includes.notePackage')} <code>@xaylpq/ui-kit</code> · {t('ref.overview.includes.noteStyles')} <code>styles.css</code></span>
        </div>
        <div className="ov-includes">
          <GlassPanel padding="md" className="ov-include">
            <div className="ov-include-icon ov-include-violet"><BgColorsOutlined /></div>
            <div className="ov-include-copy">
              <h3>{t('ref.overview.includes.foundations.title')}</h3>
              <p>{t('ref.overview.includes.foundations.body')}</p>
              <button className="ov-text-link" onClick={() => navigate('/foundations')}>{t('ref.overview.includes.foundations.link')} <ArrowRightOutlined /></button>
            </div>
          </GlassPanel>
          <GlassPanel padding="md" className="ov-include">
            <div className="ov-include-icon ov-include-green"><AppstoreOutlined /></div>
            <div className="ov-include-copy">
              <h3>{t('ref.overview.includes.components.title')}</h3>
              <p>{t('ref.overview.includes.components.body')}</p>
              <button className="ov-text-link" onClick={() => navigate('/components')}>{t('ref.overview.includes.components.link')} <ArrowRightOutlined /></button>
            </div>
          </GlassPanel>
          <GlassPanel padding="md" className="ov-include">
            <div className="ov-include-icon ov-include-orange"><LayoutOutlined /></div>
            <div className="ov-include-copy">
              <h3>Layout · Ant Design</h3>
              <p>{t('ref.overview.includes.layout.body')}</p>
              <button className="ov-text-link" onClick={() => navigate('/layout')}>{t('ref.overview.includes.layout.link')} <ArrowRightOutlined /></button>
            </div>
          </GlassPanel>
        </div>
      </section>

      <section className="ov-section">
        <div className="ov-section-head">
          <div>
            <div className="dk-eyebrow">{t('ref.overview.origins.eyebrow')}</div>
            <h2>{t('ref.overview.origins.title')}</h2>
          </div>
          <span className="ov-section-note">{t('ref.overview.origins.note')}</span>
        </div>
        <div className="ov-sources">
          {sources.map((source) => (
            <GlassPanel key={source.code} padding="md" className="ov-source">
              <div className="ov-source-top">
                <Monogram code={source.code} color={source.color} soft={source.soft} size={42} />
                <div><h3>{source.name}</h3><span>{source.where}</span></div>
              </div>
              <ul>
                {source.items.map((item) => <li key={item}><CheckCircleOutlined /> {item}</li>)}
              </ul>
            </GlassPanel>
          ))}
        </div>
      </section>

      <GlassPanel tone="dark" padding="lg" className="ov-closing">
        <div>
          <div className="dk-eyebrow">{t('ref.overview.closing.eyebrow')}</div>
          <h2>{t('ref.overview.closing.titleLine1')}<br />{t('ref.overview.closing.titleLine2')}</h2>
        </div>
        <div className="ov-closing-right">
          <p>{t('ref.overview.closing.body')}</p>
          <Button variant="glass" icon={<ExperimentOutlined />} onClick={() => navigate('/theme')}>{t('ref.overview.closing.action')}</Button>
        </div>
      </GlassPanel>

      <div className="ov-demo-row">
        <MetricCard label={t('ref.overview.demo.metricLabel')} value="10" caption={t('ref.overview.demo.metricCaption')} icon={<AppstoreOutlined />} spark={[3, 5, 4, 6, 5, 8, 7, 10]} tone="violet" />
        <GlassPanel padding="sm" className="ov-demo-decision">
          <DecisionRow
            kind="release"
            meta="Atlas Personal · PR #48 · CI 4/4"
            title={t('ref.overview.demo.ticketTitle')}
            description={t('ref.overview.demo.ticketDescription')}
            actions={<Button variant="success" size="sm">{t('ref.common.approve')}</Button>}
          />
        </GlassPanel>
      </div>
    </>
  );
}
