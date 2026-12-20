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
        title="Все инструменты компоновки."
        description="Kit не изобретает сетку заново: он экспортирует layout-примитивы Ant Design напрямую и даёт им общий liquid-glass материал. Здесь можно потрогать каждый."
        actions={<><Badge tone="info" dot>{exportedLayout.length} инструментов</Badge><Button variant="primary" icon={<CheckOutlined />} onClick={() => navigate('/components')}>К компонентам</Button></>}
      />

      <GlassPanel padding="md" className="layout-intro">
        <div className="layout-intro-copy">
          <div className="dk-eyebrow">Один словарь компоновки</div>
          <h2>Сетка, поток, панели и липкие элементы — из коробки.</h2>
          <p>Вместо самодельных обёрток мы реэкспортируем компоненты AntD и оформляем их токенами kit. Приложения используют одинаковые API и одинаково читаются на всех экранах.</p>
        </div>
        <div className="layout-export-grid">
          {exportedLayout.map((name) => <span key={name}><CheckOutlined /> {name}</span>)}
        </div>
      </GlassPanel>

      <section className="layout-section" id="layout-shell">
        <div className="ov-section-head"><div><div className="dk-eyebrow">01 · Layout</div><h2>Каркас приложения</h2></div><span className="ov-section-note">Header · Sider · Content · Footer</span></div>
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
                <button className="is-active"><span>▦</span>{!collapsed && <span>Обзор</span>}</button>
                <button><span>◫</span>{!collapsed && <span>Проекты</span>}</button>
                <button><span>◇</span>{!collapsed && <span>Заметки</span>}</button>
                <button><span>◎</span>{!collapsed && <span>Утверждения</span>}</button>
              </div>
              <div className="layout-mini-sider-foot">{!collapsed && <small>ПК на связи</small>}</div>
            </Sider>
            <Layout className="layout-mini-main">
              <Header className="layout-mini-header">
                <button className="layout-mini-collapse" onClick={() => setCollapsed(!collapsed)} aria-label={collapsed ? 'Открыть меню' : 'Свернуть меню'}>
                  {collapsed ? <ArrowRightOutlined /> : <ArrowLeftOutlined />}
                </button>
                <span className="layout-mini-breadcrumb">Рабочий стол <i>/</i> <strong>Атлас</strong></span>
                <div className="layout-mini-header-right"><span className="ov-live-dot" /><span>живой пример</span></div>
              </Header>
              <Content className="layout-mini-content">
                <div className="layout-mini-hero">
                  <div><Badge tone="info" dot>Layout</Badge><h3>Содержимое страницы</h3><p>Content — гибкая область: сюда приходит всё, что не относится к шапке, меню и подвалу.</p></div>
                  <Button variant="primary" size="sm" icon={<ArrowRightOutlined />}>Действие</Button>
                </div>
                <div className="layout-mini-tiles"><div /><div /><div /></div>
              </Content>
              <Footer className="layout-mini-footer">devkit UI · Footer области · AntD Layout</Footer>
            </Layout>
          </Layout>
        </div>
      </section>

      <section className="layout-section" id="layout-grid">
        <div className="ov-section-head"><div><div className="dk-eyebrow">02 · Grid</div><h2>Row / Col: двенадцать колонок</h2></div><span className="ov-section-note">адаптивные пропсы xs · sm · md · lg</span></div>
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
            <Col xs={24} md={16}><div className="layout-grid-cell layout-grid-cell-solid"><strong>16</strong><span>md=16 · оставшиеся 2/3 ряда</span></div></Col>
          </Row>
          <p className="layout-caption"><code>Row</code> задаёт gutter, <code>Col</code> управляет шириной на каждом брейкпоинте. Попробуйте сузить окно.</p>
        </GlassPanel>
      </section>

      <div className="layout-two-col">
        <section className="layout-section" id="layout-flex">
          <div className="ov-section-head"><div><div className="dk-eyebrow">03 · Flex</div><h2>Одномерный поток</h2></div><span className="ov-section-note">direction · justify · align · gap</span></div>
          <GlassPanel padding="md">
            <div className="layout-control-grid">
              <label>Направление<Segmented block value={flexVertical ? 'column' : 'row'} options={[{ value: 'row', label: 'Row' }, { value: 'column', label: 'Column' }]} onChange={(value) => setFlexVertical(value === 'column')} /></label>
              <label>Justify<Segmented block value={flexJustify ?? 'space-between'} options={[{ value: 'flex-start', label: 'Start' }, { value: 'center', label: 'Center' }, { value: 'space-between', label: 'Space' }]} onChange={(value) => setFlexJustify(value as FlexProps['justify'])} /></label>
              <label>Align<Segmented block value={flexAlign ?? 'center'} options={[{ value: 'flex-start', label: 'Start' }, { value: 'center', label: 'Center' }, { value: 'stretch', label: 'Stretch' }]} onChange={(value) => setFlexAlign(value as FlexProps['align'])} /></label>
              <label>Gap · {flexGap}px<Slider min={4} max={28} value={flexGap} onChange={(value) => setFlexGap(Array.isArray(value) ? value[0] : value)} /></label>
            </div>
            <Flex vertical={flexVertical} justify={flexJustify} align={flexAlign} gap={flexGap} className="layout-flex-stage">
              <div className="layout-flex-chip layout-flex-chip-a"><Monogram code="AP" size={28} color="#5b5ce6" soft="rgba(91,92,230,.12)" /><strong>Atlas Personal</strong></div>
              <div className="layout-flex-chip layout-flex-chip-b"><Monogram code="AT" size={28} color="#128b70" soft="rgba(18,139,112,.12)" /><strong>Atlas</strong></div>
              <div className="layout-flex-chip layout-flex-chip-c"><Monogram code="DV" size={28} color="#d16a2e" soft="rgba(209,106,46,.12)" /><strong>Devkit</strong></div>
            </Flex>
            <p className="layout-caption">Flex — для строк и колонок с выравниванием. Для прямоугольной сетки используйте Row / Col.</p>
          </GlassPanel>
        </section>

        <section className="layout-section" id="layout-space">
          <div className="ov-section-head"><div><div className="dk-eyebrow">04 · Space</div><h2>Ритм между элементами</h2></div><span className="ov-section-note">size · wrap · Compact</span></div>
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
              <AntButton type="primary">Ветка</AntButton>
              <AntButton>Создать тикет</AntButton>
              <AntButton icon={<SearchOutlined />}>Найти</AntButton>
            </Space.Compact>
            <Divider className="layout-inner-divider" />
            <div className="layout-caption-block"><span>Divider · horizontal / vertical</span></div>
            <div className="layout-divider-demo">
              <span>Доказательства</span><Divider /><span>Компонент</span><Divider type="vertical" /><span>AntD</span><Divider /><span>Kit</span>
            </div>
          </GlassPanel>
        </section>
      </div>

      <section className="layout-section" id="layout-splitter">
        <div className="ov-section-head"><div><div className="dk-eyebrow">05 · Splitter</div><h2>Панели, которые можно двигать</h2></div><span className="ov-section-note">потяните разделитель · min / max / collapsible</span></div>
        <GlassPanel padding="md">
          <Splitter style={{ height: 210 }} className="layout-splitter-demo">
            <Splitter.Panel defaultSize="28%" min="18%" collapsible>
              <div className="layout-split-panel layout-split-panel-a"><div className="dk-eyebrow">Дерево</div><h3>Проекты</h3><div className="layout-split-tree"><span className="is-active">Atlas Personal</span><span>Atlas</span><span>Devkit</span></div></div>
            </Splitter.Panel>
            <Splitter.Panel>
              <Splitter orientation="vertical">
                <Splitter.Panel defaultSize="52%">
                  <div className="layout-split-panel layout-split-panel-b"><div className="dk-eyebrow">Основная область</div><h3>Рабочий стол</h3><p>Потяните любую границу — размеры панелей сохраняются в состоянии Splitter.</p></div>
                </Splitter.Panel>
                <Splitter.Panel>
                  <div className="layout-split-panel layout-split-panel-c"><div className="dk-eyebrow">Нижняя панель</div><span>Свойства · вложенный вертикальный Splitter</span></div>
                </Splitter.Panel>
              </Splitter>
            </Splitter.Panel>
          </Splitter>
          <p className="layout-caption">В AntD 6 актуально свойство <code>orientation</code>; <code>layout</code> оставлен для совместимости.</p>
        </GlassPanel>
      </section>

      <div className="layout-two-col">
        <section className="layout-section" id="layout-affix">
          <div className="ov-section-head"><div><div className="dk-eyebrow">06 · Affix</div><h2>Липкая плашка</h2></div><span className="ov-section-note">прокрутите внутренний блок</span></div>
          <GlassPanel padding="md">
            <div className="layout-affix-box" ref={affixBoxRef}>
              <div className="layout-affix-lead">Прокрутите список. Плашка «Affix» останется у верхнего края контейнера, пока её родитель виден.</div>
              <Affix target={() => affixBoxRef.current ?? document.body} offsetTop={8}>
                <button className="layout-affix-chip" onClick={() => setAffixNotice((value) => value + 1)}><CheckOutlined /> Закреплено · нажмите ({affixNotice})</button>
              </Affix>
              {Array.from({ length: 7 }).map((_, index) => (
                <div className="layout-affix-line" key={index}><span>Запись {String(index + 1).padStart(2, '0')}</span><small>контент, который прокручивается под плашкой</small></div>
              ))}
            </div>
          </GlassPanel>
        </section>

        <section className="layout-section" id="layout-anchor">
          <div className="ov-section-head"><div><div className="dk-eyebrow">07 · Anchor</div><h2>Навигация по разделам</h2></div><span className="ov-section-note">активный пункт следует за скроллом</span></div>
          <GlassPanel padding="md">
            <div className="layout-anchor-demo">
              <Anchor
                affix={false}
                getContainer={() => anchorBoxRef.current ?? document.body}
                targetOffset={12}
                items={[
                  { key: 'la-1', href: '#la-1', title: 'Контекст' },
                  { key: 'la-2', href: '#la-2', title: 'Требования' },
                  { key: 'la-3', href: '#la-3', title: 'Доказательства' },
                  { key: 'la-4', href: '#la-4', title: 'История' },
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
                    <h3>{['Контекст', 'Требования', 'Доказательства', 'История'][index]}</h3>
                    <p>{['Зачем это нужно пользователю и продукту.', 'Что должно быть верно с точки зрения бизнеса.', 'Чем подтверждено поведение на ревизии.', 'Как задача шла к выпуску.'][index]}</p>
                  </div>
                ))}
              </div>
            </div>
          </GlassPanel>
        </section>
      </div>

      <section className="layout-section" id="layout-more">
        <div className="ov-section-head"><div><div className="dk-eyebrow">08 · Остальные инструменты</div><h2>Breadcrumb · Masonry · Watermark · FloatButton</h2></div><span className="ov-section-note">всё экспортируется из kit</span></div>
        <div className="layout-more-grid">
          <GlassPanel padding="md">
            <div className="dk-eyebrow">Breadcrumb</div>
            <h3 className="layout-card-title">Навигационная цепочка</h3>
            <Breadcrumb items={[{ title: 'devkit UI' }, { title: <a href="#/layout">Layout</a> }, { title: 'Masonry' }]} />
            <p className="layout-caption">Подходит для вложенных страниц проекта.</p>
          </GlassPanel>
          <GlassPanel padding="md" className="layout-masonry-card">
            <div className="dk-eyebrow">Masonry</div>
            <h3 className="layout-card-title">Кирпичная раскладка</h3>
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
                <h3 className="layout-card-title">Водяной знак</h3>
                <p>Помогает обозначить черновик, внутренний экран или защищённый материал.</p>
                <div className="layout-watermark-tags"><Badge tone="warn">внутренний черновик</Badge><Badge tone="neutral">не для публикации</Badge></div>
              </div>
            </Watermark>
          </GlassPanel>
        </div>
      </section>

      <GlassPanel padding="md" className="layout-float-card">
        <div>
          <div className="dk-eyebrow">FloatButton</div>
          <h3>Плавающая кнопка всегда под рукой</h3>
          <p>Справа снизу — пример <code>FloatButton</code> с подсказкой. В приложениях так можно открывать помощь, управляющего агента или BackTop.</p>
        </div>
        <div className="layout-float-demo">
          <FloatButton icon={<QuestionCircleOutlined />} tooltip="Спросить управляющего агента" onClick={() => setAffixNotice((value) => value + 1)} />
        </div>
      </GlassPanel>
    </>
  );
}
