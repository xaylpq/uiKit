import { useState } from 'react';
import {
  AppstoreOutlined,
  ArrowRightOutlined,
  BgColorsOutlined,
  CheckCircleOutlined,
  FileTextOutlined,
  PlusOutlined,
  RocketOutlined,
  SafetyCertificateOutlined,
  SearchOutlined,
  ThunderboltOutlined,
} from '@ant-design/icons';
import {
  Badge,
  Button,
  Checklist,
  DecisionRow,
  EvidenceTile,
  GateChecklist,
  GlassPanel,
  HarnessAvatar,
  MetricCard,
  Monogram,
  PageHeader,
  ProgressRing,
  StatusPill,
} from '@xaylpq/ui-kit';
import type { ChecklistItem } from '@xaylpq/ui-kit';

const noteChecklist: ChecklistItem[] = [
  { id: 'n1', text: 'как выглядит PDF на телефоне', done: false },
  { id: 'n2', text: 'ссылка на экспорт живёт не дольше 24 часов', done: true },
  { id: 'n3', text: 'добавить пример выписки в onboarding', done: false },
];

export function Patterns() {
  const [checks, setChecks] = useState(noteChecklist);
  const [approved, setApproved] = useState(false);

  return (
    <>
      <PageHeader
        eyebrow="Паттерны"
        title="Не просто детали — рабочие сценарии."
        description="Компоненты собраны так, как они уже используются в утверждённом прототипе: спокойная консоль владельца, доказуемый выпуск, заметки, из которых рождаются тикеты."
        actions={<><Badge tone="violet" dot>из прототипа</Badge><Button variant="primary" onClick={() => setApproved(false)} icon={<AppstoreOutlined />}>Собрать заново</Button></>}
      />

      <section className="layout-section">
        <div className="ov-section-head"><div><div className="dk-eyebrow">01 · Owner Console</div><h2>Консоль владельца</h2></div><span className="ov-section-note">обзор · показатели · очередь решений</span></div>
        <GlassPanel padding="none" className="pattern-console">
          <aside className="pattern-console-side">
            <div className="pattern-console-brand"><span>d</span><div><strong>devkit</strong><small>owner console</small></div></div>
            <div className="pattern-console-nav">
              <span className="is-active"><AppstoreOutlined /> Обзор</span>
              <span><FileTextOutlined /> Проекты</span>
              <span><CheckCircleOutlined /> Утверждения <Badge tone="violet">{approved ? 0 : 3}</Badge></span>
              <span><BgColorsOutlined /> Заметки</span>
            </div>
            <div className="pattern-console-projects">
              <small>ПРОЕКТЫ</small>
              <span><Monogram code="AP" size={21} color="#8c8bff" soft="rgba(255,255,255,.1)" /> Atlas Personal</span>
              <span><Monogram code="AT" size={21} color="#8c8bff" soft="rgba(255,255,255,.1)" /> Atlas</span>
              <span><Monogram code="DV" size={21} color="#8c8bff" soft="rgba(255,255,255,.1)" /> Devkit</span>
            </div>
            <div className="pattern-console-sync"><i /><span>ПК на связи</span><small>12 с</small></div>
          </aside>
          <div className="pattern-console-main">
            <div className="pattern-console-head">
              <div><div className="dk-eyebrow">Воскресенье, 20 декабря</div><h2>Добрый вечер.</h2><p>Разработка идёт спокойно. Осталось только то, что действительно требует вашего решения.</p></div>
              <Button variant="primary" size="sm" icon={<PlusOutlined />}>Новый тикет</Button>
            </div>
            <div className="pattern-console-metrics">
              <MetricCard label="В работе" value="10" caption="3 харнеса" icon={<AppstoreOutlined />} tone="violet" spark={[3, 5, 4, 6, 5, 8, 7, 10]} />
              <MetricCard label="Ждут вас" value={approved ? '0' : '3'} caption={approved ? 'решения приняты' : '1 выпуск · 2 тикета'} icon={<CheckCircleOutlined />} tone="amber" />
              <MetricCard label="Покрытие" value="88" suffix="%" caption="доказательства связаны" icon={<ThunderboltOutlined />} tone="blue" spark={[6, 7, 6, 8, 7, 9, 8, 9]} />
            </div>
            <GlassPanel padding="md" className="pattern-console-queue">
              <div className="pattern-console-queue-head"><div><div className="dk-eyebrow">Только ваши решения</div><h3>{approved ? 'Все решения приняты' : 'Ждут вашего ответа'}</h3></div><span className="ov-text-link">Все утверждения <ArrowRightOutlined /></span></div>
              {approved ? (
                <div className="pattern-approved"><span><CheckCircleOutlined /></span><div><strong>Все решения приняты</strong><p>Агенты продолжают работу. Новый вопрос появится здесь.</p></div></div>
              ) : (
                <>
                  <DecisionRow kind="release" meta="Atlas Personal · PR #48 · ревью approve · CI 4/4" title="Экспорт выписки в PDF" description="5 доказательств · ждёт вашего решения" actions={<Button variant="success" size="sm" icon={<CheckCircleOutlined />} onClick={() => setApproved(true)}>Утвердить</Button>} />
                  <DecisionRow kind="ticket" meta="Atlas Personal · сформирован Inbox · 12 минут назад" title="Регулярные переводы между счетами" description="3 критерия приёмки · открытых вопросов нет" actions={<Button variant="glass" size="sm">Открыть</Button>} />
                </>
              )}
            </GlassPanel>
          </div>
        </GlassPanel>
      </section>

      <div className="layout-two-col pattern-two-col">
        <section className="layout-section">
          <div className="ov-section-head"><div><div className="dk-eyebrow">02 · Доказуемый выпуск</div><h2>Гейт и доказательства</h2></div><span className="ov-section-note">решение привязано к head SHA</span></div>
          <GlassPanel padding="md" className="pattern-release">
            <div className="pattern-release-head"><div><Badge tone="teal" dot>Release · AP-142</Badge><h3>Экспорт выписки в PDF</h3><p>PR #48 · head a83f2c4 · Atlas Personal</p></div><ProgressRing value={100} size={55} stroke={5} /></div>
            <div className="pattern-release-evidence">
              <EvidenceTile kind="playwright" title="Экспорт выписки за месяц" meta="Chromium 143 · 18 шагов · passed" />
              <EvidenceTile kind="tests" title="Модульные тесты pdf-export" meta="14 тестов · 92% изменённых строк" />
              <EvidenceTile kind="security" title="Проверка безопасности" meta="0 critical · 0 high" />
            </div>
            <GateChecklist
              eyebrow={approved ? 'Выпуск утверждён' : 'Ваше решение · выпуск'}
              title={approved ? 'Решение сохранено на VPS' : 'Выпускаем изменения?'}
              description={approved ? 'ПК получит его при синхронизации и передаст релизному агенту.' : 'Утверждение относится к head a83f2c4. Новый коммит потребует нового решения.'}
              items={[
                { label: 'Ревьюер: approve', detail: '0 блокирующих · 2 неблокирующих', state: 'ok' },
                { label: 'CI на PR: 4/4', detail: 'review + CI зелёные на a83f2c4', state: 'ok' },
                { label: 'Ваше утверждение', detail: approved ? 'Получено только что' : 'Привяжется к head a83f2c4', state: approved ? 'ok' : 'wait' },
              ]}
              footer={<><strong>После решения:</strong> релизный агент → merge в main → CI на main → deploy на VPS.</>}
            >
              <Button variant={approved ? 'success' : 'primary'} block icon={approved ? <CheckCircleOutlined /> : <RocketOutlined />} onClick={() => setApproved(true)} disabled={approved}>{approved ? 'Утверждено' : 'Утвердить выпуск'}</Button>
            </GateChecklist>
          </GlassPanel>
        </section>

        <section className="layout-section">
          <div className="ov-section-head"><div><div className="dk-eyebrow">03 · Заметки → тикеты</div><h2>Свободная мысль, точный следующий шаг</h2></div><span className="ov-section-note">выделили текст → черновик тикета</span></div>
          <GlassPanel padding="none" className="pattern-notes">
            <div className="pattern-notes-top"><Badge tone="info" dot><Monogram code="AP" size={19} color="#5b5ce6" soft="rgba(91,92,230,.12)" /> Atlas Personal</Badge><span>на VPS · ждёт синхронизации</span><Button variant="glass" size="sm" icon={<FileTextOutlined />}>Тикет из выделенного</Button></div>
            <div className="pattern-notes-body">
              <div className="pattern-note-title">Идеи для Atlas Personal</div>
              <div className="pattern-note-meta">сегодня, 16:20 · Проекты · закреплена</div>
              <p>Что хочется улучшить в следующих релизах</p>
              <p className="pattern-note-lines">— Регулярные переводы между счетами<br />— Автоматические правила для категорий<br />— Напоминание о крупных списаниях</p>
              <p>Главное: импорт должен работать и без интернета, а конфликты синхронизации должны быть понятны человеку.</p>
              <div className="pattern-note-selection"><span /> Регулярные переводы между счетами <Badge tone="violet">выделено · создать тикет</Badge></div>
              <div className="pattern-note-checklist">
                <Checklist
                  title="Чек-лист из заметки"
                  items={checks}
                  onToggle={(id) => setChecks((items) => items.map((item) => item.id === id ? { ...item, done: !item.done } : item))}
                />
              </div>
            </div>
          </GlassPanel>
        </section>
      </div>

      <GlassPanel padding="md" className="pattern-source-note">
        <SafetyCertificateOutlined />
        <div><strong>Почему это работает как референс</strong><p>Паттерны показывают не только вид, но и правило: где заканчивается презентация и начинается решение владельца, что считается доказательством и какой контекст получает агент. Эту механику можно переносить в задачи и документацию.</p></div>
        <StatusPill tone="violet">source of truth</StatusPill>
      </GlassPanel>
    </>
  );
}
