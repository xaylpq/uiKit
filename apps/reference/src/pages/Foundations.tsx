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

export function Foundations() {
  const { prefs, setPrefs } = useTheme();
  return (
    <>
      <PageHeader
        eyebrow="Основа"
        title="Материал, цвет, ритм."
        description="Токены отвечают за характер интерфейса: прозрачность, глубину, акцент и движение. Всё живое — меняется в Theme Studio без пересборки."
        actions={<Badge tone="info" dot>{prefs.mode} · {prefs.background}</Badge>}
      />

      <div className="found-grid-two">
        <GlassPanel padding="md" className="found-card">
          <div className="dk-eyebrow">01 · Акцент</div>
          <h2 className="found-title">Один цвет — разные состояния</h2>
          <p className="found-lead">Акцент выбирается из палитры или пикером. Текст на акценте сохраняет контраст автоматически.</p>
          <div className="found-swatches">
            {ACCENT_PRESETS.map((color) => (
              <button
                key={color}
                className={`found-swatch ${prefs.accent.toLowerCase() === color ? 'is-active' : ''}`}
                onClick={() => setPrefs({ ...prefs, accent: color })}
                aria-label={`Выбрать акцент ${color}`}
              >
                <span style={{ background: color }} />
                <small>{color}</small>
              </button>
            ))}
          </div>
          <div className="found-accent-demo">
            <Button variant="primary">Основное действие</Button>
            <Button variant="glass">Стеклянная кнопка</Button>
            <StatusPill tone="info" dot>В работе</StatusPill>
          </div>
        </GlassPanel>

        <GlassPanel padding="md" className="found-card">
          <div className="dk-eyebrow">02 · Семантика</div>
          <h2 className="found-title">Цвет никогда не один</h2>
          <p className="found-lead">Смысл дублируется подписью и формой. Тон берётся из токенов текущей темы.</p>
          <div className="found-tones">
            <StatusPill tone="ok">Подтверждено</StatusPill>
            <StatusPill tone="warn">Ждёт решения</StatusPill>
            <StatusPill tone="danger">Нужны исправления</StatusPill>
            <StatusPill tone="info">Research</StatusPill>
            <StatusPill tone="violet">Inbox</StatusPill>
            <StatusPill tone="teal">Release</StatusPill>
            <StatusPill tone="neutral">Backlog</StatusPill>
          </div>
          <div className="found-alert-stack">
            <Alert tone="ok" title="Доказательства на месте">5 из 5 критериев подтверждены на текущей ревизии.</Alert>
            <Alert tone="warn" title="Нужно ваше решение">Утверждение привязано к head SHA — новый коммит потребует повторного решения.</Alert>
          </div>
        </GlassPanel>
      </div>

      <section className="found-section">
        <div className="ov-section-head">
          <div>
            <div className="dk-eyebrow">Liquid glass</div>
            <h2>Три состояния материала</h2>
          </div>
          <span className="ov-section-note">нажмите — применится ко всему интерфейсу</span>
        </div>
        <div className="found-glass-demo">
          <div className="found-glass-scene" aria-hidden="true"><i /><i /><i /><i /><span>фон проходит под стеклом</span></div>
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
          <div className="dk-eyebrow">03 · Типографика</div>
          <h2 className="found-title">Спокойный голос</h2>
          <div className="found-type">
            <div><span>Display · 46 / 0.68</span><strong>Один kit. Общий язык.</strong></div>
            <div><span>Heading · 23 / 0.67</span><h3>Доказательства связаны с требованиями</h3></div>
            <div><span>Body · 13 / 1.6</span><p>Интерфейс не спорит с содержанием: крупные заголовки задают ритм, а подписи и метаданные остаются тихими.</p></div>
            <div><span>Label · 10 / uppercase</span><b className="found-label-example">Требует вашего решения</b></div>
          </div>
          <div className="found-font-stack"><span>--dk-font</span><code>Onest Variable · self-hosted woff2 · system-ui</code></div>
        </GlassPanel>

        <GlassPanel padding="md" className="found-card">
          <div className="dk-eyebrow">04 · Геометрия и движение</div>
          <h2 className="found-title">Мягко, но не безразлично</h2>
          <p className="found-lead">Радиус задаёт характер всего интерфейса. Движение короткое: 180–280 мс, одна кривая, без парада анимаций.</p>
          <div className="found-radius-row">
            <button onClick={() => setPrefs({ ...prefs, radius: 12 })} className={prefs.radius === 12 ? 'is-active' : ''}>12</button>
            <button onClick={() => setPrefs({ ...prefs, radius: 22 })} className={prefs.radius === 22 ? 'is-active' : ''}>22</button>
            <button onClick={() => setPrefs({ ...prefs, radius: 30 })} className={prefs.radius === 30 ? 'is-active' : ''}>30</button>
          </div>
          <div className="found-motion-row">
            <div className="found-motion-demo"><ProgressRing value={64} size={62} stroke={5}><strong>64<small>%</small></strong></ProgressRing><div><strong>Прогресс</strong><span>анимируется stroke-dasharray</span></div></div>
            <div className="found-motion-demo"><span className="found-pulse"><i /><i /></span><div><strong>Статус</strong><span>живой, но не отвлекает</span></div></div>
            <div className="found-motion-demo"><ClockCircleOutlined /><div><strong>180–280 мс</strong><span>cubic-bezier(.2, .8, .2, 1)</span></div></div>
          </div>
          <Alert tone="info" title="Доступность">При prefers-reduced-motion и выключенных эффектах движение отключается, прозрачность остаётся.</Alert>
        </GlassPanel>
      </div>
    </>
  );
}
