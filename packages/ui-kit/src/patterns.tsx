import {
  ArrowRightOutlined,
  CheckOutlined,
  ClockCircleOutlined,
  CodeOutlined,
  PlayCircleOutlined,
  SafetyCertificateOutlined,
  SyncOutlined,
} from '@ant-design/icons';
import { useId } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { t } from './i18n';
import { Badge, Button, cx } from './primitives';
import type { Tone } from './primitives';

export interface MonogramProps {
  code: string;
  color?: string;
  soft?: string;
  size?: number;
  inverted?: boolean;
}

/** Squircle project mark from the owner-console prototype. */
export function Monogram({ code, color = 'var(--dk-accent)', soft = 'var(--dk-accent-soft)', size = 38, inverted = false }: MonogramProps) {
  const style: CSSProperties = {
    width: size,
    height: size,
    borderRadius: size * 0.31,
    background: soft,
    color,
    fontSize: size * 0.32,
  };
  if (inverted) {
    style.background = color;
    style.color = '#fff';
  }
  return <span className="dk-monogram" style={style}>{code}</span>;
}

export type HarnessKind = 'dsh' | 'codex' | 'freehand' | 'done' | 'human' | 'claude';

export function HarnessAvatar({ kind, size = 24, ring = false }: { kind: HarnessKind; size?: number; ring?: boolean }) {
  const labels: Record<HarnessKind, string> = {
    dsh: 'D', codex: 'C', freehand: 'F', done: '✓', human: t('ui.patterns.harness.human'), claude: 'A',
  };
  return (
    <span
      className={cx('dk-harness', `dk-harness-${kind}`, ring && 'is-ringed')}
      style={{ width: size, height: size, fontSize: Math.max(9, size * 0.4) }}
      title={kind}
    >
      {labels[kind]}
    </span>
  );
}

export function StatusPill({ children, tone = 'neutral', dot = true, className }: { children: ReactNode; tone?: Tone; dot?: boolean; className?: string }) {
  return <Badge tone={tone} dot={dot} className={cx('dk-status-pill', className)}>{children}</Badge>;
}

export function ProgressRing({
  value,
  size = 58,
  stroke = 5,
  color = 'var(--dk-accent)',
  label,
  children,
}: {
  value: number;
  size?: number;
  stroke?: number;
  color?: string;
  label?: string;
  children?: ReactNode;
}) {
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const safe = Math.max(0, Math.min(100, value));
  const dash = (safe / 100) * circumference;
  return (
    <span className="dk-ring" style={{ width: size, height: size }} role="img" aria-label={label ?? `${safe}%`}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="var(--dk-track)" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={`${dash} ${circumference - dash}`}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </svg>
      <span className="dk-ring-content">{children ?? <strong>{safe}<small>%</small></strong>}</span>
    </span>
  );
}

export function Sparkline({
  values,
  color = 'var(--dk-accent)',
  width = 96,
  height = 32,
}: {
  values: number[];
  color?: string;
  width?: number;
  height?: number;
}) {
  const gradientId = useId().replace(/:/g, '');
  const max = Math.max(...values);
  const min = Math.min(...values);
  const span = max - min || 1;
  const points = values
    .map((value, index) => {
      const x = (index / Math.max(1, values.length - 1)) * width;
      const y = height - 3 - ((value - min) / span) * (height - 8);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');
  return (
    <svg className="dk-sparkline" width={width} height={height} viewBox={`0 0 ${width} ${height}`} aria-hidden="true">
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.32" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={`0,${height} ${points} ${width},${height}`} fill={`url(#${gradientId})`} />
      <polyline points={points} fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function MetricCard({
  label,
  value,
  suffix,
  caption,
  icon,
  tone = 'violet',
  spark,
  trend,
}: {
  label: string;
  value: ReactNode;
  suffix?: string;
  caption?: ReactNode;
  icon?: ReactNode;
  tone?: 'violet' | 'amber' | 'green' | 'blue' | 'pink' | 'teal';
  spark?: number[];
  trend?: ReactNode;
}) {
  return (
    <div className={`dk-metric dk-metric-${tone}`}>
      <div className="dk-metric-top">
        {icon && <span className="dk-metric-icon">{icon}</span>}
        {spark && <Sparkline values={spark} color="currentColor" />}
      </div>
      <div className="dk-metric-value">{value}{suffix && <small>{suffix}</small>}</div>
      <div className="dk-metric-label">{label}</div>
      {(caption || trend) && <div className="dk-metric-foot">{trend}{caption && <span>{caption}</span>}</div>}
    </div>
  );
}

export function DecisionRow({
  kind,
  kicker,
  title,
  description,
  meta,
  actions,
  onOpen,
  className,
}: {
  kind: 'release' | 'ticket';
  kicker?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  meta?: ReactNode;
  actions?: ReactNode;
  onOpen?: () => void;
  className?: string;
}) {
  const content = (
    <>
      <span className={`dk-decision-icon dk-decision-${kind}`}>
        {kind === 'release' ? <RocketGlyph /> : <FileGlyph />}
      </span>
      <span className="dk-decision-copy">
        <span className="dk-decision-meta">
          <Badge tone={kind === 'release' ? 'teal' : 'violet'}>{kicker ?? (kind === 'release' ? t('ui.patterns.decision.release') : t('ui.patterns.decision.ticket'))}</Badge>
          {meta}
        </span>
        <strong>{title}</strong>
        {description && <span className="dk-decision-summary">{description}</span>}
      </span>
    </>
  );
  return (
    <div className={cx('dk-decision-row', kind === 'release' && 'is-release', className)}>
      {onOpen ? (
        <button type="button" className="dk-decision-open" onClick={onOpen}>{content}</button>
      ) : (
        <div className="dk-decision-open">{content}</div>
      )}
      {actions && <div className="dk-decision-actions">{actions}</div>}
    </div>
  );
}

function FileGlyph() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 3.8h6.5L18 8.3v11.9H7z" /><path d="M13.5 3.8v4.5H18M9.7 12h5.6M9.7 15.4h4" />
    </svg>
  );
}

function RocketGlyph() {
  return (
    <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M13.5 4.2c3.5-.8 6.3.2 6.8 1 .8.6 1.5 3.6.4 6.8-1 3-4.7 5.5-7.9 6.7l-4.9-4.9c1-3 3.2-6.8 5.6-9.6Z" />
      <path d="m8 14-3 .5 4.5 4.5.3-3M14.9 9.6h.01" />
    </svg>
  );
}

export type GateState = 'ok' | 'wait' | 'bad' | 'muted';

export interface GateItem {
  label: ReactNode;
  detail?: ReactNode;
  state: GateState;
}

export function GateChecklist({
  eyebrow = t('ui.patterns.gate.eyebrow'),
  title,
  description,
  items,
  children,
  footer,
}: {
  eyebrow?: ReactNode;
  title?: ReactNode;
  description?: ReactNode;
  items: GateItem[];
  children?: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <div className="dk-gate">
      <div className="dk-eyebrow">{eyebrow}</div>
      {title && <h2>{title}</h2>}
      {description && <p className="dk-gate-lead">{description}</p>}
      <div className="dk-gate-list">
        {items.map((item, index) => (
          <div className="dk-gate-row" key={index}>
            <span className={`dk-gate-check dk-gate-${item.state}`}>
              {item.state === 'ok' ? <CheckOutlined /> : item.state === 'bad' ? '×' : item.state === 'wait' ? <ClockCircleOutlined /> : '·'}
            </span>
            <div><strong>{item.label}</strong>{item.detail && <span>{item.detail}</span>}</div>
          </div>
        ))}
      </div>
      {children && <div className="dk-gate-body">{children}</div>}
      {footer && <div className="dk-gate-footer">{footer}</div>}
    </div>
  );
}

export type EvidenceKind = 'playwright' | 'tests' | 'ci' | 'security';

const evidenceLabels: Record<EvidenceKind, string> = {
  playwright: 'Playwright',
  tests: t('ui.patterns.evidence.tests'),
  ci: 'CI',
  security: t('ui.patterns.evidence.security'),
};

export function EvidenceTile({
  kind,
  title,
  description,
  meta,
  status = 'passed',
  onClick,
  active = false,
}: {
  kind: EvidenceKind;
  title: ReactNode;
  description?: ReactNode;
  meta?: ReactNode;
  status?: 'passed' | 'failed' | 'pending';
  onClick?: () => void;
  active?: boolean;
}) {
  const icon = kind === 'playwright' ? <PlayCircleOutlined /> : kind === 'tests' ? <CodeOutlined /> : kind === 'ci' ? <SyncOutlined /> : <SafetyCertificateOutlined />;
  const body = (
    <>
      <span className={`dk-evidence-icon dk-evidence-${kind}`}>{icon}</span>
      <span className="dk-evidence-copy">
        <span className="dk-evidence-top"><span>{evidenceLabels[kind]}</span><span className={`dk-evidence-status is-${status}`}>{status === 'passed' ? '✓ passed' : status}</span></span>
        <strong>{title}</strong>
        {description && <span className="dk-evidence-description">{description}</span>}
        {meta && <span className="dk-evidence-meta">{meta}</span>}
      </span>
      {onClick && <ArrowRightOutlined className="dk-evidence-arrow" />}
    </>
  );
  return onClick ? (
    <button type="button" className={cx('dk-evidence-tile', active && 'is-active')} onClick={onClick}>{body}</button>
  ) : (
    <div className="dk-evidence-tile">{body}</div>
  );
}

export interface ChecklistItem {
  id: string;
  text: string;
  done: boolean;
}

export function Checklist({
  items,
  onToggle,
  title,
}: {
  items: ChecklistItem[];
  onToggle?: (id: string) => void;
  title?: string;
}) {
  const done = items.filter((item) => item.done).length;
  return (
    <div className="dk-checklist">
      {title && <div className="dk-checklist-head"><span>{title}</span><small>{t('ui.patterns.checklist.progress', { done, total: items.length })}</small></div>}
      {items.map((item) => (
        <button
          type="button"
          key={item.id}
          className={cx('dk-checklist-item', item.done && 'is-done')}
          onClick={() => onToggle?.(item.id)}
          aria-pressed={item.done}
        >
          <span className="dk-checkbox" aria-hidden="true">{item.done && <CheckOutlined />}</span>
          <span>{item.text}</span>
        </button>
      ))}
    </div>
  );
}
