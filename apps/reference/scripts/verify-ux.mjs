import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

/**
 * UX verification for the typography / overlay overhaul.
 *
 *   npm run build
 *   npm run preview -w @xaylpq/ui-kit-reference
 *   npm run test:ux -w @xaylpq/ui-kit-reference
 *
 * Uses UIKIT_REF_URL (default http://127.0.0.1:5181). Checks the built CSS and
 * font assets, then drives the production preview in light and dark themes with
 * the glass opacity deliberately set to its minimum (24%) over a photo, so a
 * see-through overlay regression is impossible to miss.
 */

const baseUrl = process.env.UIKIT_REF_URL ?? 'http://127.0.0.1:5181';
const baseOrigin = new URL(baseUrl).origin;
const here = path.dirname(fileURLToPath(import.meta.url));
const referenceDist = path.resolve(here, '../dist');
const uiKitDist = path.resolve(here, '../../../packages/ui-kit/dist');
const executablePath = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
].filter(Boolean).find((candidate) => existsSync(candidate));

const PASSED = [];
const pass = (label) => {
  PASSED.push(label);
  console.log(`✓ ${label}`);
};

/* ------------------------------ static assets ------------------------------ */

const fontFiles = [
  'onest-cyrillic-ext-wght-normal.woff2',
  'onest-cyrillic-wght-normal.woff2',
  'onest-latin-ext-wght-normal.woff2',
  'onest-latin-wght-normal.woff2',
  'jetbrains-mono-cyrillic-ext-wght-normal.woff2',
  'jetbrains-mono-cyrillic-wght-normal.woff2',
  'jetbrains-mono-latin-ext-wght-normal.woff2',
  'jetbrains-mono-latin-wght-normal.woff2',
];

const uiKitCss = readFileSync(path.join(uiKitDist, 'ui-kit.css'), 'utf8');
const referenceAssets = readdirSync(path.join(referenceDist, 'assets'));
for (const file of fontFiles) {
  assert.ok(existsSync(path.join(uiKitDist, file)), `ui-kit dist font missing: ${file}`);
  assert.ok(uiKitCss.includes(`url(./${file})`), `ui-kit.css does not reference ./${file}`);
  assert.ok(
    referenceAssets.some((name) => name.startsWith(file.replace('.woff2', '')) && name.endsWith('.woff2')),
    `reference dist font missing: ${file}`,
  );
}
assert.equal((uiKitCss.match(/@font-face/g) ?? []).length, 8, 'ui-kit.css must contain 8 @font-face blocks');
assert.equal((uiKitCss.match(/font-display:swap/g) ?? []).length, 8, 'all @font-face blocks must use font-display: swap');
assert.equal((uiKitCss.match(/font-weight:100 900/g) ?? []).length, 4, 'Onest must declare a 100–900 variable range');
assert.equal((uiKitCss.match(/font-weight:100 800/g) ?? []).length, 4, 'JetBrains Mono must declare a 100–800 variable range');
assert.equal((uiKitCss.match(/unicode-range:/g) ?? []).length, 8, 'every @font-face must declare a unicode-range');
assert.ok(!uiKitCss.includes('data:font'), 'ui-kit dist CSS must link woff2 files, not inline or fetch them from a CDN');
assert.ok(!/fonts\.(googleapis|gstatic)\.com|cdn\.|unpkg\.com|jsdelivr/i.test(uiKitCss), 'no CDN font references in built CSS');
const referenceCssFile = readdirSync(path.join(referenceDist, 'assets')).find((file) => /^index-.*\.css$/.test(file));
assert.ok(referenceCssFile, 'reference CSS bundle not found — run the reference build');
const referenceCss = readFileSync(path.join(referenceDist, 'assets', referenceCssFile), 'utf8');
assert.equal((referenceCss.match(/@font-face/g) ?? []).length, 8, 'reference CSS must contain 8 @font-face blocks');
assert.ok(existsSync(path.join(referenceDist, 'assets', referenceCssFile)), 'reference CSS bundle must exist');
for (const file of fontFiles) {
  assert.ok(referenceCss.includes(file.replace('.woff2', '')), `reference CSS does not reference hashed ${file}`);
}
pass(`built assets: 8 @font-face blocks, 8 woff2 files in ui-kit dist and reference dist (font-display: swap, cyrillic+latin unicode-range)`);

/* -------------------------------- browser helpers ------------------------------- */

const browser = await chromium.launch({ headless: true, ...(executablePath ? { executablePath } : {}) });
const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
// Lowest glass opacity + photo background: opaque overlays must not depend on it.
await context.addInitScript(() => {
  window.localStorage.setItem(
    'devkit.uikit.theme.v1',
    JSON.stringify({
      mode: 'light',
      accent: '#5b5ce6',
      blur: 30,
      saturation: 175,
      opacity: 24,
      radius: 22,
      effects: false,
      background: 'image',
      backgroundImage: '/backgrounds/dusk-ridge.webp',
      scrim: 20,
      imageBlur: 0,
    }),
  );
});
const page = await context.newPage();
const errors = [];
const requests = [];
page.on('pageerror', (error) => errors.push(error.message));
page.on('console', (message) => {
  if (message.type() === 'error') errors.push(message.text());
});
page.on('request', (request) => requests.push(request.url()));

const rgba = (value) => {
  const match = /^rgba?\(([^)]+)\)$/.exec(value.trim());
  if (!match) throw new Error(`unexpected CSS colour: ${value}`);
  const parts = match[1].split(/[, /]+/).map((part) => Number(part.trim()));
  return { r: parts[0], g: parts[1], b: parts[2], a: parts.length > 3 ? parts[3] : 1 };
};
const alphaOf = (value) => rgba(value).a;
const luminance = ({ r, g, b }) => {
  const linear = (channel) => {
    const c = channel / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b);
};
const contrast = (foreground, background) => {
  const a = luminance(rgba(foreground));
  const b = luminance(rgba(background));
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
};

const readSurface = async (locator, label) => {
  await locator.waitFor({ state: 'visible' });
  const surface = await locator.evaluate((el) => {
    const cs = getComputedStyle(el);
    return {
      background: cs.backgroundColor,
      backdrop: cs.backdropFilter,
      color: cs.color,
      border: cs.borderTopColor,
      boxShadow: cs.boxShadow,
    };
  });
  assert.equal(alphaOf(surface.background), 1, `${label}: background alpha must be 1, got ${surface.background}`);
  assert.equal(surface.backdrop, 'none', `${label}: overlay must not use backdrop-filter, got ${surface.backdrop}`);
  assert.ok(surface.boxShadow !== 'none', `${label}: overlay should keep an elevation shadow`);
  const ratio = contrast(surface.color, surface.background);
  assert.ok(ratio >= 4.5, `${label}: text contrast ${ratio.toFixed(2)} is below 4.5:1 (${surface.color} on ${surface.background})`);
  return { ...surface, ratio };
};

const checkOverlays = async (theme) => {
  // --- Select dropdown ---
  await page.getByLabel('Роль').click();
  const select = await readSurface(page.locator('.ant-select-dropdown:visible').last(), `${theme} Select dropdown`);
  assert.ok(select.background !== 'rgba(0, 0, 0, 0)', `${theme} Select dropdown must be filled`);
  await page.keyboard.press('Escape');
  await page.waitForTimeout(350);
  pass(`${theme}: Select dropdown is opaque (${select.background}), no backdrop blur, contrast ${select.ratio.toFixed(1)}:1`);

  // --- Popover ---
  await page.getByRole('button', { name: 'Popover' }).click();
  const popover = await readSurface(page.locator('.ant-popover:visible .ant-popover-container').last(), `${theme} Popover`);
  await page.keyboard.press('Escape');
  await page.mouse.click(16, 16);
  await page.waitForTimeout(350);
  pass(`${theme}: Popover container is opaque (${popover.background}), contrast ${popover.ratio.toFixed(1)}:1`);

  // --- Tooltip ---
  await page.getByRole('button', { name: 'Tooltip' }).hover();
  const tooltip = await readSurface(page.locator('.ant-tooltip:visible .ant-tooltip-container').last(), `${theme} Tooltip`);
  await page.mouse.move(16, 16);
  await page.waitForTimeout(350);
  pass(`${theme}: Tooltip uses the raised solid surface (${tooltip.background}), contrast ${tooltip.ratio.toFixed(1)}:1`);

  // --- Modal ---
  await page.getByRole('button', { name: 'Открыть стеклянную Modal' }).click();
  const modal = await readSurface(page.locator('.ant-modal-container:visible').last(), `${theme} Modal container`);
  await page.getByRole('button', { name: 'Отмена' }).click();
  await page.waitForFunction(() => {
    const wrap = document.querySelector('.ant-modal-wrap');
    return !wrap || getComputedStyle(wrap).display === 'none';
  });
  await page.waitForTimeout(250);
  pass(`${theme}: Modal surface is opaque (${modal.background}), contrast ${modal.ratio.toFixed(1)}:1`);
};

const checkDrawer = async (theme, { viewportHeight = 900 } = {}) => {
  await page.setViewportSize({ width: 1440, height: viewportHeight });
  await page.locator('.ref-theme-trigger').click();
  const section = page.locator('.ant-drawer-section.ref-theme-drawer:visible').last();
  const drawer = await readSurface(section, `${theme} Drawer section`);
  const details = await section.evaluate((el) => {
    const root = el.closest('.ant-drawer');
    const body = el.querySelector('.ant-drawer-body');
    const rect = el.getBoundingClientRect();
    return {
      rootClasses: root ? Array.from(root.classList) : [],
      sectionClasses: Array.from(el.classList),
      role: el.getAttribute('role') ?? root?.querySelector('[role="dialog"]')?.getAttribute('role') ?? null,
      ariaModal: el.getAttribute('aria-modal') ?? root?.querySelector('[aria-modal]')?.getAttribute('aria-modal') ?? null,
      labelledBy: el.getAttribute('aria-labelledby') ?? root?.querySelector('[aria-labelledby]')?.getAttribute('aria-labelledby') ?? null,
      width: rect.width,
      height: rect.height,
      viewportWidth: window.innerWidth,
      viewportHeight: window.innerHeight,
      bodyOverflowY: body ? getComputedStyle(body).overflowY : null,
      bodyScrollHeight: body?.scrollHeight ?? 0,
      bodyClientHeight: body?.clientHeight ?? 0,
      studio: el.querySelectorAll('.dk-studio').length,
    };
  });
  assert.ok(details.rootClasses.includes('dk-drawer'), `${theme} Drawer root must carry dk-drawer`);
  assert.ok(details.sectionClasses.includes('dk-drawer-panel'), `${theme} Drawer section must carry dk-drawer-panel`);
  assert.ok(details.sectionClasses.includes('dk-theme-drawer'), `${theme} Theme drawer class missing`);
  assert.equal(details.studio, 1, `${theme} ThemeStudio must render inside the drawer`);
  assert.ok(details.width / details.viewportWidth >= 0.895 && details.width / details.viewportWidth <= 0.905, `${theme} ThemeStudioDrawer default width must be 90% of the viewport, got ${details.width}px / ${details.viewportWidth}px`);
  assert.equal(details.bodyOverflowY, 'auto', `${theme} Drawer body must be scrollable (overflow-y: auto)`);
  assert.ok(details.role === 'dialog', `${theme} Drawer must expose role="dialog", got ${details.role}`);
  assert.equal(details.ariaModal, 'true', `${theme} Drawer must expose aria-modal="true"`);
  assert.ok(details.labelledBy, `${theme} Drawer must be labelled by its title (aria-labelledby)`);

  // Short viewport: the body (not the page) scrolls; header stays pinned.
  if (viewportHeight <= 600) {
    const scroll = await section.evaluate((el) => {
      const body = el.querySelector('.ant-drawer-body');
      body.scrollTop = 0;
      body.scrollTo({ top: 320, behavior: 'instant' });
      return { scrollTop: body.scrollTop, scrollHeight: body.scrollHeight, clientHeight: body.clientHeight };
    });
    assert.ok(scroll.scrollHeight > scroll.clientHeight, `${theme} Drawer body should overflow on a ${viewportHeight}px viewport`);
    assert.ok(scroll.scrollTop > 0, `${theme} Drawer body did not scroll`);
    pass(`${theme}: Drawer body scrolls internally on a short viewport (${scroll.scrollHeight}px content in ${scroll.clientHeight}px viewport)`);
  }

  await page.locator('.ant-drawer-close:visible').last().click();
  await page.locator('.ant-drawer-section.ref-theme-drawer').waitFor({ state: 'hidden' });
  await page.waitForTimeout(350);
  return { ...drawer, ...details };
};

/* ---------------------------------- browser ---------------------------------- */

try {
  await page.goto(`${baseUrl}/#/components`, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  // Make sure the mono Cyrillic subset is exercised even if the page has not
  // rendered Cyrillic monospace text yet; then verify both families can draw it.
  await page.evaluate(async () => {
    await Promise.all([
      document.fonts.load('600 16px "Onest Variable"', 'Привет, devkit 0123'),
      document.fonts.load('500 14px "JetBrains Mono Variable"', 'Привет, devkit 0123'),
    ]);
    await document.fonts.ready;
  });

  // Typography
  const typography = await page.evaluate(() => {
    const root = getComputedStyle(document.documentElement);
    const app = getComputedStyle(document.querySelector('.dk-ant-app'));
    return {
      appFont: app.fontFamily,
      fontVar: root.getPropertyValue('--dk-font').trim(),
      monoVar: root.getPropertyValue('--dk-font-mono').trim(),
      onestLatin: document.fonts.check('600 16px "Onest Variable"', 'Hello, devkit 0123'),
      onestCyrillic: document.fonts.check('600 16px "Onest Variable"', 'Привет, devkit 0123'),
      monoLatin: document.fonts.check('500 14px "JetBrains Mono Variable"', 'const x = 1;'),
      monoCyrillic: document.fonts.check('500 14px "JetBrains Mono Variable"', 'Привет'),
      loaded: Array.from(document.fonts).filter((face) => face.status === 'loaded').map((face) => face.family),
      theme: document.documentElement.dataset.dkTheme,
      opacity: root.getPropertyValue('--dk-glass-bg').trim(),
    };
  });
  assert.equal(typography.theme, 'light');
  assert.match(typography.opacity, /0\.24\)$/, 'test setup must use the minimum glass opacity');
  assert.match(typography.appFont, /Onest Variable/, 'app font-family must lead with Onest Variable');
  assert.match(typography.fontVar, /Onest Variable/, '--dk-font must lead with Onest Variable');
  assert.match(typography.monoVar, /JetBrains Mono Variable/, '--dk-font-mono must lead with JetBrains Mono Variable');
  assert.ok(typography.onestLatin && typography.onestCyrillic, 'Onest Variable must cover Latin and Cyrillic');
  assert.ok(typography.monoLatin && typography.monoCyrillic, 'JetBrains Mono Variable must cover Latin and Cyrillic');
  assert.ok(typography.loaded.includes('Onest Variable'), 'Onest Variable must be reported as loaded');
  assert.ok(typography.loaded.includes('JetBrains Mono Variable'), 'JetBrains Mono Variable must be reported as loaded');
  const fontRequests = requests.filter((url) => /\.woff2(\?|$)/.test(url));
  assert.ok(fontRequests.length >= 2, 'browser should have fetched at least the Latin+localized woff2 subsets');
  assert.ok(fontRequests.some((url) => url.includes('onest-cyrillic')), 'Onest Cyrillic subset should be actually fetched');
  assert.ok(fontRequests.some((url) => url.includes('onest-latin')), 'Onest Latin subset should be actually fetched');
  assert.ok(fontRequests.every((url) => url.startsWith(baseOrigin)), 'fonts must be served from the app origin, not a CDN');
  const external = requests.filter((url) => !url.startsWith(baseOrigin) && !url.startsWith('data:') && !url.startsWith('blob:'));
  assert.deepEqual(external, [], `unexpected external requests: ${external.join(', ')}`);
  pass(`fonts: Onest Variable (Latin+Cyrillic) and JetBrains Mono Variable loaded via ${fontRequests.length} local woff2 fetches; --dk-font/--dk-font-mono/AntD fontFamily wired`);
  pass(`no external/CDN requests (${requests.length} requests, all ${baseOrigin})`);

  // Overlays in light theme
  await checkOverlays('light');
  const lightDrawer = await checkDrawer('light');
  pass(`light: ThemeStudioDrawer is opaque (${lightDrawer.background}), 90% width (${lightDrawer.width}/${lightDrawer.viewportWidth}px), role=dialog, aria-modal, labelled, body scrolls`);

  // Short viewport scroll check (drawer only; back to 900 afterwards)
  await checkDrawer('light', { viewportHeight: 520 });
  await page.setViewportSize({ width: 1440, height: 900 });

  // Dark theme
  await page.getByRole('button', { name: 'Включить тёмную тему' }).click();
  await page.waitForFunction(() => document.documentElement.dataset.dkTheme === 'dark');
  await page.waitForTimeout(350);
  const surfaces = await page.evaluate(() => {
    const root = getComputedStyle(document.documentElement);
    return {
      surface: root.getPropertyValue('--dk-surface').trim(),
      surface2: root.getPropertyValue('--dk-surface-2').trim(),
      surface3: root.getPropertyValue('--dk-surface-3').trim(),
      text: root.getPropertyValue('--dk-text').trim(),
      theme: document.documentElement.dataset.dkTheme,
    };
  });
  assert.equal(surfaces.theme, 'dark');
  assert.ok(surfaces.surface && surfaces.surface2 && surfaces.surface3, 'solid surface tokens must be defined in dark theme');
  pass(`dark: solid tokens --dk-surface=${surfaces.surface}, --dk-surface-2=${surfaces.surface2}, --dk-surface-3=${surfaces.surface3}`);

  await checkOverlays('dark');
  const darkDrawer = await checkDrawer('dark');
  pass(`dark: ThemeStudioDrawer is opaque (${darkDrawer.background}), 90% width, scrollable, accessible dialog`);

  assert.deepEqual(errors, [], `console/page errors: ${errors.join('; ')}`);
  pass('no page errors or console errors during the run');
  console.log(`\nDone: ${PASSED.length} checks passed (light + dark, minimum glass opacity over a photo).`);
} finally {
  await browser.close();
}
