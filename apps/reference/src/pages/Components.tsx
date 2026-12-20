import { useState } from 'react';
import {
  App as AntApp,
  Button as AntButton,
  Modal,
  Popover,
  Table,
  Tabs,
  Tooltip,
} from 'antd';
import {
  ArrowRightOutlined,
  CheckCircleOutlined,
  DeleteOutlined,
  DownloadOutlined,
  PlusOutlined,
  RocketOutlined,
  SafetyCertificateOutlined,
  SearchOutlined,
  ThunderboltOutlined,
} from '@ant-design/icons';
import {
  Alert,
  Avatar,
  Badge,
  Button,
  Card,
  CheckboxField,
  Checklist,
  DecisionRow,
  EmptyState,
  EvidenceTile,
  GateChecklist,
  GlassPanel,
  HarnessAvatar,
  MetricCard,
  Monogram,
  PageHeader,
  ProgressRing,
  SearchField,
  SelectField,
  Spinner,
  StatusPill,
  SwitchField,
  TextAreaField,
  TextField,
} from '@xaylpq/ui-kit';
import type { ChecklistItem } from '@xaylpq/ui-kit';

const tableRows = [
  { key: 'ap-142', ticket: 'AP-142', title: 'Экспорт выписки в PDF', stage: 'release', owner: 'DSH', coverage: '5 / 5' },
  { key: 'ap-146', ticket: 'AP-146', title: 'Умные правила категоризации', stage: 'development', owner: 'Codex', coverage: 'в работе' },
  { key: 'at-76', ticket: 'AT-76', title: 'Карта связей датасета', stage: 'inbox', owner: 'Freehand', coverage: '3 критерия' },
];

const initialChecklist: ChecklistItem[] = [
  { id: 'c1', text: 'Все критерии приёмки закрыты доказательствами', done: true },
  { id: 'c2', text: 'Ревьюер оставил отчёт и approve', done: true },
  { id: 'c3', text: 'CI зелёный на текущем head SHA', done: true },
  { id: 'c4', text: 'Моё утверждение выпуска актуально', done: false },
  { id: 'c5', text: 'Проверки основной ветки зелёные после merge', done: false },
];

export function Components() {
  const { message } = AntApp.useApp();
  const [name, setName] = useState('Алексей');
  const [role, setRole] = useState('owner');
  const [query, setQuery] = useState('');
  const [comment, setComment] = useState('');
  const [notify, setNotify] = useState(true);
  const [remind, setRemind] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [checklist, setChecklist] = useState(initialChecklist);
  const [activeEvidence, setActiveEvidence] = useState('evidence-1');

  const notifyOwner = (label: string) =>
    message.success({ content: label, duration: 2.2 });

  return (
    <>
      <PageHeader
        eyebrow="Компоненты"
        title="Библиотека материалов и состояний."
        description="Не коллекция ради коллекции: здесь только то, что повторяется в рабочих интерфейсах devkit — от строки решения владельца до доказательства и стеклянной модалки."
        actions={<><Badge tone="violet">20+ экспортов</Badge><Badge tone="teal">React + AntD</Badge></>}
      />

      <section className="comp-section">
        <div className="ov-section-head"><div><div className="dk-eyebrow">01 · Действия</div><h2>Кнопки</h2></div><span className="ov-section-note">4 варианта · 3 размера · icon / loading / block</span></div>
        <GlassPanel padding="md" className="comp-demo-panel">
          <div className="comp-button-row">
            <Button variant="primary" icon={<PlusOutlined />} onClick={() => notifyOwner('Новый тикет создан')}>Основное действие</Button>
            <Button variant="glass" icon={<DownloadOutlined />}>Стеклянная</Button>
            <Button variant="ghost" icon={<ArrowRightOutlined />}>Тихая</Button>
            <Button variant="success" icon={<CheckCircleOutlined />}>Утвердить</Button>
            <Button variant="danger" icon={<DeleteOutlined />}>Удалить</Button>
            <Button variant="glass" loading>Сохраняем</Button>
          </div>
          <div className="comp-button-row comp-button-row-sub">
            <Button variant="primary" size="sm">Small</Button>
            <Button variant="glass">Medium</Button>
            <Button variant="glass" size="lg">Large</Button>
            <Button variant="primary" disabled icon={<RocketOutlined />}>Недоступно</Button>
            <Button variant="glass" iconAfter={<ArrowRightOutlined />}>С иконкой после</Button>
          </div>
        </GlassPanel>
      </section>

      <section className="comp-section">
        <div className="ov-section-head"><div><div className="dk-eyebrow">02 · Идентичность и статус</div><h2>Метки, участники, проекты</h2></div><span className="ov-section-note">смысл не только цветом</span></div>
        <div className="comp-grid-two">
          <GlassPanel padding="md">
            <div className="comp-sub-title">Тон и состояние</div>
            <div className="comp-wrap">
              <Badge tone="ok" dot>Подтверждено</Badge>
              <Badge tone="warn">Ждёт решения</Badge>
              <Badge tone="danger">Отклонено</Badge>
              <Badge tone="info">Research</Badge>
              <Badge tone="violet">Inbox</Badge>
              <Badge tone="neutral">Backlog</Badge>
            </div>
            <div className="comp-wrap comp-wrap-spaced">
              <StatusPill tone="teal">Release · готова</StatusPill>
              <StatusPill tone="amber">Review · в работе</StatusPill>
              <StatusPill tone="ok">Deployed</StatusPill>
              <StatusPill tone="violet">Inbox</StatusPill>
            </div>
          </GlassPanel>
          <GlassPanel padding="md">
            <div className="comp-sub-title">Проекты, харнесы, люди</div>
            <div className="comp-identity-row">
              <Monogram code="AP" color="#5b5ce6" soft="rgba(91, 92, 230, 0.12)" />
              <Monogram code="AT" color="#128b70" soft="rgba(18, 139, 112, 0.12)" />
              <Monogram code="DV" color="#d16a2e" soft="rgba(209, 106, 46, 0.12)" />
              <span className="comp-divider" />
              <HarnessAvatar kind="dsh" size={34} />
              <HarnessAvatar kind="codex" size={34} />
              <HarnessAvatar kind="freehand" size={34} />
              <span className="comp-divider" />
              <Avatar name="Алексей Владелец" />
              <Avatar name="Мария" tone="dark" />
              <Avatar name="Codex" tone="soft" />
            </div>
          </GlassPanel>
        </div>
      </section>

      <section className="comp-section">
        <div className="ov-section-head"><div><div className="dk-eyebrow">03 · Ввод</div><h2>Поля и формы</h2></div><span className="ov-section-note">AntD под стеклом · доступные label и error</span></div>
        <div className="comp-grid-two comp-form-grid">
          <GlassPanel padding="md">
            <div className="comp-form-row">
              <TextField label="Имя владельца" value={name} onChange={setName} prefix={<Avatar name={name || 'A'} size={21} />} hint="Отображается в шапке и уведомлениях" />
              <SelectField
                label="Роль"
                value={role}
                onChange={setRole}
                options={[
                  { value: 'owner', label: 'Владелец продукта' },
                  { value: 'architect', label: 'Архитектор' },
                  { value: 'reviewer', label: 'Ревьюер' },
                ]}
                hint="Владелец всегда один"
              />
            </div>
            <div className="comp-form-row comp-form-row-single">
              <TextField label="Проверка ошибки" value="неверный-адрес" error="Нужен http(s)-адрес или путь от корня." />
              <SearchField value={query} onChange={setQuery} placeholder="Найти тикет или заметку…" />
            </div>
            <TextAreaField
              label="Сообщение агенту"
              value={comment}
              onChange={setComment}
              placeholder="Опишите, что должно измениться…"
              maxLength={240}
              showCount
              hint="Черновик останется на VPS до синхронизации с ПК."
            />
            <div className="comp-switch-pair">
              <CheckboxField label="Уведомлять о готовности" hint="Когда PR собран и проверки зелёные" checked={notify} onChange={setNotify} />
              <SwitchField label="Напоминать о решениях" hint="Один раз в день" checked={remind} onChange={setRemind} />
            </div>
          </GlassPanel>
          <GlassPanel padding="md" className="comp-state-card">
            <div className="dk-eyebrow">Состояние формы</div>
            <h3>Данные, которые вы ввели</h3>
            <div className="comp-state-list">
              <div><span>Имя</span><strong>{name || '—'}</strong></div>
              <div><span>Роль</span><strong>{role === 'owner' ? 'Владелец продукта' : role === 'architect' ? 'Архитектор' : 'Ревьюер'}</strong></div>
              <div><span>Поиск</span><strong>{query || 'пустой запрос'}</strong></div>
              <div><span>Уведомления</span><strong>{notify ? 'включены' : 'выключены'}</strong></div>
              <div><span>Напоминания</span><strong>{remind ? 'включены' : 'выключены'}</strong></div>
            </div>
            <Alert tone="info" title="Поведение — AntD, вид — kit">Фокус, клавиатура, валидация и выпадающие списки приходят из Ant Design. Мы отвечаем только за токены и материал.</Alert>
          </GlassPanel>
        </div>
      </section>

      <section className="comp-section">
        <div className="ov-section-head"><div><div className="dk-eyebrow">04 · Метрики</div><h2>Числа с контекстом</h2></div><span className="ov-section-note">значение · подпись · тренд</span></div>
        <div className="comp-metric-grid">
          <MetricCard label="В работе" value="10" caption="3 харнеса · +2 за неделю" icon={<SearchOutlined />} tone="violet" spark={[3, 5, 4, 6, 5, 8, 7, 10]} />
          <MetricCard label="Ждут вашего решения" value="3" caption="1 выпуск · 2 тикета" icon={<CheckCircleOutlined />} tone="amber" />
          <MetricCard label="Выпущено" value="4" caption="+2 за последние 7 дней" icon={<RocketOutlined />} tone="green" spark={[2, 2, 3, 2, 4, 3, 4, 4]} />
          <MetricCard label="Покрытие требований" value="88" suffix="%" caption="цель 90%" icon={<ThunderboltOutlined />} tone="blue" spark={[6, 7, 6, 8, 7, 9, 8, 9]} />
        </div>
        <GlassPanel padding="md" className="comp-progress-strip">
          <div className="comp-progress-item"><ProgressRing value={94} size={68} stroke={6} /><div><strong>94%</strong><span>требований подтверждено</span></div></div>
          <div className="comp-progress-item"><ProgressRing value={64} size={52} stroke={5} color="var(--dk-warn)"><strong>64<small>%</small></strong></ProgressRing><div><strong>Идёт разработка</strong><span>AP-146 · Codex</span></div></div>
          <div className="comp-progress-item"><Spinner label="Агент собирает доказательства…" /></div>
          <div className="comp-progress-item comp-progress-item-end"><Badge tone="ok" dot>живое обновление</Badge></div>
        </GlassPanel>
      </section>

      <section className="comp-section">
        <div className="ov-section-head"><div><div className="dk-eyebrow">05 · Решения</div><h2>Очередь и гейт выпуска</h2></div><span className="ov-section-note">только владелец · привязка к ревизии</span></div>
        <div className="comp-grid-two comp-gate-grid">
          <GlassPanel padding="md" className="comp-decisions-demo">
            <div className="dk-eyebrow">Только ваши решения</div>
            <h3 className="comp-inner-title">Ждут вашего ответа</h3>
            <DecisionRow
              kind="release"
              meta="Atlas Personal · PR #48 · ревью approve · CI 4/4"
              title="Экспорт выписки в PDF"
              description="Добавить экспорт выбранного счёта за период в PDF."
              actions={<><Button variant="glass" size="sm">Открыть</Button><Button variant="success" size="sm" icon={<CheckCircleOutlined />} onClick={() => notifyOwner('Выпуск утверждён на VPS')}>Утвердить</Button></>}
            />
            <DecisionRow
              kind="ticket"
              meta="Atlas Personal · сформирован Inbox · 12 минут назад"
              title="Регулярные переводы между счетами"
              description="Настроить автоматический перевод по расписанию."
              actions={<><Button variant="glass" size="sm">Открыть</Button><Button variant="success" size="sm" icon={<CheckCircleOutlined />} onClick={() => notifyOwner('Тикет передан в Research')}>Утвердить</Button></>}
            />
            <div className="comp-decision-note"><SafetyCertificateOutlined /> Решение сохраняется на VPS и применяется на ПК при синхронизации.</div>
          </GlassPanel>
          <GateChecklist
            eyebrow="Ваше решение · выпуск"
            title="Выпускаем изменения?"
            description="Утверждение относится к head a83f2c4. Новый коммит потребует нового решения."
            items={[
              { label: 'Ревьюер: approve', detail: '0 блокирующих · 2 неблокирующих замечания', state: 'ok' },
              { label: 'CI на PR: 4/4', detail: 'Проверки зелёные на a83f2c4', state: 'ok' },
              { label: 'Ветка актуальна', detail: 'merge без обхода защиты', state: 'ok' },
              { label: 'Ваше утверждение', detail: 'Привяжется к head a83f2c4', state: 'wait' },
            ]}
            footer={<><strong>После решения:</strong> релизный агент → merge в main → CI на main → deploy на VPS.</>}
          >
            <Button variant="primary" block icon={<CheckCircleOutlined />} onClick={() => notifyOwner('Выпуск утверждён. Решение ждёт синхронизации с ПК.')}>Утвердить выпуск</Button>
          </GateChecklist>
        </div>
      </section>

      <section className="comp-section">
        <div className="ov-section-head"><div><div className="dk-eyebrow">06 · Доказательства</div><h2>Что подтверждает результат</h2></div><span className="ov-section-note">Playwright · тесты · CI · security</span></div>
        <div className="comp-evidence-grid">
          {[
            { id: 'evidence-1', kind: 'playwright' as const, title: 'Экспорт выписки за месяц', description: 'Пользователь выбирает счёт и период, получает PDF с корректными итогами.', meta: 'Chromium 143 · 18 шагов · 8,4 с' },
            { id: 'evidence-2', kind: 'tests' as const, title: 'Модульные тесты pdf-export', description: 'Формирование секций, итогов, валюты и экранирование данных.', meta: '14 тестов · 92% изменённых строк' },
            { id: 'evidence-3', kind: 'ci' as const, title: 'CI pull request #48', description: 'Lint, types, unit и e2e завершены на точной ревизии кандидата.', meta: 'run #4812 · head a83f2c4' },
            { id: 'evidence-4', kind: 'security' as const, title: 'Проверка безопасности', description: 'PDF не раскрывает чужие счета, ссылки одноразовые и с TTL.', meta: '0 critical · 0 high' },
          ].map((item) => (
            <EvidenceTile
              key={item.id}
              kind={item.kind}
              title={item.title}
              description={item.description}
              meta={item.meta}
              active={activeEvidence === item.id}
              onClick={() => setActiveEvidence(item.id)}
            />
          ))}
        </div>
        <div className="comp-grid-two comp-checklist-grid">
          <GlassPanel padding="md">
            <div className="dk-eyebrow">Чек-лист</div>
            <h3 className="comp-inner-title">Перед выпуском</h3>
            <Checklist
              title="Чек-лист из заметки"
              items={checklist}
              onToggle={(id) => setChecklist((items) => items.map((item) => item.id === id ? { ...item, done: !item.done } : item))}
            />
          </GlassPanel>
          <div className="comp-feedback-stack">
            <Alert tone="ok" title="5 из 5 доказательств пройдено">Артефакты привязаны к текущей ревизии.</Alert>
            <Alert tone="warn" title="CI ещё выполняется">Новый коммит отменит предыдущее подтверждение.</Alert>
            <GlassPanel padding="sm" className="comp-empty-demo"><EmptyState icon={<CheckCircleOutlined />} title="Очередь решений пуста" description="Когда появится вопрос, он окажется здесь."/><Button variant="glass" size="sm">Вернуться в обзор</Button></GlassPanel>
          </div>
        </div>
      </section>

      <section className="comp-section">
        <div className="ov-section-head"><div><div className="dk-eyebrow">07 · Ant Design под стеклом</div><h2>Поведение библиотеки, материал kit</h2></div><span className="ov-section-note">Tabs · Table · Modal · Popover · Tooltip</span></div>
        <GlassPanel padding="md" className="comp-antd-panel">
          <Tabs
            defaultActiveKey="table"
            items={[
              {
                key: 'table',
                label: 'Таблица',
                children: (
                  <Table
                    size="small"
                    pagination={false}
                    rowKey="key"
                    dataSource={tableRows}
                    columns={[
                      { title: 'ID', dataIndex: 'ticket', width: 82, render: (value: string) => <span className="ticket-id">{value}</span> },
                      { title: 'Тикет', dataIndex: 'title', render: (value: string) => <strong>{value}</strong> },
                      { title: 'Этап', dataIndex: 'stage', width: 138, render: (value: string) => <StatusPill tone={value === 'release' ? 'teal' : value === 'development' ? 'amber' : 'violet'}>{value}</StatusPill> },
                      { title: 'Харнес', dataIndex: 'owner', width: 105, render: (value: string) => <span className="comp-table-harness"><HarnessAvatar kind={value.toLowerCase() as 'dsh' | 'codex' | 'freehand'} size={23} /> {value}</span> },
                      { title: 'Доказательства', dataIndex: 'coverage', width: 128 },
                    ]}
                  />
                ),
              },
              {
                key: 'layers',
                label: 'Слои и правила',
                children: (
                  <div className="comp-rules-grid">
                    <div><CheckCircleOutlined /><div><strong>AntD — поведение</strong><span>Tabs, Table, Modal, Popover, Tooltip, Select, Input, DatePicker.</span></div></div>
                    <div><CheckCircleOutlined /><div><strong>Kit — токены и материал</strong><span>ConfigProvider + CSS-переменные + стеклянные поверхности.</span></div></div>
                    <div><CheckCircleOutlined /><div><strong>Продукт — композиция</strong><span>Собирает экран из kit и AntD, не переопределяя токены точечно.</span></div></div>
                  </div>
                ),
              },
            ]}
          />
          <div className="comp-overlays-row">
            <AntButton onClick={() => setModalOpen(true)}>Открыть стеклянную Modal</AntButton>
            <Popover title="Фильтр" content={<div className="comp-popover-copy">Здесь может быть форма фильтров или подсказка по колонке.</div>} trigger="click">
              <AntButton>Popover</AntButton>
            </Popover>
            <Tooltip title="Подсказка появляется по наведению и доступна с клавиатуры">
              <AntButton>Tooltip</AntButton>
            </Tooltip>
          </div>
        </GlassPanel>
        <Modal
          open={modalOpen}
          title="Стеклянная модалка"
          onCancel={() => setModalOpen(false)}
          footer={null}
          width={460}
          centered
        >
          <p className="comp-modal-copy">AntD отвечает за фокус-трап, Escape и возврат фокуса. Материал берётся из токенов текущей темы.</p>
          <Card padding="sm" title="Решение уйдёт на ПК" subtitle="Синхронизация">
            <div className="comp-modal-note"><CheckCircleOutlined /> После подтверждения решение сохранится на VPS и применится при следующем синке.</div>
          </Card>
          <div className="comp-modal-actions">
            <Button variant="ghost" onClick={() => setModalOpen(false)}>Отмена</Button>
            <Button variant="primary" icon={<CheckCircleOutlined />} onClick={() => { setModalOpen(false); notifyOwner('Подтверждено'); }}>Подтвердить</Button>
          </div>
        </Modal>
      </section>
    </>
  );
}
