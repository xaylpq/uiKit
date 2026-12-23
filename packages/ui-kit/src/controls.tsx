import { Checkbox, Input, Select, Switch } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import { useId } from 'react';
import type { ReactNode } from 'react';
import { t } from './i18n';
import { cx } from './primitives';

function FieldShell({
  id,
  label,
  hint,
  error,
  children,
  className,
}: {
  id: string;
  label?: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cx('dk-field', Boolean(error) && 'has-error', className)}>
      {label && <label htmlFor={id}>{label}</label>}
      {children}
      {error ? <div className="dk-field-error" role="alert">{error}</div> : hint ? <div className="dk-field-hint">{hint}</div> : null}
    </div>
  );
}

export function TextField({
  label,
  hint,
  error,
  value,
  onChange,
  placeholder,
  prefix,
  allowClear,
  disabled,
  type = 'text',
  name,
  autoComplete,
  id,
  className,
}: {
  label?: string;
  hint?: string;
  error?: string;
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  prefix?: ReactNode;
  allowClear?: boolean;
  disabled?: boolean;
  type?: string;
  name?: string;
  autoComplete?: string;
  id?: string;
  className?: string;
}) {
  const generated = useId();
  const inputId = id ?? generated;
  return (
    <FieldShell id={inputId} label={label} hint={hint} error={error} className={className}>
      <Input
        id={inputId}
        value={value}
        onChange={(event) => onChange?.(event.target.value)}
        placeholder={placeholder}
        prefix={prefix}
        allowClear={allowClear}
        disabled={disabled}
        type={type}
        name={name}
        autoComplete={autoComplete}
        status={error ? 'error' : undefined}
      />
    </FieldShell>
  );
}

export function TextAreaField({
  label,
  hint,
  error,
  value,
  onChange,
  placeholder,
  rows = 4,
  maxLength,
  showCount = false,
  disabled,
  id,
  className,
}: {
  label?: string;
  hint?: string;
  error?: string;
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  rows?: number;
  maxLength?: number;
  showCount?: boolean;
  disabled?: boolean;
  id?: string;
  className?: string;
}) {
  const generated = useId();
  const inputId = id ?? generated;
  return (
    <FieldShell id={inputId} label={label} hint={hint} error={error} className={className}>
      <Input.TextArea
        id={inputId}
        value={value}
        onChange={(event) => onChange?.(event.target.value)}
        placeholder={placeholder}
        rows={rows}
        maxLength={maxLength}
        showCount={showCount}
        disabled={disabled}
        status={error ? 'error' : undefined}
      />
    </FieldShell>
  );
}

export interface SelectOption {
  value: string;
  label: string;
}

export function SelectField({
  label,
  hint,
  error,
  value,
  onChange,
  options,
  placeholder = t('ui.controls.selectPlaceholder'),
  disabled,
  id,
  className,
}: {
  label?: string;
  hint?: string;
  error?: string;
  value?: string;
  onChange?: (value: string) => void;
  options: SelectOption[];
  placeholder?: string;
  disabled?: boolean;
  id?: string;
  className?: string;
}) {
  const generated = useId();
  const inputId = id ?? generated;
  return (
    <FieldShell id={inputId} label={label} hint={hint} error={error} className={className}>
      <Select
        id={inputId}
        value={value}
        onChange={(next) => onChange?.(String(next))}
        options={options}
        placeholder={placeholder}
        disabled={disabled}
        status={error ? 'error' : undefined}
        style={{ width: '100%' }}
      />
    </FieldShell>
  );
}

export function SearchField({
  value,
  onChange,
  placeholder = t('ui.controls.searchPlaceholder'),
  ariaLabel = t('ui.controls.searchAria'),
  className,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  ariaLabel?: string;
  className?: string;
}) {
  return (
    <Input
      className={cx('dk-search', className)}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      prefix={<SearchOutlined />}
      placeholder={placeholder}
      allowClear
      aria-label={ariaLabel}
    />
  );
}

export function CheckboxField({
  label,
  checked,
  onChange,
  disabled,
  hint,
}: {
  label: ReactNode;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  hint?: string;
}) {
  const id = useId();
  const labelId = `${id}-label`;
  const hintId = `${id}-hint`;
  return (
    <Checkbox
      className={cx('dk-check-field', disabled && 'is-disabled')}
      checked={checked}
      onChange={(event) => onChange(event.target.checked)}
      disabled={disabled}
      aria-labelledby={labelId}
      aria-describedby={hint ? hintId : undefined}
    >
      <span className="dk-check-copy">
        <strong id={labelId}>{label}</strong>
        {hint && <small id={hintId}>{hint}</small>}
      </span>
    </Checkbox>
  );
}

export function SwitchField({
  label,
  hint,
  checked,
  onChange,
  disabled,
}: {
  label: ReactNode;
  hint?: ReactNode;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
}) {
  const id = useId();
  const labelId = `${id}-label`;
  const hintId = `${id}-hint`;
  return (
    <div className={cx('dk-switch-row', disabled && 'is-disabled')}>
      <label className="dk-switch-copy" htmlFor={id}>
        <strong id={labelId}>{label}</strong>
        {hint && <small id={hintId}>{hint}</small>}
      </label>
      <Switch
        id={id}
        checked={checked}
        onChange={onChange}
        disabled={disabled}
        aria-labelledby={labelId}
        aria-describedby={hint ? hintId : undefined}
      />
    </div>
  );
}
