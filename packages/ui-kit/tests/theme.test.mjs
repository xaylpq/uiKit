import assert from 'node:assert/strict';
import test from 'node:test';
import {
  ACCENT_PRESETS,
  BACKGROUNDS,
  Dataset,
  DEFAULT_THEME,
  GanttChart,
  GLASS_PRESETS,
  KanbanBoard,
  accentContrast,
  loadThemePrefs,
  normalizeTheme,
  resolveTheme,
  saveThemePrefs,
} from '../dist/ui-kit.js';

test('presets are complete and sane', () => {
  assert.equal(ACCENT_PRESETS.length, 7);
  assert.ok(ACCENT_PRESETS.every((color) => /^#[0-9a-f]{6}$/i.test(color)));
  assert.equal(GLASS_PRESETS.length, 3);
  assert.deepEqual(BACKGROUNDS.map((item) => item.value), ['aurora', 'lagoon', 'dusk', 'paper', 'image', 'none']);
  assert.deepEqual(normalizeTheme(null), DEFAULT_THEME);
  assert.deepEqual(normalizeTheme(undefined), DEFAULT_THEME);
  assert.equal(typeof Dataset, 'function');
  assert.equal(typeof GanttChart, 'function');
  assert.equal(typeof KanbanBoard, 'function');
});

test('normalizeTheme clamps numbers and rejects invalid values', () => {
  const normalized = normalizeTheme({
    mode: 'sepia',
    accent: 'red',
    blur: -30,
    saturation: 999,
    opacity: 5,
    radius: 100,
    effects: 'yes',
    background: 'video',
    backgroundImage: 'javascript:alert(1)',
    scrim: 200,
    imageBlur: -4,
  });
  assert.equal(normalized.mode, 'light');
  assert.equal(normalized.accent, DEFAULT_THEME.accent);
  assert.equal(normalized.blur, 0);
  assert.equal(normalized.saturation, 240);
  assert.equal(normalized.opacity, 24);
  assert.equal(normalized.radius, 32);
  assert.equal(normalized.effects, true);
  assert.equal(normalized.background, 'aurora');
  assert.equal(normalized.backgroundImage, DEFAULT_THEME.backgroundImage);
  assert.equal(normalized.scrim, 90);
  assert.equal(normalized.imageBlur, 0);
  assert.deepEqual(normalizeTheme(normalized), normalized);
});

test('normalizeTheme accepts own image URLs and null', () => {
  for (const image of ['https://example.com/bg.webp', '/backgrounds/custom.png', 'data:image/png;base64,AAAA', 'blob:http://localhost/1']) {
    const normalized = normalizeTheme({ background: 'image', backgroundImage: image });
    assert.equal(normalized.background, 'image');
    assert.equal(normalized.backgroundImage, image);
  }
  assert.equal(normalizeTheme({ backgroundImage: null }).backgroundImage, null);
  assert.equal(normalizeTheme({ backgroundImage: 'file:///etc/passwd' }).backgroundImage, DEFAULT_THEME.backgroundImage);
});

test('accentContrast returns readable ink for extremes and a safe fallback', () => {
  assert.equal(accentContrast('#000000'), '#ffffff');
  assert.equal(accentContrast('#ffffff'), '#0b1220');
  assert.equal(accentContrast('#5b5ce6'), '#ffffff');
  assert.equal(accentContrast('not-a-color'), '#ffffff');
});

test('theme persistence survives round-trip and tolerates broken storage', () => {
  const storage = new Map();
  globalThis.window = {
    localStorage: {
      getItem: (key) => storage.get(key) ?? null,
      setItem: (key, value) => storage.set(key, value),
    },
    matchMedia: () => ({ matches: true }),
  };
  const prefs = normalizeTheme({
    mode: 'dark',
    accent: '#148b75',
    blur: 18,
    saturation: 140,
    opacity: 80,
    radius: 12,
    effects: false,
    background: 'image',
    backgroundImage: '/backgrounds/dusk-ridge.webp',
    scrim: 55,
    imageBlur: 6,
  });
  saveThemePrefs(prefs, 'test-key');
  assert.deepEqual(loadThemePrefs('test-key'), prefs);
  storage.set('broken', '{not-json');
  assert.deepEqual(loadThemePrefs('broken'), DEFAULT_THEME);
  assert.deepEqual(loadThemePrefs('missing'), DEFAULT_THEME);
});

test('theme persistence does not throw when localStorage is unavailable', () => {
  globalThis.window = {
    localStorage: {
      getItem() { throw new Error('blocked'); },
      setItem() { throw new Error('quota'); },
    },
    matchMedia: () => ({ matches: false }),
  };
  assert.deepEqual(loadThemePrefs('quota-test'), DEFAULT_THEME);
  assert.doesNotThrow(() => saveThemePrefs({ ...DEFAULT_THEME, opacity: 96 }, 'quota-test'));
});

test('resolveTheme resolves explicit modes and the system preference', () => {
  globalThis.window = { matchMedia: () => ({ matches: true }) };
  assert.equal(resolveTheme('light'), 'light');
  assert.equal(resolveTheme('dark'), 'dark');
  assert.equal(resolveTheme('system'), 'dark');
  globalThis.window = { matchMedia: () => ({ matches: false }) };
  assert.equal(resolveTheme('system'), 'light');
});
