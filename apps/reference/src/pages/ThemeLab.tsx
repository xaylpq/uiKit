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
        eyebrow="Тема и фон"
        title="Внешний вид — часть API."
        description="Соберите материал под продукт: режим, акцент, плотность стекла, скругление и фон. Настройки применяются мгновенно и сохраняются в localStorage."
        actions={<><Badge tone="teal" dot>{resolved} theme</Badge><Badge tone="info">opacity {prefs.opacity}%</Badge></>}
      />

      <div className="theme-lab-grid">
        <GlassPanel tone="strong" padding="md" className="theme-lab-controls">
          <div className="theme-lab-panel-head">
            <span className="theme-lab-panel-icon"><ExperimentOutlined /></span>
            <div><div className="dk-eyebrow">Theme Studio</div><h2>Соберите свой материал</h2></div>
          </div>
          <ThemeStudio />
        </GlassPanel>

        <div className="theme-lab-preview-col">
          <GlassPanel tone="strong" padding="md" className="theme-preview-panel">
            <div className="theme-preview-head">
              <div><Badge tone="ok" dot>живой предпросмотр</Badge><span className="theme-preview-mode">{resolved === 'dark' ? 'Тёмная тема' : 'Светлая тема'} · {prefs.background}</span></div>
              <span className="theme-preview-dot-row"><i /><i /><i /></span>
            </div>
            <div className="theme-preview-inner">
              <div className="theme-preview-topbar">
                <div><span className="theme-preview-mark">d</span><strong>Рабочий стол</strong></div>
                <span className="theme-preview-search">Поиск по проектам…</span>
                <span className="theme-preview-avatar">В</span>
              </div>
              <div className="theme-preview-metrics">
                <MetricCard label="В работе" value="10" caption="3 харнеса" icon={<AppstoreOutlined />} tone="violet" spark={[3, 5, 4, 6, 5, 8, 7, 10]} />
                <MetricCard label="Ждут решения" value="3" caption="1 выпуск · 2 тикета" icon={<CheckCircleOutlined />} tone="amber" />
                <MetricCard label="Покрытие" value="88" suffix="%" caption="цель 90%" icon={<ThunderboltOutlined />} tone="blue" spark={[6, 7, 6, 8, 7, 9, 8, 9]} />
              </div>
              <GlassPanel tone="default" padding="sm" className="theme-preview-decision">
                <div className="theme-preview-section-head"><div><div className="dk-eyebrow">Только ваши решения</div><h3>Ждут вашего ответа</h3></div><span>3</span></div>
                <DecisionRow
                  kind="release"
                  meta="Atlas Personal · PR #48 · ревью approve · CI 4/4"
                  title="Экспорт выписки в PDF"
                  description="5 доказательств · ждёт вашего решения"
                  actions={<Button variant="success" size="sm">Утвердить</Button>}
                />
                <DecisionRow
                  kind="ticket"
                  meta="Atlas Personal · сформирован Inbox"
                  title="Регулярные переводы между счетами"
                  description="3 критерия приёмки · открытых вопросов нет"
                  actions={<Button variant="glass" size="sm">Открыть</Button>}
                />
              </GlassPanel>
              <div className="theme-preview-bottom">
                <GlassPanel tone="default" padding="sm" className="theme-preview-gate-mini">
                  <GateChecklist
                    eyebrow="Ваше решение · выпуск"
                    title="Выпускаем изменения?"
                    items={[
                      { label: 'Ревьюер: approve', detail: '0 блокирующих', state: 'ok' },
                      { label: 'CI на PR: 4/4', detail: 'head a83f2c4', state: 'ok' },
                      { label: 'Ваше утверждение', detail: 'привяжется к ревизии', state: 'wait' },
                    ]}
                  />
                </GlassPanel>
                <div className="theme-preview-side-stack">
                  <GlassPanel tone="default" padding="sm" className="theme-preview-progress">
                    <ProgressRing value={94} size={58} stroke={5} />
                    <div><strong>Доказательства связаны</strong><span>5 из 5 критериев подтверждено</span></div>
                  </GlassPanel>
                  <GlassPanel tone="dark" padding="sm" className="theme-preview-note">
                    <RocketOutlined />
                    <div><strong>Release готов</strong><span>Решение владельца — последний шаг перед merge.</span></div>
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
          <div className="dk-eyebrow">Фон может быть чем угодно</div>
          <h3 className="theme-lab-note-title">Шесть сценариев и собственная картинка</h3>
          <div className="theme-bg-list">
            <span><i className="theme-bg-dot theme-bg-dot-aurora" /> Аврора</span>
            <span><i className="theme-bg-dot theme-bg-dot-lagoon" /> Лагуна</span>
            <span><i className="theme-bg-dot theme-bg-dot-dusk" /> Сумерки</span>
            <span><i className="theme-bg-dot theme-bg-dot-paper" /> Бумага</span>
            <span><i className="theme-bg-dot theme-bg-dot-photo" /> Фотография</span>
            <span><i className="theme-bg-dot theme-bg-dot-none" /> Без фона</span>
          </div>
          <p className="theme-lab-note-copy">Загрузите свой файл до 6 МБ или укажите URL. Для картинки отдельно настраиваются затемнение и размытие, чтобы стекло оставалось читаемым.</p>
        </GlassPanel>
        <GlassPanel padding="md" tone="dark" className="theme-lab-code-card">
          <div className="dk-eyebrow">Подключение в приложении</div>
          <pre><code>{codeSample}</code></pre>
          <div className="theme-lab-code-foot"><CheckCircleOutlined /> Настройки сохраняются под ключом <code>devkit.uikit.theme.v1</code></div>
        </GlassPanel>
      </div>
      <Alert tone="info" title="Токены вместо точечных правок">
        Свойства материала раскладываются в <code>--dk-blur</code>, <code>--dk-opacity</code>-производные, <code>--dk-radius</code>, <code>--dk-accent</code> и используются компонентами kit. Ant Design получает те же значения через <code>ConfigProvider</code>.
      </Alert>
    </>
  );
}
