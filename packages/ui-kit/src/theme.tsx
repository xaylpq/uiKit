import {
  App as AntApp,
  Button as AntButton,
  ColorPicker,
  ConfigProvider,
  Input,
  Segmented,
  Slider,
  Switch,
  theme as antdTheme,
} from 'antd';
import { BgColorsOutlined } from '@ant-design/icons';
import ruRU from 'antd/locale/ru_RU.js';
import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { t } from './i18n';
import { Drawer } from './overlays';
import type { DrawerProps } from './overlays';
import { cx } from './primitives';

export type ThemeMode = 'light' | 'dark' | 'system';
export type BackgroundPreset = 'aurora' | 'lagoon' | 'dusk' | 'paper' | 'image' | 'none';

export interface ThemePrefs {
  mode: ThemeMode;
  accent: string;
  blur: number;
  saturation: number;
  opacity: number;
  radius: number;
  effects: boolean;
  background: BackgroundPreset;
  backgroundImage: string | null;
  scrim: number;
  imageBlur: number;
}

export const FONT_STACK =
  '"Onest Variable", "Onest", "Segoe UI Variable", "SF Pro Display", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';

export const ACCENT_PRESETS = [
  '#5b5ce6',
  '#3276e5',
  '#148b75',
  '#d16a2e',
  '#d44f7e',
  '#8c5ce6',
  '#28344b',
] as const;

export const DEFAULT_THEME: ThemePrefs = {
  mode: 'light',
  accent: '#5b5ce6',
  blur: 30,
  saturation: 175,
  opacity: 64,
  radius: 22,
  effects: true,
  background: 'aurora',
  backgroundImage: '/backgrounds/dusk-ridge.webp',
  scrim: 20,
  imageBlur: 0,
};

export const GLASS_PRESETS = [
  { label: t('ui.theme.glass.clear'), opacity: 40, blur: 20, saturation: 150 },
  { label: t('ui.theme.glass.frosted'), opacity: 64, blur: 30, saturation: 175 },
  { label: t('ui.theme.glass.dense'), opacity: 84, blur: 20, saturation: 140 },
] as const;

export const BACKGROUNDS: { value: BackgroundPreset; label: string; hint: string }[] = [
  { value: 'aurora', label: t('ui.theme.background.aurora.label'), hint: t('ui.theme.background.aurora.hint') },
  { value: 'lagoon', label: t('ui.theme.background.lagoon.label'), hint: t('ui.theme.background.lagoon.hint') },
  { value: 'dusk', label: t('ui.theme.background.dusk.label'), hint: t('ui.theme.background.dusk.hint') },
  { value: 'paper', label: t('ui.theme.background.paper.label'), hint: t('ui.theme.background.paper.hint') },
  { value: 'image', label: t('ui.theme.background.image.label'), hint: t('ui.theme.background.image.hint') },
  { value: 'none', label: t('ui.theme.background.none.label'), hint: t('ui.theme.background.none.hint') },
];

const STORAGE_KEY = 'devkit.uikit.theme.v1';
const MODES: ThemeMode[] = ['light', 'dark', 'system'];
const BACKGROUND_VALUES = BACKGROUNDS.map((item) => item.value);

function isHex(value: unknown): value is string {
  return typeof value === 'string' && /^#[0-9a-f]{6}$/i.test(value);
}

function clamp(value: unknown, min: number, max: number, fallback: number): number {
  return typeof value === 'number' && Number.isFinite(value)
    ? Math.min(max, Math.max(min, value))
    : fallback;
}

function validImage(value: unknown): string | null {
  return typeof value === 'string' && /^(https?:\/\/|\/|data:image\/|blob:)/i.test(value)
    ? value
    : null;
}

export function normalizeTheme(raw: unknown): ThemePrefs {
  const value = raw && typeof raw === 'object' ? (raw as Partial<ThemePrefs>) : {};
  return {
    mode: MODES.includes(value.mode as ThemeMode) ? (value.mode as ThemeMode) : DEFAULT_THEME.mode,
    accent: isHex(value.accent) ? value.accent : DEFAULT_THEME.accent,
    blur: clamp(value.blur, 0, 56, DEFAULT_THEME.blur),
    saturation: clamp(value.saturation, 100, 240, DEFAULT_THEME.saturation),
    opacity: clamp(value.opacity, 24, 96, DEFAULT_THEME.opacity),
    radius: clamp(value.radius, 8, 32, DEFAULT_THEME.radius),
    effects: typeof value.effects === 'boolean' ? value.effects : DEFAULT_THEME.effects,
    background: BACKGROUND_VALUES.includes(value.background as BackgroundPreset)
      ? (value.background as BackgroundPreset)
      : DEFAULT_THEME.background,
    backgroundImage:
      value.backgroundImage === null
        ? null
        : validImage(value.backgroundImage) ?? DEFAULT_THEME.backgroundImage,
    scrim: clamp(value.scrim, 0, 90, DEFAULT_THEME.scrim),
    imageBlur: clamp(value.imageBlur, 0, 24, DEFAULT_THEME.imageBlur),
  };
}

export function loadThemePrefs(storageKey = STORAGE_KEY): ThemePrefs {
  try {
    const raw = window.localStorage.getItem(storageKey);
    return raw ? normalizeTheme(JSON.parse(raw)) : DEFAULT_THEME;
  } catch {
    return DEFAULT_THEME;
  }
}

export function saveThemePrefs(prefs: ThemePrefs, storageKey = STORAGE_KEY): void {
  try {
    window.localStorage.setItem(storageKey, JSON.stringify(prefs));
  } catch {
    // Images may exceed the localStorage quota: the theme still lives in memory.
  }
}

export function resolveTheme(mode: ThemeMode): 'light' | 'dark' {
  if (mode !== 'system') return mode;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function channels(hex: string): [number, number, number] {
  return [1, 3, 5].map((index) => {
    const value = Number.parseInt(hex.slice(index, index + 2), 16) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  }) as [number, number, number];
}

export function accentContrast(hex: string): '#ffffff' | '#0b1220' {
  if (!isHex(hex)) return '#ffffff';
  const [r, g, b] = channels(hex);
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return 1.05 / (luminance + 0.05) >= (luminance + 0.05) / 0.05 ? '#ffffff' : '#0b1220';
}

function rgba(hex: string, alpha: number): string {
  const value = isHex(hex) ? hex : '#ffffff';
  const r = Number.parseInt(value.slice(1, 3), 16);
  const g = Number.parseInt(value.slice(3, 5), 16);
  const b = Number.parseInt(value.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export function applyTheme(prefs: ThemePrefs, resolved: 'light' | 'dark'): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  const alpha = prefs.opacity / 100;
  root.dataset.dkTheme = resolved;
  root.dataset.dkEffects = prefs.effects ? 'on' : 'off';
  root.dataset.dkGlass = resolved;
  root.style.setProperty('--dk-accent', prefs.accent);
  root.style.setProperty('--dk-accent-contrast', accentContrast(prefs.accent));
  root.style.setProperty('--dk-radius', `${prefs.radius}px`);
  root.style.setProperty('--dk-blur', `${prefs.blur}px`);
  root.style.setProperty('--dk-saturate', `${prefs.saturation}%`);
  root.style.setProperty('--dk-glass-bg', resolved === 'dark' ? rgba('#141826', alpha) : rgba('#ffffff', alpha));
  root.style.setProperty(
    '--dk-glass-bg-strong',
    resolved === 'dark' ? rgba('#171c2c', Math.min(0.97, alpha + 0.17)) : rgba('#ffffff', Math.min(0.97, alpha + 0.2)),
  );
  root.style.setProperty(
    '--dk-glass-bg-soft',
    resolved === 'dark' ? rgba('#141826', Math.max(0.25, alpha - 0.2)) : rgba('#ffffff', Math.max(0.24, alpha - 0.22)),
  );
  root.style.setProperty(
    '--dk-border',
    resolved === 'dark' ? 'rgba(255,255,255,0.135)' : 'rgba(28, 35, 65, 0.075)',
  );
  root.style.setProperty(
    '--dk-border-strong',
    resolved === 'dark' ? 'rgba(255,255,255,0.22)' : 'rgba(28, 35, 65, 0.13)',
  );
  root.style.setProperty(
    '--dk-glass-border',
    resolved === 'dark' ? 'rgba(255,255,255,0.16)' : 'rgba(255,255,255,0.72)',
  );
  root.style.setProperty(
    '--dk-glass-shadow',
    resolved === 'dark'
      ? '0 28px 70px -30px rgba(0, 4, 22, 0.8), inset 0 1px 0 rgba(255,255,255,0.16)'
      : '0 24px 52px -28px rgba(47, 55, 112, 0.34), inset 0 1px 0 rgba(255,255,255,0.86)',
  );
  root.style.setProperty('--dk-image-scrim', rgba(resolved === 'dark' ? '#050816' : '#f2f4fc', prefs.scrim / 100));
  root.style.setProperty('--dk-image-blur', `${prefs.imageBlur}px`);
  root.style.colorScheme = resolved;
  const themeColor = document.querySelector('meta[name="theme-color"]');
  themeColor?.setAttribute('content', resolved === 'dark' ? '#101322' : '#f2f4fc');
}

interface ThemeContextValue {
  prefs: ThemePrefs;
  resolved: 'light' | 'dark';
  setPrefs: (next: ThemePrefs) => void;
  resetTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({
  children,
  defaultPrefs,
  storageKey = STORAGE_KEY,
}: {
  children: ReactNode;
  defaultPrefs?: Partial<ThemePrefs>;
  storageKey?: string;
}) {
  const [prefs, setPrefsState] = useState<ThemePrefs>(() => {
    const loaded = loadThemePrefs(storageKey);
    return defaultPrefs ? normalizeTheme({ ...loaded, ...defaultPrefs }) : loaded;
  });
  const [systemDark, setSystemDark] = useState(() =>
    typeof window === 'undefined' ? false : window.matchMedia('(prefers-color-scheme: dark)').matches,
  );

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const sync = () => setSystemDark(media.matches);
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);

  const resolved = prefs.mode === 'system' ? (systemDark ? 'dark' : 'light') : prefs.mode;

  useEffect(() => {
    applyTheme(prefs, resolved);
    saveThemePrefs(prefs, storageKey);
  }, [prefs, resolved, storageKey]);

  const setPrefs = (next: ThemePrefs) => setPrefsState(normalizeTheme(next));
  const resetTheme = () => setPrefsState(defaultPrefs ? normalizeTheme({ ...DEFAULT_THEME, ...defaultPrefs }) : DEFAULT_THEME);

  const antdConfig = useMemo(() => {
    const dark = resolved === 'dark';
    return {
      algorithm: dark ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm,
      token: {
        colorPrimary: prefs.accent,
        colorInfo: prefs.accent,
        colorLink: prefs.accent,
        colorSuccess: dark ? '#4ed6a4' : '#12815f',
        colorWarning: dark ? '#ffc65c' : '#af7215',
        colorError: dark ? '#ff8196' : '#c84a64',
        colorText: dark ? '#f1f4ff' : '#1a1d2b',
        colorTextSecondary: dark ? '#a9b1c7' : '#636a7d',
        colorTextTertiary: dark ? '#828ba4' : '#8b91a3',
        colorBorder: 'var(--dk-border)',
        colorBorderSecondary: 'var(--dk-border)',
        colorBgContainer: 'var(--dk-glass-bg-strong)',
        // Floating AntD surfaces (menus, popovers, dialogs, drawers) must be
        // fully opaque: glass is reserved for page panels.
        colorBgElevated: 'var(--dk-surface)',
        colorBgLayout: 'transparent',
        colorFillAlter: dark ? 'rgba(255,255,255,0.045)' : 'rgba(255,255,255,0.34)',
        borderRadius: Math.min(18, Math.max(8, Math.round(prefs.radius * 0.56))),
        controlHeight: 38,
        fontFamily: FONT_STACK,
        fontSize: 14,
        boxShadow: 'var(--dk-glass-shadow)',
        boxShadowSecondary: 'var(--dk-glass-shadow)',
      },
      components: {
        Button: { fontWeight: 600, primaryShadow: 'none', defaultShadow: 'none' },
        Layout: { headerBg: 'transparent', siderBg: 'transparent', bodyBg: 'transparent', footerBg: 'transparent' },
        Select: {
          colorBgElevated: 'var(--dk-surface)',
          optionSelectedBg: 'var(--dk-accent-soft)',
          optionActiveBg: 'var(--dk-accent-soft)',
        },
        Dropdown: { colorBgElevated: 'var(--dk-surface)' },
        Popover: { colorBgElevated: 'var(--dk-surface)' },
        Popconfirm: { colorBgElevated: 'var(--dk-surface)' },
        Tooltip: {
          colorBgSpotlight: 'var(--dk-surface-3)',
          colorTextLightSolid: 'var(--dk-text)',
        },
        Menu: { popupBg: 'var(--dk-surface)', subMenuItemBg: 'transparent' },
        DatePicker: { colorBgElevated: 'var(--dk-surface)' },
        ColorPicker: { colorBgElevated: 'var(--dk-surface)' },
        Cascader: { colorBgElevated: 'var(--dk-surface)' },
        TreeSelect: { colorBgElevated: 'var(--dk-surface)' },
        Mentions: { colorBgElevated: 'var(--dk-surface)' },
        Modal: {
          contentBg: 'var(--dk-surface)',
          headerBg: 'transparent',
          titleColor: dark ? '#f1f4ff' : '#1a1d2b',
        },
        Drawer: { colorBgElevated: 'var(--dk-surface)' },
        Table: {
          headerBg: dark ? 'rgba(255,255,255,0.045)' : 'rgba(255,255,255,0.35)',
          rowHoverBg: dark ? 'rgba(255,255,255,0.055)' : 'rgba(255,255,255,0.48)',
          colorBgContainer: 'transparent',
          borderColor: 'var(--dk-border)',
        },
        Tabs: { itemColor: dark ? '#a9b1c7' : '#636a7d', itemSelectedColor: prefs.accent },
        Segmented: {
          trackBg: dark ? 'rgba(255,255,255,0.065)' : 'rgba(24,30,55,0.055)',
          itemSelectedBg: dark ? 'rgba(255,255,255,0.14)' : 'rgba(255,255,255,0.85)',
        },
      },
    };
  }, [prefs.accent, prefs.radius, resolved]);

  const value = useMemo<ThemeContextValue>(
    () => ({ prefs, resolved, setPrefs, resetTheme }),
    [prefs, resolved, defaultPrefs],
  );

  return (
    <ThemeContext.Provider value={value}>
      <ConfigProvider locale={ruRU} theme={antdConfig}>
        <AntApp className="dk-ant-app">{children}</AntApp>
      </ConfigProvider>
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const value = useContext(ThemeContext);
  if (!value) throw new Error('useTheme is only available inside ThemeProvider');
  return value;
}

export function ThemeModeSwitch() {
  const { prefs, setPrefs } = useTheme();
  return (
    <Segmented
      block
      value={prefs.mode}
      options={[
        { value: 'light', label: t('ui.theme.mode.light') },
        { value: 'dark', label: t('ui.theme.mode.dark') },
        { value: 'system', label: t('ui.theme.mode.system') },
      ]}
      onChange={(mode) => setPrefs({ ...prefs, mode: mode as ThemeMode })}
    />
  );
}

function TokenSlider({
  label,
  value,
  min,
  max,
  step = 1,
  suffix = '',
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  suffix?: string;
  onChange: (value: number) => void;
}) {
  return (
    <div className="dk-token-slider">
      <div className="dk-token-slider-label">
        <span>{label}</span>
        <output>{value}{suffix}</output>
      </div>
      <Slider
        min={min}
        max={max}
        step={step}
        value={value}
        tooltip={{ open: false }}
        onChange={(next) => onChange(Array.isArray(next) ? next[0] : next)}
      />
    </div>
  );
}

/** Live theme builder: mode, accent, liquid-glass tokens and a custom image background. */
export function ThemeStudio({ compact = false }: { compact?: boolean }) {
  const { prefs, setPrefs, resetTheme } = useTheme();
  const [imageUrl, setImageUrl] = useState(prefs.backgroundImage ?? '');
  const [imageError, setImageError] = useState('');
  const update = (patch: Partial<ThemePrefs>) => setPrefs({ ...prefs, ...patch });

  useEffect(() => {
    setImageUrl(prefs.backgroundImage?.startsWith('data:') ? '' : prefs.backgroundImage ?? '');
  }, [prefs.backgroundImage]);

  const applyImage = () => {
    const value = imageUrl.trim();
    if (!/^(https?:\/\/|\/|data:image\/|blob:)/i.test(value)) {
      setImageError(t('ui.theme.imageInvalidUrl'));
      return;
    }
    setImageError('');
    update({ backgroundImage: value, background: 'image' });
  };

  const uploadImage = (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setImageError(t('ui.theme.imageInvalidFile'));
      return;
    }
    if (file.size > 6 * 1024 * 1024) {
      setImageError(t('ui.theme.imageTooLarge'));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== 'string') return;
      setImageError('');
      update({ backgroundImage: reader.result, background: 'image' });
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className={`dk-studio ${compact ? 'is-compact' : ''}`}>
      <section className="dk-studio-section">
        <div className="dk-studio-label">{t('ui.theme.modeSection')}</div>
        <ThemeModeSwitch />
      </section>

      <section className="dk-studio-section">
        <div className="dk-studio-label">{t('ui.theme.accentSection')}</div>
        <div className="dk-swatches">
          {ACCENT_PRESETS.map((color) => (
            <button
              key={color}
              type="button"
              className={`dk-swatch ${prefs.accent.toLowerCase() === color ? 'is-active' : ''}`}
              style={{ background: color }}
              aria-label={t('ui.theme.accentSwatchAria', { color })}
              aria-pressed={prefs.accent.toLowerCase() === color}
              onClick={() => update({ accent: color })}
            />
          ))}
          <ColorPicker
            value={prefs.accent}
            onChangeComplete={(color) => update({ accent: color.toHexString() })}
            size="small"
          />
        </div>
      </section>

      <section className="dk-studio-section">
        <div className="dk-studio-label">{t('ui.theme.glassSection')}</div>
        <div className="dk-glass-presets">
          {GLASS_PRESETS.map((preset) => {
            const active = prefs.opacity === preset.opacity && prefs.blur === preset.blur && prefs.saturation === preset.saturation;
            return (
              <button
                key={preset.label}
                type="button"
                className={`dk-choice ${active ? 'is-active' : ''}`}
                onClick={() => update({ opacity: preset.opacity, blur: preset.blur, saturation: preset.saturation })}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
        <div className="dk-slider-grid">
          <TokenSlider label={t('ui.theme.blur')} value={prefs.blur} min={0} max={48} suffix=" px" onChange={(blur) => update({ blur })} />
          <TokenSlider label={t('ui.theme.saturation')} value={prefs.saturation} min={100} max={240} suffix="%" onChange={(saturation) => update({ saturation })} />
          <TokenSlider label={t('ui.theme.opacity')} value={prefs.opacity} min={24} max={96} suffix="%" onChange={(opacity) => update({ opacity })} />
          <TokenSlider label={t('ui.theme.radius')} value={prefs.radius} min={8} max={32} suffix=" px" onChange={(radius) => update({ radius })} />
        </div>
        <div className="dk-switch-row">
          <span><strong>{t('ui.theme.effects')}</strong><small>{t('ui.theme.effectsHint')}</small></span>
          <Switch checked={prefs.effects} onChange={(effects) => update({ effects })} aria-label={t('ui.theme.effects')} />
        </div>
      </section>

      <section className="dk-studio-section">
        <div className="dk-studio-label">{t('ui.theme.backgroundSection')}</div>
        <div className="dk-bg-grid">
          {BACKGROUNDS.map((background) => (
            <button
              key={background.value}
              type="button"
              className={`dk-bg-option ${prefs.background === background.value ? 'is-active' : ''}`}
              onClick={() =>
                update({
                  background: background.value,
                  ...(background.value === 'image' && !prefs.backgroundImage
                    ? { backgroundImage: DEFAULT_THEME.backgroundImage }
                    : {}),
                })
              }
            >
              <span
                className={`dk-bg-thumb dk-bg-thumb-${background.value}`}
                style={background.value === 'image' && prefs.backgroundImage
                  ? { backgroundImage: `url("${prefs.backgroundImage}")` }
                  : undefined}
              />
              <span><strong>{background.label}</strong><small>{background.hint}</small></span>
            </button>
          ))}
        </div>
        <div className="dk-image-controls">
          <div className="dk-studio-label dk-label-inner">{t('ui.theme.customImage')}</div>
          <div className="dk-url-row">
            <Input
              value={imageUrl}
              onChange={(event) => setImageUrl(event.target.value)}
              onPressEnter={applyImage}
              placeholder={t('ui.theme.imagePlaceholder')}
              aria-label={t('ui.theme.imageUrlAria')}
              status={imageError ? 'error' : undefined}
            />
            <AntButton onClick={applyImage}>{t('ui.theme.imageApply')}</AntButton>
          </div>
          <div className="dk-upload-row">
            <label className="dk-file-button">
              <input
                type="file"
                accept="image/*"
                onChange={(event) => {
                  uploadImage(event.target.files?.[0]);
                  event.currentTarget.value = '';
                }}
              />
              {t('ui.theme.imageUpload')}
            </label>
            <span>{prefs.backgroundImage?.startsWith('data:') ? t('ui.theme.imageLocal') : t('ui.theme.imageNotLoaded')}</span>
          </div>
          {imageError && <div className="dk-field-error" role="alert">{imageError}</div>}
          <div className="dk-slider-grid dk-slider-grid-image">
            <TokenSlider label={t('ui.theme.scrim')} value={prefs.scrim} min={0} max={80} suffix="%" onChange={(scrim) => update({ scrim })} />
            <TokenSlider label={t('ui.theme.imageBlur')} value={prefs.imageBlur} min={0} max={20} suffix=" px" onChange={(imageBlur) => update({ imageBlur })} />
          </div>
        </div>
      </section>

      <div className="dk-studio-foot">
        <span>{t('ui.theme.footerNote')}</span>
        <AntButton size="small" onClick={resetTheme}>{t('ui.theme.reset')}</AntButton>
      </div>
    </div>
  );
}

export interface ThemeStudioDrawerProps extends Omit<DrawerProps, 'children'> {
  compact?: boolean;
}

/**
 * Theme Studio hosted in the kit's opaque Drawer. The width follows the
 * Drawer default (90% of the viewport); pass `width` to pin a fixed size.
 * `ThemeStudio` itself stays available for inline use (see the Theme page).
 */
export function ThemeStudioDrawer({ compact = false, className, title, ...rest }: ThemeStudioDrawerProps) {
  return (
    <Drawer
      {...rest}
      title={title ?? <span className="dk-drawer-title"><BgColorsOutlined /> {t('ui.theme.drawerTitle')}</span>}
      className={cx('dk-theme-drawer', className)}
    >
      <ThemeStudio compact={compact} />
    </Drawer>
  );
}
