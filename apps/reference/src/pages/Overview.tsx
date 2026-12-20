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

const pillars = [
  {
    no: '01',
    icon: <BgColorsOutlined />,
    title: 'Liquid glass',
    copy: 'Стекло читает фон: blur, насыщенность, плотность и скругление — живые токены, а не картинка.',
  },
  {
    no: '02',
    icon: <ThunderboltOutlined />,
    title: 'Theme engine',
    copy: 'Светлая, тёмная и системная тема, акцент, пресеты и собственная фотография фона.',
  },
  {
    no: '03',
    icon: <LayoutOutlined />,
    title: 'Ant Design layout',
    copy: 'Все инструменты компоновки AntD 6 — от Layout и Grid до Splitter, Masonry и Watermark.',
  },
  {
    no: '04',
    icon: <SafetyCertificateOutlined />,
    title: 'Один источник',
    copy: 'Компоненты выделены из Atlas, Atlas Personal и утверждённого прототипа devkit.',
  },
];

const sources = [
  {
    code: 'AT',
    name: 'Atlas',
    color: '#128b70',
    soft: 'rgba(18, 139, 112, 0.12)',
    where: 'web/src/shared/ui · tokens.css',
    items: ['ThemeProvider и ThemePanel', 'Button, Card, Panel, Alert', 'Badge, PageHeader, поля', 'Семантические токены'],
  },
  {
    code: 'AP',
    name: 'Atlas Personal',
    color: '#5b5ce6',
    soft: 'rgba(91, 92, 230, 0.12)',
    where: 'libs/design-system · libs/ui',
    items: ['Публичный API темы', 'Controls и surface-паттерны', 'Focus rings и motion', 'Токены состояний'],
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
        title="Один kit. Общий язык."
        description="Liquid glass дизайн-система для продуктов devkit: материал, тема, компоненты и вся компоновка Ant Design в одном референсе."
        actions={
          <>
            <Button variant="glass" icon={<BgColorsOutlined />} onClick={() => navigate('/theme')}>Тема и фон</Button>
            <Button variant="primary" icon={<AppstoreOutlined />} iconAfter={<ArrowRightOutlined />} onClick={() => navigate('/components')}>Открыть компоненты</Button>
          </>
        }
      />

      <section className="ov-hero">
        <GlassPanel tone="strong" padding="lg" className="ov-hero-copy">
          <div className="ov-kicker-row">
            <Badge tone="info" dot>v0.1 · liquid glass</Badge>
            <span>React 19 · TypeScript · Ant Design 6.7</span>
          </div>
          <h2>Не ещё одна библиотека.<br /><em>Общий материал команды.</em></h2>
          <p>
            Мы собрали то, что уже работает в Atlas и Atlas Personal, добавили язык утверждённого интерфейса devkit и превратили это в переиспользуемый пакет с живой витриной.
          </p>
          <div className="ov-hero-actions">
            <Button variant="primary" onClick={() => navigate('/foundations')} iconAfter={<ArrowRightOutlined />}>Изучить основу</Button>
            <Button variant="ghost" onClick={() => navigate('/layout')}>Layout-инструменты AntD</Button>
          </div>
          <div className="ov-hero-stats">
            <div><strong>20+</strong><span>компонентов</span></div>
            <div><strong>12</strong><span>layout-инструментов</span></div>
            <div><strong>6</strong><span>фонов · включая фото</span></div>
          </div>
        </GlassPanel>

        <div className="ov-hero-stage">
          <GlassPanel tone="dark" padding="lg" className="ov-material">
            <div className="ov-material-top">
              <div>
                <div className="dk-eyebrow">Материал</div>
                <h3>Свет проходит<br />сквозь интерфейс.</h3>
              </div>
              <Badge tone="teal" dot>liquid glass</Badge>
            </div>
            <div className="ov-orb-wrap" aria-hidden="true">
              <span className="ov-orb-ring ov-orb-ring-one" />
              <span className="ov-orb-ring ov-orb-ring-two" />
              <span className="ov-orb" />
              <span className="ov-orb-spec" />
            </div>
            <p>Поверхность читает фон, сохраняет контраст и остаётся лёгкой. Параметры материала настраиваются в реальном времени.</p>
            <div className="ov-material-tags"><span>backdrop blur</span><span>saturate</span><span>specular edge</span></div>
          </GlassPanel>

          <GlassPanel tone="strong" padding="sm" className="ov-float-card ov-float-one">
            <div className="ov-mini-label">Покрытие требований</div>
            <div className="ov-mini-ring-row">
              <ProgressRing value={94} size={54} stroke={5} />
              <div><strong>94%</strong><span>подтверждено доказательствами</span></div>
            </div>
          </GlassPanel>

          <GlassPanel tone="strong" padding="sm" className="ov-float-card ov-float-two">
            <div className="ov-mini-top"><span className="ov-live-dot" /> готово к выпуску</div>
            <strong>Экспорт выписки в PDF</strong>
            <small>ревью approve · CI 4/4 · head a83f2c4</small>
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
            <div className="dk-eyebrow">Референс</div>
            <h2>Что уже входит</h2>
          </div>
          <span className="ov-section-note">пакет <code>@xaylpq/ui-kit</code> · стили <code>styles.css</code></span>
        </div>
        <div className="ov-includes">
          <GlassPanel padding="md" className="ov-include">
            <div className="ov-include-icon ov-include-violet"><BgColorsOutlined /></div>
            <div className="ov-include-copy">
              <h3>Основа</h3>
              <p>Дизайн-токены, liquid-glass материал, шесть сценариев фона, редактор темы и сохранение предпочтений.</p>
              <button className="ov-text-link" onClick={() => navigate('/foundations')}>Материал и токены <ArrowRightOutlined /></button>
            </div>
          </GlassPanel>
          <GlassPanel padding="md" className="ov-include">
            <div className="ov-include-icon ov-include-green"><AppstoreOutlined /></div>
            <div className="ov-include-copy">
              <h3>Компоненты</h3>
              <p>Кнопки, поля, бейджи, метрики, решения, гейты, доказательства, чек-листы и стеклянные оболочки Ant Design.</p>
              <button className="ov-text-link" onClick={() => navigate('/components')}>Смотреть витрину <ArrowRightOutlined /></button>
            </div>
          </GlassPanel>
          <GlassPanel padding="md" className="ov-include">
            <div className="ov-include-icon ov-include-orange"><LayoutOutlined /></div>
            <div className="ov-include-copy">
              <h3>Layout · Ant Design</h3>
              <p>Все инструменты компоновки: Layout, Grid, Flex, Space, Splitter, Divider, Affix, Anchor, FloatButton, Masonry, Watermark.</p>
              <button className="ov-text-link" onClick={() => navigate('/layout')}>Открыть Layout Lab <ArrowRightOutlined /></button>
            </div>
          </GlassPanel>
        </div>
      </section>

      <section className="ov-section">
        <div className="ov-section-head">
          <div>
            <div className="dk-eyebrow">Происхождение</div>
            <h2>Выделено из реальных продуктов</h2>
          </div>
          <span className="ov-section-note">не редизайн с нуля · перенос проверенных решений</span>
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
          <div className="dk-eyebrow">Правило kit</div>
          <h2>Сначала общий материал.<br />Потом экран.</h2>
        </div>
        <div className="ov-closing-right">
          <p>Не копируйте кнопки и поверхности между приложениями. Меняйте тему, фон и плотность стекла в одном месте — остальное подстроится.</p>
          <Button variant="glass" icon={<ExperimentOutlined />} onClick={() => navigate('/theme')}>Попробовать Theme Studio</Button>
        </div>
      </GlassPanel>

      <div className="ov-demo-row">
        <MetricCard label="В работе" value="10" caption="3 харнеса · +2 за неделю" icon={<AppstoreOutlined />} spark={[3, 5, 4, 6, 5, 8, 7, 10]} tone="violet" />
        <GlassPanel padding="sm" className="ov-demo-decision">
          <DecisionRow
            kind="release"
            meta="Atlas Personal · PR #48 · CI 4/4"
            title="Экспорт выписки в PDF"
            description="Ревью approve · 5 доказательств · ждёт вашего решения"
            actions={<Button variant="success" size="sm">Утвердить</Button>}
          />
        </GlassPanel>
      </div>
    </>
  );
}
