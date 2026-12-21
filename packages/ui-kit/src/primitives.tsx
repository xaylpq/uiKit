import { CheckCircleOutlined, CloseCircleOutlined, InfoCircleOutlined, WarningOutlined } from '@ant-design/icons';
import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from 'react';
import { t } from './i18n';

export type Tone = 'ok' | 'warn' | 'danger' | 'info' | 'neutral' | 'violet' | 'teal' | 'amber' | 'pink' | 'green' | 'blue';

export function cx(...values: Array<string | false | null | undefined>): string {
  return values.filter(Boolean).join(' ');
}

function initials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

export type ButtonVariant = 'primary' | 'glass' | 'ghost' | 'danger' | 'success';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: ReactNode;
  iconAfter?: ReactNode;
  loading?: boolean;
  block?: boolean;
}

/** Atlas-compatible action button, re-skinned with liquid-glass material. */
export function Button({
  variant = 'glass',
  size = 'md',
  icon,
  iconAfter,
  loading = false,
  block = false,
  className,
  children,
  disabled,
  type = 'button',
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cx('dk-btn', `dk-btn-${variant}`, `dk-btn-${size}`, block && 'is-block', loading && 'is-loading', className)}
      disabled={disabled || loading}
      {...rest}
    >
      {loading ? <span className="dk-spinner" aria-hidden="true" /> : icon}
      {children !== undefined && <span>{children}</span>}
      {iconAfter}
    </button>
  );
}

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  active?: boolean;
  size?: 'sm' | 'md';
}

export function IconButton({ label, active = false, size = 'md', className, children, type = 'button', ...rest }: IconButtonProps) {
  return (
    <button
      type={type}
      className={cx('dk-icon-button', `dk-icon-button-${size}`, active && 'is-active', className)}
      aria-label={label}
      title={label}
      {...rest}
    >
      {children}
    </button>
  );
}

export function Badge({
  children,
  tone = 'neutral',
  dot = false,
  className,
}: {
  children: ReactNode;
  tone?: Tone;
  dot?: boolean;
  className?: string;
}) {
  return (
    <span className={cx('dk-badge', `dk-tone-${tone}`, className)}>
      {dot && <i />}
      {children}
    </span>
  );
}

export interface GlassPanelProps extends HTMLAttributes<HTMLDivElement> {
  tone?: 'default' | 'strong' | 'soft' | 'dark';
  padding?: 'none' | 'sm' | 'md' | 'lg';
  interactive?: boolean;
}

export function GlassPanel({
  tone = 'default',
  padding = 'md',
  interactive = false,
  className,
  children,
  ...rest
}: GlassPanelProps) {
  return (
    <div
      className={cx('dk-glass', `dk-glass-${tone}`, `dk-pad-${padding}`, interactive && 'is-interactive', className)}
      {...rest}
    >
      {children}
    </div>
  );
}

export function Card({
  title,
  subtitle,
  extra,
  tone = 'default',
  padding = 'md',
  className,
  children,
  ...rest
}: GlassPanelProps & { title?: ReactNode; subtitle?: ReactNode; extra?: ReactNode }) {
  return (
    <GlassPanel tone={tone} padding={padding} className={cx('dk-card', className)} {...rest}>
      {(title || extra) && (
        <div className="dk-card-head">
          <div>
            {subtitle && <div className="dk-eyebrow">{subtitle}</div>}
            {title && <h3>{title}</h3>}
          </div>
          {extra}
        </div>
      )}
      {children}
    </GlassPanel>
  );
}

export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
  className,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  className?: string;
}) {
  return (
    <header className={cx('dk-page-header', className)}>
      <div>
        {eyebrow && <div className="dk-eyebrow">{eyebrow}</div>}
        <h1>{title}</h1>
        {description && <p>{description}</p>}
      </div>
      {actions && <div className="dk-page-actions">{actions}</div>}
    </header>
  );
}

export function Avatar({
  name,
  src,
  size = 34,
  tone = 'accent',
  className,
}: {
  name: string;
  src?: string;
  size?: number;
  tone?: 'accent' | 'dark' | 'soft';
  className?: string;
}) {
  return (
    <span
      className={cx('dk-avatar', `dk-avatar-${tone}`, className)}
      style={{ width: size, height: size, fontSize: Math.max(10, size * 0.34) }}
      title={name}
    >
      {src ? <img src={src} alt={name} /> : initials(name)}
    </span>
  );
}

export function Spinner({ label = t('ui.spinner.loading') }: { label?: string }) {
  return (
    <span className="dk-loading" role="status">
      <span className="dk-spinner dk-spinner-lg" aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}

export function EmptyState({
  icon,
  title,
  description,
  action,
}: {
  icon?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="dk-empty">
      {icon && <span className="dk-empty-icon">{icon}</span>}
      <h3>{title}</h3>
      {description && <p>{description}</p>}
      {action}
    </div>
  );
}

export function Alert({
  tone = 'info',
  title,
  children,
}: {
  tone?: 'info' | 'ok' | 'warn' | 'danger';
  title?: ReactNode;
  children?: ReactNode;
}) {
  const icon = tone === 'ok' ? <CheckCircleOutlined /> : tone === 'warn' ? <WarningOutlined /> : tone === 'danger' ? <CloseCircleOutlined /> : <InfoCircleOutlined />;
  return (
    <div className={cx('dk-alert', `dk-alert-${tone}`)} role={tone === 'danger' ? 'alert' : 'status'}>
      <span className="dk-alert-icon">{icon}</span>
      <div>
        {title && <strong>{title}</strong>}
        {children && <div className="dk-alert-copy">{children}</div>}
      </div>
    </div>
  );
}
