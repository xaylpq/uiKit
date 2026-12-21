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
import { t } from '../l10n';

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
  { id: 'op-1', date: '2026-12-20', merchant: t('ref.planning.merchant.yandexMarket'), account: t('ref.planning.account.tbankBlack'), category: t('ref.planning.category.shopping'), amount: -8420, status: 'confirmed' },
  { id: 'op-2', date: '2026-12-20', merchant: t('ref.planning.merchant.coffeePolka'), account: t('ref.planning.account.tbankBlack'), category: t('ref.planning.category.cafe'), amount: -480, status: 'confirmed' },
  { id: 'op-3', date: '2026-12-19', merchant: t('ref.planning.merchant.salary'), account: t('ref.planning.account.sberMain'), category: t('ref.planning.category.income'), amount: 148000, status: 'confirmed' },
  { id: 'op-4', date: '2026-12-19', merchant: t('ref.planning.merchant.yandexGo'), account: t('ref.planning.account.tbankBlack'), category: t('ref.planning.category.transport'), amount: -745, status: 'confirmed' },
  { id: 'op-5', date: '2026-12-18', merchant: t('ref.planning.merchant.vkusvill'), account: t('ref.planning.account.tbankBlack'), category: t('ref.planning.category.groceries'), amount: -2284, status: 'confirmed' },
  { id: 'op-6', date: '2026-12-18', merchant: t('ref.planning.merchant.rent'), account: t('ref.planning.account.sberMain'), category: t('ref.planning.category.housing'), amount: -65000, status: 'pending' },
  { id: 'op-7', date: '2026-12-17', merchant: t('ref.planning.merchant.yandexMusic'), account: t('ref.planning.account.tbankBlack'), category: t('ref.planning.category.entertainment'), amount: -399, status: 'confirmed' },
  { id: 'op-8', date: '2026-12-17', merchant: t('ref.planning.merchant.pharmacy'), account: t('ref.planning.account.tbankBlack'), category: t('ref.planning.category.health'), amount: -1630, status: 'pending' },
  { id: 'op-9', date: '2026-12-16', merchant: t('ref.planning.merchant.kinopoisk'), account: t('ref.planning.account.tbankBlack'), category: t('ref.planning.category.entertainment'), amount: -499, status: 'declined' },
  { id: 'op-10', date: '2026-12-16', merchant: t('ref.planning.merchant.transferMom'), account: t('ref.planning.account.sberMain'), category: t('ref.planning.category.transfers'), amount: -15000, status: 'confirmed' },
  { id: 'op-11', date: '2026-12-15', merchant: t('ref.planning.merchant.yandexFuel'), account: t('ref.planning.account.tbankBlack'), category: t('ref.planning.category.transport'), amount: -3800, status: 'confirmed' },
  { id: 'op-12', date: '2026-12-15', merchant: t('ref.planning.merchant.samokat'), account: t('ref.planning.account.tbankBlack'), category: t('ref.planning.category.groceries'), amount: -1860, status: 'confirmed' },
];

const numberFormat = new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 });
const dateFormat = new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'short' });

const statusMeta: Record<Operation['status'], { label: string; tone: 'ok' | 'warn' | 'danger' }> = {
  confirmed: { label: t('ref.planning.status.confirmed'), tone: 'ok' },
  pending: { label: t('ref.planning.status.pending'), tone: 'warn' },
  declined: { label: t('ref.planning.status.declined'), tone: 'danger' },
};

const columns: DatasetColumn<Operation>[] = [
  {
    key: 'merchant',
    label: t('ref.planning.columns.operation'),
    width: 250,
    sortValue: (row) => row.merchant,
    render: (row) => (
      <div className="planning-operation">
        <span className="planning-operation-icon"><BankOutlined /></span>
        <span><strong>{row.merchant}</strong><small>{row.account}</small></span>
      </div>
    ),
  },
  { key: 'category', label: t('ref.planning.columns.category'), width: 155, sortValue: (row) => row.category, render: (row) => <Badge tone="neutral">{row.category}</Badge> },
  { key: 'date', label: t('ref.planning.columns.date'), width: 93, sortValue: (row) => new Date(`${row.date}T12:00:00`).getTime(), render: (row) => <span className="planning-date">{dateFormat.format(new Date(`${row.date}T12:00:00`))}</span> },
  { key: 'amount', label: t('ref.planning.columns.amount'), width: 126, align: 'right', sortValue: (row) => row.amount, render: (row) => <strong className={`planning-amount ${row.amount > 0 ? 'is-income' : ''}`}>{numberFormat.format(row.amount)}</strong> },
  { key: 'status', label: t('ref.planning.columns.status'), width: 128, sortValue: (row) => row.status, render: (row) => <StatusPill tone={statusMeta[row.status].tone}>{statusMeta[row.status].label}</StatusPill> },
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
  { id: 'inbox', title: 'Inbox', hint: t('ref.planning.board.inboxHint'), tone: 'violet' },
  { id: 'research', title: 'Research', hint: t('ref.planning.board.researchHint'), tone: 'blue' },
  { id: 'development', title: t('ref.planning.board.developmentTitle'), hint: t('ref.planning.board.developmentHint'), tone: 'amber' },
  { id: 'review', title: t('ref.planning.board.reviewTitle'), hint: t('ref.planning.board.reviewHint'), tone: 'pink' },
  { id: 'release', title: t('ref.planning.board.releaseTitle'), hint: t('ref.planning.board.releaseHint'), tone: 'teal' },
];

const initialBoard: BoardItem[] = [
  { id: 'AP-157', title: t('ref.planning.board.ap157.title'), description: t('ref.planning.board.ap157.description'), column: 'inbox', harness: 'codex', owner: t('ref.planning.owner.inboxAgent'), priority: 'high', progress: 100 },
  { id: 'AT-76', title: t('ref.planning.board.at76.title'), description: t('ref.planning.board.at76.description'), column: 'inbox', harness: 'freehand', owner: t('ref.planning.owner.inboxAgent'), priority: 'medium', progress: 100 },
  { id: 'AP-151', title: t('ref.planning.board.ap151.title'), description: t('ref.planning.board.ap151.description'), column: 'research', harness: 'freehand', owner: t('ref.planning.owner.researchAgent'), priority: 'medium', progress: 46 },
  { id: 'AP-146', title: t('ref.planning.board.ap146.title'), description: t('ref.planning.board.ap146.description'), column: 'development', harness: 'codex', owner: t('ref.planning.owner.developer'), priority: 'medium', progress: 64 },
  { id: 'DV-88', title: t('ref.planning.board.dv88.title'), description: t('ref.planning.board.dv88.description'), column: 'development', harness: 'dsh', owner: t('ref.planning.owner.developer'), priority: 'high', progress: 58 },
  { id: 'AP-150', title: t('ref.planning.board.ap150.title'), description: t('ref.planning.board.ap150.description'), column: 'review', harness: 'dsh', owner: t('ref.planning.owner.reviewer'), priority: 'medium', progress: 100 },
  { id: 'AP-142', title: t('ref.planning.board.ap142.title'), description: t('ref.planning.board.ap142.description'), column: 'release', harness: 'dsh', owner: t('ref.planning.owner.releaseAgent'), priority: 'high', progress: 100 },
];

const ganttItems: (GanttItem & { id: string; title: string })[] = [
  { id: 'AP-154', title: t('ref.planning.gantt.ap154.title'), subtitle: 'Inbox → Research', start: '2026-12-14', end: '2026-12-25', progress: 100, tone: 'teal' },
  { id: 'AP-150', title: t('ref.planning.gantt.ap150.title'), subtitle: t('ref.planning.gantt.ap150.subtitle'), start: '2026-12-17', end: '2026-12-23', progress: 100, tone: 'violet' },
  { id: 'AP-146', title: t('ref.planning.gantt.ap146.title'), subtitle: 'Codex · 64%', start: '2026-12-17', end: '2027-01-07', progress: 64, tone: 'amber' },
  { id: 'AP-151', title: t('ref.planning.gantt.ap151.title'), subtitle: 'AP-151 · Research', start: '2026-12-19', end: '2026-12-30', progress: 46, tone: 'blue' },
  { id: 'DV-88', title: t('ref.planning.gantt.dv88.title'), subtitle: 'DSH · 58%', start: '2026-12-21', end: '2027-01-15', progress: 58, tone: 'pink' },
  { id: 'AT-71', title: t('ref.planning.gantt.at71.title'), subtitle: 'DSH · 72%', start: '2026-12-12', end: '2027-01-03', progress: 72, tone: 'green' },
];

export function Planning() {
  const { message } = AntApp.useApp();
  const [board, setBoard] = useState(initialBoard);

  const moveCard = (key: string, toColumn: string) => {
    setBoard((current) => current.map((item) => item.id === key ? { ...item, column: toColumn } : item));
    const item = board.find((candidate) => candidate.id === key);
    const column = boardColumns.find((candidate) => candidate.id === toColumn);
    if (item && column) message.success(t('ref.planning.kanban.moved', { id: item.id, column: String(column.title) }));
  };

  return (
    <>
      <PageHeader
        eyebrow={t('ref.planning.header.eyebrow')}
        title={t('ref.planning.header.title')}
        description={t('ref.planning.header.description')}
        actions={<><Badge tone="violet" dot>Dataset</Badge><Badge tone="amber" dot>Kanban</Badge><Badge tone="teal" dot>Gantt</Badge></>}
      />

      <div className="planning-intro-grid">
        <MetricCard label="Dataset" value="12" caption={t('ref.planning.intro.datasetCaption')} icon={<ShoppingOutlined />} tone="violet" />
        <MetricCard label="Kanban" value="7" caption={t('ref.planning.intro.kanbanCaption')} icon={<CheckCircleOutlined />} tone="amber" />
        <MetricCard label="Gantt" value="6" caption={t('ref.planning.intro.ganttCaption')} icon={<ClockCircleOutlined />} tone="teal" />
      </div>

      <section className="layout-section">
        <div className="ov-section-head"><div><div className="dk-eyebrow">{t('ref.planning.dataset.eyebrow')}</div><h2>{t('ref.planning.dataset.title')}</h2></div><span className="ov-section-note">{t('ref.planning.dataset.note')}</span></div>
        <GlassPanel padding="md" className="planning-dataset-panel">
          <div className="planning-panel-head">
            <div><strong>{t('ref.planning.dataset.headTitle')}</strong><small>{t('ref.planning.dataset.headSubtitle')}</small></div>
            <span className="planning-bank"><BankOutlined /> {t('ref.planning.dataset.bankSummary')}</span>
          </div>
          <Dataset
            rows={operations}
            columns={columns}
            rowKey={(row) => row.id}
            searchText={(row) => `${row.merchant} ${row.category} ${row.account} ${row.date}`}
            searchPlaceholder={t('ref.planning.dataset.searchPlaceholder')}
            initialSort={{ key: 'date', dir: 'desc' }}
            groupBy={(row) => row.status}
            groupLabel={(key) => statusMeta[key as Operation['status']].label}
            pageSize={5}
            caption={t('ref.planning.dataset.tableCaption')}
            onRowClick={(row) => message.info(t('ref.planning.dataset.rowToast', { merchant: row.merchant, amount: numberFormat.format(row.amount) }))}
          />
        </GlassPanel>
      </section>

      <section className="layout-section">
        <div className="ov-section-head"><div><div className="dk-eyebrow">{t('ref.planning.kanban.eyebrow')}</div><h2>{t('ref.planning.kanban.title')}</h2></div><span className="ov-section-note">{t('ref.planning.kanban.note')}</span></div>
        <GlassPanel padding="md" className="planning-kanban-panel">
          <div className="planning-panel-head">
            <div><strong>{t('ref.planning.kanban.headTitle')}</strong><small>{t('ref.planning.kanban.headSubtitle')}</small></div>
            <span className="planning-board-legend"><i className="planning-legend-dot planning-legend-high" /> {t('ref.planning.board.priority.high')} <i className="planning-legend-dot planning-legend-medium" /> {t('ref.planning.board.priority.medium')} <i className="planning-legend-dot planning-legend-low" /> {t('ref.planning.board.priority.low')}</span>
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
                <div className="planning-board-card-top"><span className="ticket-id">{item.id}</span><Badge tone={item.priority === 'high' ? 'pink' : item.priority === 'medium' ? 'amber' : 'neutral'}>{item.priority === 'high' ? t('ref.planning.board.priority.high') : item.priority === 'medium' ? t('ref.planning.board.priority.medium') : t('ref.planning.board.priority.low')}</Badge></div>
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
        <div className="ov-section-head"><div><div className="dk-eyebrow">{t('ref.planning.gantt.eyebrow')}</div><h2>{t('ref.planning.gantt.title')}</h2></div><span className="ov-section-note">{t('ref.planning.gantt.note')}</span></div>
        <GlassPanel padding="md" className="planning-gantt-panel">
          <div className="planning-panel-head">
            <div><strong>{t('ref.planning.gantt.headTitle')}</strong><small>{t('ref.planning.gantt.headSubtitle')}</small></div>
            <span className="planning-gantt-legend"><span><i /> {t('ref.planning.gantt.legendDone')}</span><span><i /> {t('ref.planning.gantt.legendInProgress')}</span><span><i className="is-today" /> {t('ref.planning.gantt.legendToday')}</span></span>
          </div>
          <GanttChart
            items={ganttItems}
            today="2026-12-20T12:00:00+03:00"
            onItemClick={(item) => message.info(t('ref.planning.gantt.itemToast', { id: item.id, title: item.title }))}
          />
          <div className="planning-gantt-foot">
            <span><CarOutlined /> {t('ref.planning.gantt.footTransport')}</span>
            <span><CoffeeOutlined /> {t('ref.planning.gantt.footApi')}</span>
          </div>
        </GlassPanel>
      </section>

      <GlassPanel tone="dark" padding="md" className="planning-note">
        <div><div className="dk-eyebrow">{t('ref.planning.packageNote.eyebrow')}</div><h3>Dataset · KanbanBoard · GanttChart</h3></div>
        <p>{t('ref.planning.packageNote.bodyLead')} <code>@xaylpq/ui-kit</code> {t('ref.planning.packageNote.bodyMid')}</p>
        <Button variant="glass" icon={<ClockCircleOutlined />}>{t('ref.planning.packageNote.action')}</Button>
      </GlassPanel>
    </>
  );
}
