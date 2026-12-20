import { useState } from 'react';
import { App as AntApp } from 'antd';
import {
  BankOutlined,
  CarOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  CoffeeOutlined,
  ShoppingOutlined,
} from '@ant-design/icons';
import {
  Badge,
  Button,
  Dataset,
  GanttChart,
  GlassPanel,
  HarnessAvatar,
  KanbanBoard,
  MetricCard,
  PageHeader,
  StatusPill,
} from '@xaylpq/ui-kit';
import type { DatasetColumn, GanttItem, HarnessKind, KanbanColumn } from '@xaylpq/ui-kit';

interface Operation {
  id: string;
  date: string;
  merchant: string;
  account: string;
  category: string;
  amount: number;
  status: 'confirmed' | 'pending' | 'declined';
}

const operations: Operation[] = [
  { id: 'op-1', date: '2026-12-20', merchant: 'Яндекс Маркет', account: 'Т-Банк · Black', category: 'Покупки', amount: -8420, status: 'confirmed' },
  { id: 'op-2', date: '2026-12-20', merchant: 'Кофейня «Полка»', account: 'Т-Банк · Black', category: 'Кафе и рестораны', amount: -480, status: 'confirmed' },
  { id: 'op-3', date: '2026-12-19', merchant: 'Зарплата', account: 'Сбербанк · Основной', category: 'Доход', amount: 148000, status: 'confirmed' },
  { id: 'op-4', date: '2026-12-19', merchant: 'Яндекс Go', account: 'Т-Банк · Black', category: 'Транспорт', amount: -745, status: 'confirmed' },
  { id: 'op-5', date: '2026-12-18', merchant: 'ВкусВилл', account: 'Т-Банк · Black', category: 'Продукты', amount: -2284, status: 'confirmed' },
  { id: 'op-6', date: '2026-12-18', merchant: 'Аренда квартиры', account: 'Сбербанк · Основной', category: 'Жильё', amount: -65000, status: 'pending' },
  { id: 'op-7', date: '2026-12-17', merchant: 'Яндекс Музыка', account: 'Т-Банк · Black', category: 'Развлечения', amount: -399, status: 'confirmed' },
  { id: 'op-8', date: '2026-12-17', merchant: 'Аптека «Здоровье»', account: 'Т-Банк · Black', category: 'Здоровье', amount: -1630, status: 'pending' },
  { id: 'op-9', date: '2026-12-16', merchant: 'Кинопоиск', account: 'Т-Банк · Black', category: 'Развлечения', amount: -499, status: 'declined' },
  { id: 'op-10', date: '2026-12-16', merchant: 'Перевод маме', account: 'Сбербанк · Основной', category: 'Переводы', amount: -15000, status: 'confirmed' },
  { id: 'op-11', date: '2026-12-15', merchant: 'Яндекс Заправки', account: 'Т-Банк · Black', category: 'Транспорт', amount: -3800, status: 'confirmed' },
  { id: 'op-12', date: '2026-12-15', merchant: 'Доставка «Самокат»', account: 'Т-Банк · Black', category: 'Продукты', amount: -1860, status: 'confirmed' },
];

const numberFormat = new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 });
const dateFormat = new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'short' });

const statusMeta: Record<Operation['status'], { label: string; tone: 'ok' | 'warn' | 'danger' }> = {
  confirmed: { label: 'Подтверждено', tone: 'ok' },
  pending: { label: 'Ожидает', tone: 'warn' },
  declined: { label: 'Отклонено', tone: 'danger' },
};

const columns: DatasetColumn<Operation>[] = [
  {
    key: 'merchant',
    label: 'Операция',
    width: 250,
    sortValue: (row) => row.merchant,
    render: (row) => (
      <div className="planning-operation">
        <span className="planning-operation-icon"><BankOutlined /></span>
        <span><strong>{row.merchant}</strong><small>{row.account}</small></span>
      </div>
    ),
  },
  { key: 'category', label: 'Категория', width: 155, sortValue: (row) => row.category, render: (row) => <Badge tone="neutral">{row.category}</Badge> },
  { key: 'date', label: 'Дата', width: 93, sortValue: (row) => new Date(`${row.date}T12:00:00`).getTime(), render: (row) => <span className="planning-date">{dateFormat.format(new Date(`${row.date}T12:00:00`))}</span> },
  { key: 'amount', label: 'Сумма', width: 126, align: 'right', sortValue: (row) => row.amount, render: (row) => <strong className={`planning-amount ${row.amount > 0 ? 'is-income' : ''}`}>{numberFormat.format(row.amount)}</strong> },
  { key: 'status', label: 'Статус', width: 128, sortValue: (row) => row.status, render: (row) => <StatusPill tone={statusMeta[row.status].tone}>{statusMeta[row.status].label}</StatusPill> },
];

interface BoardItem {
  id: string;
  title: string;
  description: string;
  column: string;
  harness: HarnessKind;
  owner: string;
  priority: 'high' | 'medium' | 'low';
  progress: number;
}

const boardColumns: KanbanColumn[] = [
  { id: 'inbox', title: 'Inbox', hint: 'черновики', tone: 'violet' },
  { id: 'research', title: 'Research', hint: 'требования', tone: 'blue' },
  { id: 'development', title: 'Разработка', hint: 'в работе', tone: 'amber' },
  { id: 'review', title: 'Ревью', hint: 'проверка', tone: 'pink' },
  { id: 'release', title: 'К выпуску', hint: 'решение', tone: 'teal' },
];

const initialBoard: BoardItem[] = [
  { id: 'AP-157', title: 'Регулярные переводы между счетами', description: 'Правило перевода по расписанию с прогнозом следующего запуска.', column: 'inbox', harness: 'codex', owner: 'Inbox-агент', priority: 'high', progress: 100 },
  { id: 'AT-76', title: 'Карта связей датасета', description: 'Интерактивный граф таблиц и направленных связей между полями.', column: 'inbox', harness: 'freehand', owner: 'Inbox-агент', priority: 'medium', progress: 100 },
  { id: 'AP-151', title: 'Уведомления о превышении бюджета', description: 'Уточняем, считать ли лимит за календарный месяц или 30 дней.', column: 'research', harness: 'freehand', owner: 'Research-агент', priority: 'medium', progress: 46 },
  { id: 'AP-146', title: 'Умные правила категоризации', description: 'Правила «мерчант → категория» и запоминание выбора пользователя.', column: 'development', harness: 'codex', owner: 'Разработчик', priority: 'medium', progress: 64 },
  { id: 'DV-88', title: 'Контур владельца на VPS', description: 'Витрина прогресса, заметки и решения — без исполнения команд.', column: 'development', harness: 'dsh', owner: 'Разработчик', priority: 'high', progress: 58 },
  { id: 'AP-150', title: 'Поиск по операциям', description: 'Ревьюер нашёл блокирующий вопрос по пустой строке поиска.', column: 'review', harness: 'dsh', owner: 'Ревьюер', priority: 'medium', progress: 100 },
  { id: 'AP-142', title: 'Экспорт выписки в PDF', description: '3 из 3 требований подтверждено · CI 4/4 · ревью approve.', column: 'release', harness: 'dsh', owner: 'Релизный агент', priority: 'high', progress: 100 },
];

const ganttItems: (GanttItem & { id: string; title: string })[] = [
  { id: 'AP-154', title: 'Регулярные переводы', subtitle: 'Inbox → Research', start: '2026-12-14', end: '2026-12-25', progress: 100, tone: 'teal' },
  { id: 'AP-150', title: 'Поиск по операциям', subtitle: 'AP-150 · ревью', start: '2026-12-17', end: '2026-12-23', progress: 100, tone: 'violet' },
  { id: 'AP-146', title: 'Умные правила категоризации', subtitle: 'Codex · 64%', start: '2026-12-17', end: '2027-01-07', progress: 64, tone: 'amber' },
  { id: 'AP-151', title: 'Уведомления о бюджете', subtitle: 'AP-151 · Research', start: '2026-12-19', end: '2026-12-30', progress: 46, tone: 'blue' },
  { id: 'DV-88', title: 'Контур владельца на VPS', subtitle: 'DSH · 58%', start: '2026-12-21', end: '2027-01-15', progress: 58, tone: 'pink' },
  { id: 'AT-71', title: 'Навигация по доменам', subtitle: 'DSH · 72%', start: '2026-12-12', end: '2027-01-03', progress: 72, tone: 'green' },
];

export function Planning() {
  const { message } = AntApp.useApp();
  const [board, setBoard] = useState(initialBoard);

  const moveCard = (key: string, toColumn: string) => {
    setBoard((current) => current.map((item) => item.id === key ? { ...item, column: toColumn } : item));
    const item = board.find((candidate) => candidate.id === key);
    const column = boardColumns.find((candidate) => candidate.id === toColumn);
    if (item && column) message.success(`${item.id} перемещён в «${column.title}»`);
  };

  return (
    <>
      <PageHeader
        eyebrow="Данные и планирование"
        title="Данные. Доска. Время."
        description="Три рабочих представления из Atlas и прототипа devkit, теперь в одном материале: таблица-датасет, Kanban-доска с drag-and-drop и Gantt-шкала по датам."
        actions={<><Badge tone="violet" dot>Dataset</Badge><Badge tone="amber" dot>Kanban</Badge><Badge tone="teal" dot>Gantt</Badge></>}
      />

      <div className="planning-intro-grid">
        <MetricCard label="Dataset" value="12" caption="операций · поиск, сортировка, группы, колонки" icon={<ShoppingOutlined />} tone="violet" />
        <MetricCard label="Kanban" value="7" caption="карточек · 5 колонок · drag-and-drop" icon={<CheckCircleOutlined />} tone="amber" />
        <MetricCard label="Gantt" value="6" caption="задач · прогресс · линия «сегодня»" icon={<ClockCircleOutlined />} tone="teal" />
      </div>

      <section className="layout-section">
        <div className="ov-section-head"><div><div className="dk-eyebrow">Компонент · Dataset</div><h2>Таблица, которая отвечает на вопросы</h2></div><span className="ov-section-note">поиск · сортировка · группы · видимые колонки · пагинация</span></div>
        <GlassPanel padding="md" className="planning-dataset-panel">
          <div className="planning-panel-head">
            <div><strong>Операции за декабрь</strong><small>Atlas Personal · демо-датасет</small></div>
            <span className="planning-bank"><BankOutlined /> 2 счёта · 4 категории</span>
          </div>
          <Dataset
            rows={operations}
            columns={columns}
            rowKey={(row) => row.id}
            searchText={(row) => `${row.merchant} ${row.category} ${row.account} ${row.date}`}
            searchPlaceholder="Найти операцию, категорию или счёт…"
            initialSort={{ key: 'date', dir: 'desc' }}
            groupBy={(row) => row.status}
            groupLabel={(key) => statusMeta[key as Operation['status']].label}
            pageSize={5}
            caption="12 операций · декабрь 2026"
            onRowClick={(row) => message.info(`Операция ${row.merchant} · ${numberFormat.format(row.amount)}`)}
          />
        </GlassPanel>
      </section>

      <section className="layout-section">
        <div className="ov-section-head"><div><div className="dk-eyebrow">Компонент · Kanban</div><h2>Доска, на которой задача двигается</h2></div><span className="ov-section-note">drag-and-drop · поиск · selector для клавиатуры и касания</span></div>
        <GlassPanel padding="md" className="planning-kanban-panel">
          <div className="planning-panel-head">
            <div><strong>Поток задач · Atlas Personal + Devkit</strong><small>перетащите карточку или выберите колонку в её нижней строке</small></div>
            <span className="planning-board-legend"><i className="planning-legend-dot planning-legend-high" /> высокий <i className="planning-legend-dot planning-legend-medium" /> средний <i className="planning-legend-dot planning-legend-low" /> низкий</span>
          </div>
          <KanbanBoard
            columns={boardColumns}
            items={board}
            getKey={(item) => item.id}
            getColumn={(item) => item.column}
            searchText={(item) => `${item.id} ${item.title} ${item.description} ${item.owner}`}
            onMove={moveCard}
            renderCard={(item) => (
              <div className="planning-board-card">
                <div className="planning-board-card-top"><span className="ticket-id">{item.id}</span><Badge tone={item.priority === 'high' ? 'pink' : item.priority === 'medium' ? 'amber' : 'neutral'}>{item.priority === 'high' ? 'высокий' : item.priority === 'medium' ? 'средний' : 'низкий'}</Badge></div>
                <strong>{item.title}</strong>
                <p>{item.description}</p>
                <div className="planning-board-card-agent"><HarnessAvatar kind={item.harness} size={21} /><span>{item.owner}</span><span className="planning-board-card-progress">{item.progress}%</span></div>
                <span className="planning-progress-track"><i style={{ width: `${item.progress}%` }} /></span>
              </div>
            )}
          />
        </GlassPanel>
      </section>

      <section className="layout-section">
        <div className="ov-section-head"><div><div className="dk-eyebrow">Компонент · Gantt</div><h2>Время как первый класс</h2></div><span className="ov-section-note">диапазон из дат · прогресс · клик по задаче</span></div>
        <GlassPanel padding="md" className="planning-gantt-panel">
          <div className="planning-panel-head">
            <div><strong>План · декабрь 2026 — январь 2027</strong><small>даты и прогресс — из задач; «сегодня» — 20 декабря 2026</small></div>
            <span className="planning-gantt-legend"><span><i /> выполнено</span><span><i /> в работе</span><span><i className="is-today" /> сегодня</span></span>
          </div>
          <GanttChart
            items={ganttItems}
            today="2026-12-20T12:00:00+03:00"
            onItemClick={(item) => message.info(`Открыт тикет ${item.id}: ${item.title}`)}
          />
          <div className="planning-gantt-foot">
            <span><CarOutlined /> Транспорт и покупки — в Dataset выше</span>
            <span><CoffeeOutlined /> Gantt не зависит от роутера и API: только даты, прогресс и тон</span>
          </div>
        </GlassPanel>
      </section>

      <GlassPanel tone="dark" padding="md" className="planning-note">
        <div><div className="dk-eyebrow">В пакете</div><h3>Dataset · KanbanBoard · GanttChart</h3></div>
        <p>Все три компонента экспортируются из <code>@xaylpq/ui-kit</code> с типами и используют те же токены материала. В приложение уходят данные и колбэки — без привязки к API, роутеру или домену Atlas.</p>
        <Button variant="glass" icon={<ClockCircleOutlined />}>Следующий шаг — подключение к данным</Button>
      </GlassPanel>
    </>
  );
}
