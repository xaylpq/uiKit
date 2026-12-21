import { useRef, useState } from 'react';
import {
  AlignCenterOutlined,
  ArrowLeftOutlined,
  ArrowRightOutlined,
  CheckOutlined,
  QuestionCircleOutlined,
  SearchOutlined,
} from '@ant-design/icons';
import {
  Affix,
  Anchor,
  Breadcrumb,
  Button as AntButton,
  Col,
  Divider,
  Flex,
  FloatButton,
  Input,
  Layout,
  Masonry,
  Row,
  Segmented,
  Slider,
  Space,
  Splitter,
  Watermark,
} from 'antd';
import type { FlexProps } from '@xaylpq/ui-kit';
import {
  Badge,
  Button,
  GlassPanel,
  HarnessAvatar,
  Monogram,
  PageHeader,
  StatusPill,
  useTheme,
} from '@xaylpq/ui-kit';
import { t } from '../l10n';

const { Header, Sider, Content, Footer } = Layout;

const exportedLayout = [
  'Layout', 'Row / Col', 'Flex', 'Space', 'Splitter', 'Divider',
  'Affix', 'Anchor', 'Breadcrumb', 'FloatButton', 'Masonry', 'Watermark',
];

export function LayoutLab({ navigate }: { navigate: (path: string) => void }) {
  const { resolved } = useTheme();
  const [collapsed, setCollapsed] = useState(false);
  const [flexVertical, setFlexVertical] = useState(false);
  const [flexJustify, setFlexJustify] = useState<FlexProps['justify']>('space-between');
  const [flexAlign, setFlexAlign] = useState<FlexProps['align']>('center');
  const [flexGap, setFlexGap] = useState(12);
  const [affixNotice, setAffixNotice] = useState(0);
  const affixBoxRef = useRef<HTMLDivElement>(null);
  const anchorBoxRef = useRef<HTMLDivElement>(null);

  return (
    <>
      <PageHeader
        eyebrow="Layout · Ant Design 6.7"
        title={t('ref.layout.header.title')}
        description={t('ref.layout.header.description')}
        actions={<><Badge tone="info" dot>{t('ref.layout.header.toolsCount', { count: exportedLayout.length })}</Badge><Button variant="primary" icon={<CheckOutlined />} onClick={() => navigate('/components')}>{t('ref.layout.header.toComponents')}</Button></>}
      />

      <GlassPanel padding="md" className="layout-intro">
        <div className="layout-intro-copy">
          <div className="dk-eyebrow">{t('ref.layout.intro.eyebrow')}</div>
          <h2>{t('ref.layout.intro.title')}</h2>
          <p>{t('ref.layout.intro.body')}</p>
        </div>
        <div className="layout-export-grid">
          {exportedLayout.map((name) => <span key={name}><CheckOutlined /> {name}</span>)}
        </div>
      </GlassPanel>

      <section className="layout-section" id="layout-shell">
        <div className="ov-section-head"><div><div className="dk-eyebrow">01 · Layout</div><h2>{t('ref.layout.shell.title')}</h2></div><span className="ov-section-note">Header · Sider · Content · Footer</span></div>
        <div className="layout-demo-layout">
          <Layout className="layout-mini">
            <Sider
              width={178}
              collapsedWidth={58}
              collapsed={collapsed}
              trigger={null}
              className="layout-mini-sider"
            >
              <div className={`layout-mini-logo ${collapsed ? 'is-collapsed' : ''}`}>
                <span className="layout-mini-logo-mark">d</span>
                {!collapsed && <strong>devkit UI</strong>}
              </div>
              <div className="layout-mini-nav">
                <button className="is-active"><span>▦</span>{!collapsed && <span>{t('ref.layout.shell.navOverview')}</span>}</button>
                <button><span>◫</span>{!collapsed && <span>{t('ref.layout.shell.navProjects')}</span>}</button>
                <button><span>◇</span>{!collapsed && <span>{t('ref.layout.shell.navNotes')}</span>}</button>
                <button><span>◎</span>{!collapsed && <span>{t('ref.layout.shell.navApprovals')}</span>}</button>
              </div>
              <div className="layout-mini-sider-foot">{!collapsed && <small>{t('ref.common.pcOnline')}</small>}</div>
            </Sider>
            <Layout className="layout-mini-main">
              <Header className="layout-mini-header">
                <button className="layout-mini-collapse" onClick={() => setCollapsed(!collapsed)} aria-label={collapsed ? t('ref.app.openMenuAria') : t('ref.common.collapseMenuAria')}>
                  {collapsed ? <ArrowRightOutlined /> : <ArrowLeftOutlined />}
                </button>
                <span className="layout-mini-breadcrumb">{t('ref.layout.shell.breadcrumbDesktop')} <i>/</i> <strong>{t('ref.layout.shell.breadcrumbAtlas')}</strong></span>
                <div className="layout-mini-header-right"><span className="ov-live-dot" /><span>{t('ref.layout.shell.liveExample')}</span></div>
              </Header>
              <Content className="layout-mini-content">
                <div className="layout-mini-hero">
                  <div><Badge tone="info" dot>Layout</Badge><h3>{t('ref.layout.shell.contentTitle')}</h3><p>{t('ref.layout.shell.contentBody')}</p></div>
                  <Button variant="primary" size="sm" icon={<ArrowRightOutlined />}>{t('ref.layout.shell.action')}</Button>
                </div>
                <div className="layout-mini-tiles"><div /><div /><div /></div>
              </Content>
              <Footer className="layout-mini-footer">{t('ref.layout.shell.footer')}</Footer>
            </Layout>
          </Layout>
        </div>
      </section>

      <section className="layout-section" id="layout-grid">
        <div className="ov-section-head"><div><div className="dk-eyebrow">02 · Grid</div><h2>{t('ref.layout.grid.title')}</h2></div><span className="ov-section-note">{t('ref.layout.grid.note')}</span></div>
        <GlassPanel padding="md">
          <Row gutter={[11, 11]} className="layout-grid-demo">
            {[
              ['xs=24 · sm=12 · md=8 · lg=6', '6'],
              ['xs=24 · sm=12 · md=8 · lg=6', '6'],
              ['xs=24 · sm=12 · md=8 · lg=6', '6'],
              ['xs=24 · sm=12 · md=8 · lg=6', '6'],
            ].map(([meta, value], index) => (
              <Col key={index} xs={24} sm={12} md={8} lg={6}>
                <div className={`layout-grid-cell layout-grid-cell-${index + 1}`}><strong>{value}</strong><span>{meta}</span></div>
              </Col>
            ))}
          </Row>
          <Row gutter={[11, 11]} className="layout-grid-demo layout-grid-demo-second">
            <Col xs={24} md={8}><div className="layout-grid-cell layout-grid-cell-wide"><strong>8</strong><span>md=8</span></div></Col>
            <Col xs={24} md={16}><div className="layout-grid-cell layout-grid-cell-solid"><strong>16</strong><span>{t('ref.layout.grid.wideColMeta')}</span></div></Col>
          </Row>
          <p className="layout-caption"><code>Row</code> {t('ref.layout.grid.captionLead')} <code>Col</code> {t('ref.layout.grid.captionRest')}</p>
        </GlassPanel>
      </section>

      <div className="layout-two-col">
        <section className="layout-section" id="layout-flex">
          <div className="ov-section-head"><div><div className="dk-eyebrow">03 · Flex</div><h2>{t('ref.layout.flex.title')}</h2></div><span className="ov-section-note">direction · justify · align · gap</span></div>
          <GlassPanel padding="md">
            <div className="layout-control-grid">
              <label>{t('ref.layout.flex.direction')}<Segmented block value={flexVertical ? 'column' : 'row'} options={[{ value: 'row', label: 'Row' }, { value: 'column', label: 'Column' }]} onChange={(value) => setFlexVertical(value === 'column')} /></label>
              <label>Justify<Segmented block value={flexJustify ?? 'space-between'} options={[{ value: 'flex-start', label: 'Start' }, { value: 'center', label: 'Center' }, { value: 'space-between', label: 'Space' }]} onChange={(value) => setFlexJustify(value as FlexProps['justify'])} /></label>
              <label>Align<Segmented block value={flexAlign ?? 'center'} options={[{ value: 'flex-start', label: 'Start' }, { value: 'center', label: 'Center' }, { value: 'stretch', label: 'Stretch' }]} onChange={(value) => setFlexAlign(value as FlexProps['align'])} /></label>
              <label>Gap · {flexGap}px<Slider min={4} max={28} value={flexGap} onChange={(value) => setFlexGap(Array.isArray(value) ? value[0] : value)} /></label>
            </div>
            <Flex vertical={flexVertical} justify={flexJustify} align={flexAlign} gap={flexGap} className="layout-flex-stage">
              <div className="layout-flex-chip layout-flex-chip-a"><Monogram code="AP" size={28} color="#5b5ce6" soft="rgba(91,92,230,.12)" /><strong>Atlas Personal</strong></div>
              <div className="layout-flex-chip layout-flex-chip-b"><Monogram code="AT" size={28} color="#128b70" soft="rgba(18,139,112,.12)" /><strong>Atlas</strong></div>
              <div className="layout-flex-chip layout-flex-chip-c"><Monogram code="DV" size={28} color="#d16a2e" soft="rgba(209,106,46,.12)" /><strong>Devkit</strong></div>
            </Flex>
            <p className="layout-caption">{t('ref.layout.flex.caption')}</p>
          </GlassPanel>
        </section>

        <section className="layout-section" id="layout-space">
          <div className="ov-section-head"><div><div className="dk-eyebrow">04 · Space</div><h2>{t('ref.layout.space.title')}</h2></div><span className="ov-section-note">size · wrap · Compact</span></div>
          <GlassPanel padding="md">
            <div className="layout-caption-block"><span>Space wrap</span></div>
            <Space wrap size={[8, 8]} className="layout-space-demo">
              <StatusPill tone="violet">Inbox</StatusPill>
              <StatusPill tone="info">Research</StatusPill>
              <StatusPill tone="amber">Development</StatusPill>
              <StatusPill tone="pink">Review</StatusPill>
              <StatusPill tone="teal">Release</StatusPill>
              <StatusPill tone="ok">Deployed</StatusPill>
            </Space>
            <Divider className="layout-inner-divider" />
            <div className="layout-caption-block"><span>Space.Compact</span></div>
            <Space.Compact className="layout-compact-demo">
              <AntButton type="primary">{t('ref.layout.space.branch')}</AntButton>
              <AntButton>{t('ref.layout.space.createTicket')}</AntButton>
              <AntButton icon={<SearchOutlined />}>{t('ref.layout.space.find')}</AntButton>
            </Space.Compact>
            <Divider className="layout-inner-divider" />
            <div className="layout-caption-block"><span>Divider · horizontal / vertical</span></div>
            <div className="layout-divider-demo">
              <span>{t('ref.layout.space.evidence')}</span><Divider /><span>{t('ref.layout.space.component')}</span><Divider type="vertical" /><span>AntD</span><Divider /><span>Kit</span>
            </div>
          </GlassPanel>
        </section>
      </div>

      <section className="layout-section" id="layout-splitter">
        <div className="ov-section-head"><div><div className="dk-eyebrow">05 · Splitter</div><h2>{t('ref.layout.splitter.title')}</h2></div><span className="ov-section-note">{t('ref.layout.splitter.note')}</span></div>
        <GlassPanel padding="md">
          <Splitter style={{ height: 210 }} className="layout-splitter-demo">
            <Splitter.Panel defaultSize="28%" min="18%" collapsible>
              <div className="layout-split-panel layout-split-panel-a"><div className="dk-eyebrow">{t('ref.layout.splitter.tree')}</div><h3>{t('ref.layout.splitter.projects')}</h3><div className="layout-split-tree"><span className="is-active">Atlas Personal</span><span>Atlas</span><span>Devkit</span></div></div>
            </Splitter.Panel>
            <Splitter.Panel>
              <Splitter orientation="vertical">
                <Splitter.Panel defaultSize="52%">
                  <div className="layout-split-panel layout-split-panel-b"><div className="dk-eyebrow">{t('ref.layout.splitter.mainArea')}</div><h3>{t('ref.layout.splitter.desktop')}</h3><p>{t('ref.layout.splitter.body')}</p></div>
                </Splitter.Panel>
                <Splitter.Panel>
                  <div className="layout-split-panel layout-split-panel-c"><div className="dk-eyebrow">{t('ref.layout.splitter.bottomPanel')}</div><span>{t('ref.layout.splitter.bottomHint')}</span></div>
                </Splitter.Panel>
              </Splitter>
            </Splitter.Panel>
          </Splitter>
          <p className="layout-caption">{t('ref.layout.splitter.captionLead')} <code>orientation</code>; <code>layout</code> {t('ref.layout.splitter.captionRest')}</p>
        </GlassPanel>
      </section>

      <div className="layout-two-col">
        <section className="layout-section" id="layout-affix">
          <div className="ov-section-head"><div><div className="dk-eyebrow">06 · Affix</div><h2>{t('ref.layout.affix.title')}</h2></div><span className="ov-section-note">{t('ref.layout.affix.note')}</span></div>
          <GlassPanel padding="md">
            <div className="layout-affix-box" ref={affixBoxRef}>
              <div className="layout-affix-lead">{t('ref.layout.affix.lead')}</div>
              <Affix target={() => affixBoxRef.current ?? document.body} offsetTop={8}>
                <button className="layout-affix-chip" onClick={() => setAffixNotice((value) => value + 1)}><CheckOutlined /> {t('ref.layout.affix.chip', { count: affixNotice })}</button>
              </Affix>
              {Array.from({ length: 7 }).map((_, index) => (
                <div className="layout-affix-line" key={index}><span>{t('ref.layout.affix.entry', { number: String(index + 1).padStart(2, '0') })}</span><small>{t('ref.layout.affix.entryHint')}</small></div>
              ))}
            </div>
          </GlassPanel>
        </section>

        <section className="layout-section" id="layout-anchor">
          <div className="ov-section-head"><div><div className="dk-eyebrow">07 · Anchor</div><h2>{t('ref.layout.anchor.title')}</h2></div><span className="ov-section-note">{t('ref.layout.anchor.note')}</span></div>
          <GlassPanel padding="md">
            <div className="layout-anchor-demo">
              <Anchor
                affix={false}
                getContainer={() => anchorBoxRef.current ?? document.body}
                targetOffset={12}
                items={[
                  { key: 'la-1', href: '#la-1', title: t('ref.layout.anchor.context') },
                  { key: 'la-2', href: '#la-2', title: t('ref.layout.anchor.requirements') },
                  { key: 'la-3', href: '#la-3', title: t('ref.layout.anchor.evidence') },
                  { key: 'la-4', href: '#la-4', title: t('ref.layout.anchor.history') },
                ]}
                onClick={(event, link) => {
                  event.preventDefault();
                  const container = anchorBoxRef.current;
                  const target = container?.querySelector<HTMLElement>(`[data-anchor-id="${link.href.slice(1)}"]`);
                  if (container && target) container.scrollTo({ top: target.offsetTop - 12, behavior: 'smooth' });
                }}
              />
              <div className="layout-anchor-content" ref={anchorBoxRef}>
                {['la-1', 'la-2', 'la-3', 'la-4'].map((id, index) => (
                  <div key={id} data-anchor-id={id} className="layout-anchor-section">
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    <h3>{[t('ref.layout.anchor.context'), t('ref.layout.anchor.requirements'), t('ref.layout.anchor.evidence'), t('ref.layout.anchor.history')][index]}</h3>
                    <p>{[t('ref.layout.anchor.contextBody'), t('ref.layout.anchor.requirementsBody'), t('ref.layout.anchor.evidenceBody'), t('ref.layout.anchor.historyBody')][index]}</p>
                  </div>
                ))}
              </div>
            </div>
          </GlassPanel>
        </section>
      </div>

      <section className="layout-section" id="layout-more">
        <div className="ov-section-head"><div><div className="dk-eyebrow">{t('ref.layout.more.eyebrow')}</div><h2>Breadcrumb · Masonry · Watermark · FloatButton</h2></div><span className="ov-section-note">{t('ref.layout.more.note')}</span></div>
        <div className="layout-more-grid">
          <GlassPanel padding="md">
            <div className="dk-eyebrow">Breadcrumb</div>
            <h3 className="layout-card-title">{t('ref.layout.more.breadcrumbTitle')}</h3>
            <Breadcrumb items={[{ title: 'devkit UI' }, { title: <a href="#/layout">Layout</a> }, { title: 'Masonry' }]} />
            <p className="layout-caption">{t('ref.layout.more.breadcrumbCaption')}</p>
          </GlassPanel>
          <GlassPanel padding="md" className="layout-masonry-card">
            <div className="dk-eyebrow">Masonry</div>
            <h3 className="layout-card-title">{t('ref.layout.more.masonryTitle')}</h3>
            <Masonry
              columns={{ xs: 1, sm: 2, md: 3 }}
              gutter={8}
              items={[
                { key: 'm1', data: { h: 68, label: '1', tone: 'a' } },
                { key: 'm2', data: { h: 98, label: '2', tone: 'b' } },
                { key: 'm3', data: { h: 78, label: '3', tone: 'c' } },
                { key: 'm4', data: { h: 86, label: '4', tone: 'd' } },
              ]}
              itemRender={({ data }) => <div className={`layout-masonry-block layout-masonry-${data.tone}`} style={{ height: data.h }}>{data.label}</div>}
            />
          </GlassPanel>
          <GlassPanel padding="none" className="layout-watermark-wrap">
            <Watermark content="devkit UI · v0.1" gap={[36, 28]} font={{ fontSize: 11, color: resolved === 'dark' ? 'rgba(255,255,255,0.09)' : 'rgba(24,30,65,0.08)' }}>
              <div className="layout-watermark-content">
                <div className="dk-eyebrow">Watermark</div>
                <h3 className="layout-card-title">{t('ref.layout.more.watermarkTitle')}</h3>
                <p>{t('ref.layout.more.watermarkBody')}</p>
                <div className="layout-watermark-tags"><Badge tone="warn">{t('ref.layout.more.watermarkDraft')}</Badge><Badge tone="neutral">{t('ref.layout.more.watermarkPrivate')}</Badge></div>
              </div>
            </Watermark>
          </GlassPanel>
        </div>
      </section>

      <GlassPanel padding="md" className="layout-float-card">
        <div>
          <div className="dk-eyebrow">FloatButton</div>
          <h3>{t('ref.layout.float.title')}</h3>
          <p>{t('ref.layout.float.bodyLead')} <code>FloatButton</code> {t('ref.layout.float.bodyRest')}</p>
        </div>
        <div className="layout-float-demo">
          <FloatButton icon={<QuestionCircleOutlined />} tooltip={t('ref.layout.float.tooltip')} onClick={() => setAffixNotice((value) => value + 1)} />
        </div>
      </GlassPanel>
    </>
  );
}
