import { ArrowDownOutlined, ArrowUpOutlined, ClockCircleOutlined, UnorderedListOutlined } from '@ant-design/icons';
import { Checkbox, Pagination } from 'antd';
import { useEffect, useMemo, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { SearchField } from './controls';
import { t } from './i18n';
import { cx } from './primitives';
import type { Tone } from './primitives';

/* -------------------------------------------------------------------------- */
/*  Dataset                                                                   */
/* -------------------------------------------------------------------------- */

export interface DatasetColumn<T> {
  key: string;
  label: ReactNode;
  /** CSS width or a number in pixels. */
  width?: number | string;
  align?: 'left' | 'center' | 'right';
  /** Providing sortValue makes the header clickable. */
  sortValue?: (row: T) => string | number | null;
  render: (row: T) => ReactNode;
  defaultHidden?: boolean;
}

export interface DatasetProps<T> {
  rows: T[];
  columns: DatasetColumn<T>[];
  rowKey: (row: T) => string | number;
  /** Enables full-text search over the supplied text projection. */
  searchText?: (row: T) => string;
  searchPlaceholder?: string;
  initialSort?: { key: string; dir: 'asc' | 'desc' };
  groupBy?: (row: T) => string;
  groupLabel?: (key: string) => ReactNode;
  pageSize?: number;
  caption?: ReactNode;
  toolbarExtra?: ReactNode;
  onRowClick?: (row: T) => void;
  empty?: ReactNode;
  dense?: boolean;
  className?: string;
}

type SortState = { key: string; dir: 'asc' | 'desc' } | null;

function compareValues(left: string | number | null | undefined, right: string | number | null | undefined): number {
  const leftEmpty = left === null || left === undefined || left === '';
  const rightEmpty = right === null || right === undefined || right === '';
  if (leftEmpty || rightEmpty) return leftEmpty ? (rightEmpty ? 0 : 1) : -1;
  if (typeof left === 'number' && typeof right === 'number') return left - right;
  return String(left).localeCompare(String(right), 'ru', { numeric: true });
}

/**
 * A typed data table for product screens: search, sortable columns, optional
 * grouping, toggleable columns and pagination. Extracted from Atlas's Dataset
 * and rebuilt on the kit's glass controls.
 */
export function Dataset<T>({
  rows,
  columns,
  rowKey,
  searchText,
  searchPlaceholder = t('ui.dataset.searchPlaceholder'),
  initialSort,
  groupBy,
  groupLabel,
  pageSize,
  caption,
  toolbarExtra,
  onRowClick,
  empty = t('ui.dataset.empty'),
  dense = false,
  className,
}: DatasetProps<T>) {
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<SortState>(initialSort ?? null);
  const [hidden, setHidden] = useState<Set<string>>(
    () => new Set(columns.filter((column) => column.defaultHidden).map((column) => column.key)),
  );
  const [page, setPage] = useState(1);

  const visibleColumns = columns.filter((column) => !hidden.has(column.key));
  const hasOnlyOneVisible = visibleColumns.length <= 1;

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle || !searchText) return rows;
    return rows.filter((row) => searchText(row).toLowerCase().includes(needle));
  }, [rows, query, searchText]);

  const sorted = useMemo(() => {
    if (!sort) return filtered;
    const active = columns.find((column) => column.key === sort.key);
    if (!active?.sortValue) return filtered;
    const direction = sort.dir === 'asc' ? 1 : -1;
    return [...filtered].sort((left, right) => compareValues(active.sortValue!(left), active.sortValue!(right)) * direction);
  }, [filtered, sort, columns]);

  useEffect(() => {
    setPage(1);
  }, [query, sort, pageSize]);

  const totalPages = pageSize ? Math.max(1, Math.ceil(sorted.length / pageSize)) : 1;
  const safePage = Math.min(page, totalPages);
  const pageRows = pageSize ? sorted.slice((safePage - 1) * pageSize, safePage * pageSize) : sorted;

  const blocks = useMemo(() => {
    const result: Array<{ kind: 'group'; key: string; label: ReactNode; count: number } | { kind: 'row'; row: T }> = [];
    if (!groupBy) {
      return pageRows.map((row) => ({ kind: 'row' as const, row }));
    }
    let current: string | null = null;
    for (const row of pageRows) {
      const group = groupBy(row);
      if (group !== current) {
        current = group;
        result.push({
          kind: 'group',
          key: group,
          label: groupLabel ? groupLabel(group) : group,
          count: pageRows.filter((candidate) => groupBy(candidate) === group).length,
        });
      }
      result.push({ kind: 'row', row });
    }
    return result;
  }, [pageRows, groupBy, groupLabel]);

  const toggleSort = (column: DatasetColumn<T>) => {
    if (!column.sortValue) return;
    setSort((current) => {
      if (current?.key === column.key) return { key: column.key, dir: current.dir === 'asc' ? 'desc' : 'asc' };
      return { key: column.key, dir: 'asc' };
    });
  };

  const toggleColumn = (key: string, checked: boolean) => {
    setHidden((current) => {
      const next = new Set(current);
      if (checked) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  return (
    <div className={cx('dk-dataset', dense && 'is-dense', className)}>
      <div className="dk-dataset-toolbar">
        <div className="dk-dataset-search">
          {searchText && <SearchField value={query} onChange={setQuery} placeholder={searchPlaceholder} ariaLabel={t('ui.dataset.searchAria')} />}
        </div>
        <div className="dk-dataset-toolbar-meta">
          {caption && <span className="dk-dataset-caption">{caption}</span>}
          {toolbarExtra}
          <details className="dk-dataset-columns">
            <summary><UnorderedListOutlined /> {t('ui.dataset.columns')}</summary>
            <div className="dk-dataset-columns-menu">
              {columns.map((column) => (
                <label key={column.key} className="dk-dataset-column-toggle">
                  <Checkbox
                    checked={!hidden.has(column.key)}
                    disabled={hasOnlyOneVisible && !hidden.has(column.key)}
                    onChange={(event) => toggleColumn(column.key, event.target.checked)}
                  />
                  <span>{column.label}</span>
                </label>
              ))}
            </div>
          </details>
        </div>
      </div>

      <div className="dk-dataset-table-wrap">
        <table className="dk-dataset-table">
          <thead>
            <tr>
              {visibleColumns.map((column) => {
                const active = sort?.key === column.key;
                return (
                  <th
                    key={column.key}
                    style={{ width: column.width, textAlign: column.align ?? 'left' }}
                    aria-sort={active ? (sort?.dir === 'asc' ? 'ascending' : 'descending') : undefined}
                  >
                    {column.sortValue ? (
                      <button type="button" className={cx('dk-dataset-sort', active && 'is-active')} onClick={() => toggleSort(column)}>
                        <span>{column.label}</span>
                        {active ? (sort?.dir === 'asc' ? <ArrowUpOutlined /> : <ArrowDownOutlined />) : <span className="dk-dataset-sort-idle">↕</span>}
                      </button>
                    ) : (
                      column.label
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {blocks.length === 0 && (
              <tr>
                <td colSpan={Math.max(1, visibleColumns.length)} className="dk-dataset-empty">{empty}</td>
              </tr>
            )}
            {blocks.map((block, index) => {
              if (block.kind === 'group') {
                return (
                  <tr className="dk-dataset-group-row" key={`group-${block.key}`}>
                    <td colSpan={visibleColumns.length}><span>{block.label}</span><small>{block.count}</small></td>
                  </tr>
                );
              }
              const key = rowKey(block.row);
              return (
                <tr
                  key={key}
                  className={cx('dk-dataset-row', onRowClick && 'is-clickable')}
                  tabIndex={onRowClick ? 0 : undefined}
                  onClick={onRowClick ? () => onRowClick(block.row) : undefined}
                  onKeyDown={onRowClick ? (event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); onRowClick(block.row); } } : undefined}
                >
                  {visibleColumns.map((column) => (
                    <td key={column.key} style={{ textAlign: column.align ?? 'left' }}>{column.render(block.row)}</td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {pageSize && filtered.length > pageSize && (
        <div className="dk-dataset-foot">
          <span>{t('ui.dataset.range', { from: (safePage - 1) * pageSize + 1, to: Math.min(filtered.length, safePage * pageSize), total: filtered.length })}</span>
          <Pagination size="small" current={safePage} pageSize={pageSize} total={filtered.length} showSizeChanger={false} onChange={setPage} />
        </div>
      )}
      {pageSize && filtered.length <= pageSize && filtered.length > 0 && (
        <div className="dk-dataset-foot"><span>{filtered.length === rows.length ? t('ui.dataset.total', { count: rows.length }) : t('ui.dataset.found', { found: filtered.length, total: rows.length })}</span><span>{t('ui.dataset.perPage', { count: pageSize })}</span></div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Kanban                                                                    */
/* -------------------------------------------------------------------------- */

export interface KanbanColumn {
  id: string;
  title: ReactNode;
  hint?: ReactNode;
  tone?: Tone;
}

export interface KanbanBoardProps<T> {
  columns: KanbanColumn[];
  items: T[];
  getKey: (item: T) => string;
  getColumn: (item: T) => string;
  renderCard: (item: T) => ReactNode;
  /** Enables desktop drag-and-drop and the keyboard/touch move selector. */
  onMove?: (key: string, toColumn: string) => void;
  /** Providing searchText enables the board search field. */
  searchText?: (item: T) => string;
  searchPlaceholder?: string;
  emptyColumn?: ReactNode;
  className?: string;
}

/** Drag-and-drop board with search and an accessible move selector on every card. */
export function KanbanBoard<T>({
  columns,
  items,
  getKey,
  getColumn,
  renderCard,
  onMove,
  searchText,
  searchPlaceholder = t('ui.kanban.searchPlaceholder'),
  emptyColumn = t('ui.kanban.emptyColumn'),
  className,
}: KanbanBoardProps<T>) {
  const [query, setQuery] = useState('');
  const [dragging, setDragging] = useState<string | null>(null);
  const [over, setOver] = useState<string | null>(null);

  const needle = query.trim().toLowerCase();
  const visible = needle && searchText ? items.filter((item) => searchText(item).toLowerCase().includes(needle)) : items;

  const finishDrag = () => {
    setDragging(null);
    setOver(null);
  };

  const move = (key: string, to: string) => {
    if (onMove) onMove(key, to);
  };

  return (
    <div className={cx('dk-kanban', className)}>
      {searchText && (
        <div className="dk-kanban-toolbar">
          <SearchField value={query} onChange={setQuery} placeholder={searchPlaceholder} ariaLabel={t('ui.kanban.searchAria')} />
          <span>{t(visible.length === 1 ? 'ui.kanban.count.one' : visible.length < 5 ? 'ui.kanban.count.few' : 'ui.kanban.count.many', { count: visible.length })}</span>
        </div>
      )}
      <div className="dk-kanban-board" style={{ ['--dk-kanban-columns' as string]: columns.length }}>
        {columns.map((column) => {
          const columnItems = visible.filter((item) => getColumn(item) === column.id);
          const isOver = over === column.id;
          return (
            <section
              key={column.id}
              className={cx('dk-kanban-column', isOver && 'is-over', dragging && 'is-dragging-active')}
              data-tone={column.tone ?? 'neutral'}
              onDragOver={onMove ? (event) => { event.preventDefault(); event.dataTransfer.dropEffect = 'move'; setOver(column.id); } : undefined}
              onDragLeave={onMove ? (event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOver((current) => current === column.id ? null : current); } : undefined}
              onDrop={onMove ? (event) => {
                event.preventDefault();
                const key = event.dataTransfer.getData('text/plain') || dragging;
                const item = items.find((candidate) => getKey(candidate) === key);
                if (key && item && getColumn(item) !== column.id) move(key, column.id);
                finishDrag();
              } : undefined}
            >
              <div className="dk-kanban-column-head">
                <i />
                <strong>{column.title}</strong>
                <span className="dk-kanban-count">{columnItems.length}</span>
                {column.hint && <small>{column.hint}</small>}
              </div>
              <div className="dk-kanban-column-body">
                {columnItems.map((item) => {
                  const key = getKey(item);
                  return (
                    <article
                      key={key}
                      className={cx('dk-kanban-card', dragging === key && 'is-dragging')}
                      draggable={Boolean(onMove)}
                      onDragStart={onMove ? (event) => {
                        setDragging(key);
                        event.dataTransfer.effectAllowed = 'move';
                        event.dataTransfer.setData('text/plain', key);
                      } : undefined}
                      onDragEnd={onMove ? finishDrag : undefined}
                    >
                      {onMove && <span className="dk-kanban-grab" aria-hidden="true">⋮⋮</span>}
                      {renderCard(item)}
                      {onMove && (
                        <label className="dk-kanban-move">
                          <span className="dk-sr-only">{t('ui.kanban.moveCard')}</span>
                          <select value={column.id} onChange={(event) => move(key, event.target.value)} aria-label={t('ui.kanban.moveCardAria', { key })}>
                            {columns.map((option) => <option key={option.id} value={option.id}>{typeof option.title === 'string' ? option.title : option.id}</option>)}
                          </select>
                        </label>
                      )}
                    </article>
                  );
                })}
                {columnItems.length === 0 && <div className="dk-kanban-empty">{emptyColumn}</div>}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Gantt                                                                     */
/* -------------------------------------------------------------------------- */

export interface GanttItem {
  id: string;
  title: ReactNode;
  subtitle?: ReactNode;
  start: string | number | Date;
  end: string | number | Date;
  progress?: number;
  tone?: Tone;
}

export interface GanttProps<T extends GanttItem = GanttItem> {
  items: T[];
  onItemClick?: (item: T) => void;
  /** Injectable reference date (defaults to now) — makes demos and tests deterministic. */
  today?: string | number | Date;
  empty?: ReactNode;
  className?: string;
}

const DAY = 24 * 60 * 60 * 1000;

function toTime(value: string | number | Date): number {
  if (value instanceof Date) return value.getTime();
  if (typeof value === 'number') return value;
  return new Date(value).getTime();
}

function fmtTick(time: number): string {
  return new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'short' }).format(new Date(time)).replace('.', '');
}

/**
 * Date-driven Gantt timeline: computes its own range, places bars and progress,
 * draws a "today" line and works on narrow screens via horizontal scrolling.
 * Inspired by Atlas's TaskGantt, without its router/domain dependencies.
 */
export function GanttChart<T extends GanttItem>({ items, onItemClick, today, empty = t('ui.gantt.empty'), className }: GanttProps<T>) {
  const normalized = items
    .map((item) => ({ item, start: toTime(item.start), end: toTime(item.end) }))
    .filter((entry) => Number.isFinite(entry.start) && Number.isFinite(entry.end))
    .map((entry) => ({ ...entry, end: Math.max(entry.end, entry.start + DAY / 2) }));

  if (!normalized.length) {
    return <div className={cx('dk-gantt', 'dk-gantt-empty', className)}>{empty}</div>;
  }

  const minStart = Math.min(...normalized.map((entry) => entry.start));
  const maxEnd = Math.max(...normalized.map((entry) => entry.end));
  const rangeStart = minStart - DAY * 2;
  const rangeEnd = maxEnd + DAY * 2;
  const span = Math.max(DAY, rangeEnd - rangeStart);
  const todayTime = today === undefined ? Date.now() : toTime(today);
  const todayVisible = todayTime >= rangeStart && todayTime <= rangeEnd;
  const ticks = Array.from({ length: 6 }, (_, index) => rangeStart + (span * index) / 5);
  const pct = (time: number) => ((time - rangeStart) / span) * 100;

  return (
    <div className={cx('dk-gantt', className)}>
      <div className="dk-gantt-scroll">
        <div className="dk-gantt-grid">
          <div className="dk-gantt-head">
            <div className="dk-gantt-head-name"><ClockCircleOutlined /> {t('ui.gantt.task')}</div>
            <div className="dk-gantt-head-track" aria-hidden="true">
              {ticks.map((tick) => (
                <span key={tick} className="dk-gantt-tick" style={{ left: `${pct(tick)}%` }}>{fmtTick(tick)}</span>
              ))}
            </div>
          </div>
          {normalized.map(({ item, start, end }, rowIndex) => {
            const progress = Math.max(0, Math.min(100, item.progress ?? 0));
            const style = { left: `${pct(start)}%`, width: `${Math.max(2.2, pct(end) - pct(start))}%` } as CSSProperties;
            return (
              <div className="dk-gantt-row" key={item.id}>
                <button type="button" className="dk-gantt-name" onClick={onItemClick ? () => onItemClick(item) : undefined} disabled={!onItemClick}>
                  <strong>{item.title}</strong>
                  {item.subtitle && <span>{item.subtitle}</span>}
                </button>
                <div className="dk-gantt-track">
                  {ticks.map((tick, index) => <i key={tick} className="dk-gantt-gridline" style={{ left: `${(index / 5) * 100}%` }} />)}
                  {todayVisible && <i className="dk-gantt-today" style={{ left: `${pct(todayTime)}%` }}>{rowIndex === 0 && <em>{t('ui.gantt.today')}</em>}</i>}
                  <button
                    type="button"
                    className="dk-gantt-bar"
                    style={style}
                    data-tone={item.tone ?? 'violet'}
                    aria-label={typeof item.title === 'string' ? `${item.title}: ${Math.round(progress)}%` : undefined}
                    onClick={onItemClick ? () => onItemClick(item) : undefined}
                    disabled={!onItemClick}
                  >
                    <span className="dk-gantt-progress" style={{ width: `${progress}%` }} />
                    <span className="dk-gantt-bar-label">{item.title}</span>
                    <span className="dk-gantt-bar-value">{progress}%</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
