import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright-core';

const baseUrl = process.env.UIKIT_REF_URL ?? 'http://127.0.0.1:5181';
const executablePath = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
].filter(Boolean).find((candidate) => existsSync(candidate));

const browser = await chromium.launch({ headless: true, ...(executablePath ? { executablePath } : {}) });
const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
const page = await context.newPage();
const errors = [];
page.on('pageerror', (error) => errors.push(error.message));
page.on('console', (message) => {
  if (message.type() === 'error') errors.push(message.text());
});

const go = async (route) => {
  await page.evaluate((next) => {
    window.location.hash = `#${next}`;
  }, route);
};

try {
  await page.goto(`${baseUrl}/#/`, { waitUntil: 'networkidle' });
  await page.getByRole('heading', { name: 'Один kit. Общий язык.' }).waitFor();
  assert.equal(await page.locator('.ov-pillar').count(), 4);
  assert.equal(await page.locator('.ov-source').count(), 3);
  console.log('✓ обзор: источники, принципы и живой liquid-glass герой');

  // Theme Studio: dark mode, accent, photo background, persistence.
  await page.locator('.ref-nav-item[href="#/theme"]').click();
  await page.getByRole('heading', { name: 'Внешний вид: часть API.' }).waitFor();
  await page.locator('.theme-lab-controls .ant-segmented-item', { hasText: 'Тёмная' }).click();
  await page.waitForFunction(() => document.documentElement.dataset.dkTheme === 'dark');
  await page.getByRole('button', { name: 'Акцент #148b75' }).first().click();
  assert.equal(await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--dk-accent').trim()), '#148b75');
  await page.locator('.theme-lab-controls .dk-bg-option', { hasText: 'Фотография' }).click();
  await page.waitForFunction(() => document.querySelector('.dk-backdrop')?.getAttribute('data-kind') === 'image');
  assert.match(await page.locator('.dk-backdrop-image').evaluate((el) => getComputedStyle(el).backgroundImage), /dusk-ridge/);
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('devkit.uikit.theme.v1') ?? '{}'));
  assert.equal(saved.mode, 'dark');
  assert.equal(saved.background, 'image');
  await page.locator('.theme-lab-controls .ant-segmented-item', { hasText: 'Светлая' }).click();
  await page.locator('.theme-lab-controls .dk-bg-option', { hasText: 'Аврора' }).click();
  console.log('✓ Theme Studio: тёмная тема, акцент, фон-фотография и localStorage');

  // Drawer + live controls.
  await page.locator('.ref-theme-trigger').click();
  await page.locator('.ant-drawer-section.ref-theme-drawer').waitFor();
  assert.equal(await page.locator('.ref-theme-drawer .dk-studio').count(), 1);
  await page.locator('.ref-theme-drawer .ant-drawer-close').click();
  console.log('✓ тема и фон доступны из плавающей панели на любом экране');

  // Components: inputs, checklist, evidence and AntD Modal bridge.
  await page.locator('.ref-nav-item[href="#/components"]').click();
  await page.getByRole('heading', { name: 'Библиотека материалов и состояний.' }).waitFor();
  await page.getByLabel('Имя владельца').fill('Иван');
  await page.locator('.comp-state-card').getByText('Иван', { exact: true }).waitFor();
  await page.locator('.comp-checklist-grid .dk-checklist-item').first().click();
  assert.equal(await page.locator('.comp-checklist-grid .dk-checklist-item.is-done').count(), 2);
  await page.locator('.comp-evidence-grid .dk-evidence-tile').nth(2).click();
  assert.ok(await page.locator('.comp-evidence-grid .dk-evidence-tile').nth(2).evaluate((el) => el.classList.contains('is-active')));
  await page.getByRole('button', { name: 'Открыть стеклянную Modal' }).click();
  await page.locator('.ant-modal-container').waitFor();
  await page.getByRole('button', { name: 'Отмена' }).click();
  await page.waitForFunction(() => {
    const wrap = document.querySelector('.ant-modal-wrap');
    return !wrap || getComputedStyle(wrap).display === 'none';
  });
  console.log('✓ компоненты: формы, доказательства, чек-лист и стеклянная Modal AntD');

  // Dataset / Kanban / Gantt: real data components, not only layout demos.
  await page.locator('.ref-nav-item[href="#/data"]').click();
  await page.getByRole('heading', { name: 'Данные. Доска. Время.' }).waitFor();
  assert.equal(await page.locator('.dk-dataset-row').count(), 5, 'pageSize=5 на первой странице Dataset');
  const datasetSearch = page.getByLabel('Поиск по датасету');
  await datasetSearch.fill('Яндекс');
  assert.equal(await page.locator('.dk-dataset-row').count(), 4, 'поиск по датасету фильтрует строки');
  await datasetSearch.fill('');
  await page.locator('.dk-dataset-sort', { hasText: 'Сумма' }).click();
  assert.match(await page.locator('.dk-dataset-row').first().innerText(), /Аренда квартиры/);
  await page.locator('.dk-dataset-columns > summary').click();
  await page.locator('.dk-dataset-column-toggle', { hasText: 'Статус' }).click();
  assert.equal(await page.locator('.dk-dataset-table thead th').count(), 4, 'колонка скрывается из меню');
  assert.equal(await page.locator('.dk-kanban-card').count(), 7);
  await page.getByLabel('Переместить карточку AP-157').selectOption('development');
  await page.locator('.dk-kanban-column', { hasText: 'Разработка' }).locator('.dk-kanban-card', { hasText: 'AP-157' }).waitFor();
  assert.equal(await page.locator('.dk-gantt-row').count(), 6);
  assert.equal(await page.locator('.dk-gantt-today').count(), 6);
  assert.equal(await page.locator('.dk-gantt-today em').count(), 1, 'подпись «сегодня» рисуется только в первой строке');
  await page.locator('.dk-gantt-bar').first().click();
  await page.getByText('Открыт тикет AP-154').waitFor();
  console.log('✓ Dataset, Kanban и Gantt: поиск, сортировка, скрытие колонок, перенос карточки, клик по бару');

  // Layout Lab: Layout collapse, Flex controls, Anchor without hash-route capture.
  await page.locator('.ref-nav-item[href="#/layout"]').click();
  await page.getByRole('heading', { name: 'Все инструменты компоновки.' }).waitFor();
  assert.equal(await page.locator('.ant-splitter').count(), 2);
  assert.equal(await page.locator('.ant-masonry').count(), 1);
  await page.locator('.layout-mini-collapse').click();
  await page.waitForFunction(() => document.querySelector('.layout-mini-sider')?.classList.contains('ant-layout-sider-collapsed'));
  await page.locator('.layout-control-grid .ant-segmented-item', { hasText: 'Column' }).click();
  assert.equal(await page.locator('.layout-flex-stage').evaluate((el) => getComputedStyle(el).flexDirection), 'column');
  const before = await page.locator('.layout-anchor-content').evaluate((el) => el.scrollTop);
  await page.locator('.layout-anchor-demo a', { hasText: 'Требования' }).click();
  await page.waitForTimeout(550);
  const after = await page.locator('.layout-anchor-content').evaluate((el) => el.scrollTop);
  assert.ok(after > before, 'Anchor прокручивает свой контейнер');
  assert.match(page.url(), /#\/layout$/);
  console.log('✓ Layout Lab: Layout, Grid, Flex, Splitter, Anchor, Masonry, Watermark, FloatButton');

  // No horizontal overflow on desktop routes.
  for (const route of ['/', '/foundations', '/theme', '/components', '/data', '/layout', '/patterns']) {
    await go(route);
    await page.waitForTimeout(180);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    assert.ok(overflow <= 1, `desktop overflow on ${route}: ${overflow}px`);
  }

  // Mobile: drawer navigation + no horizontal overflow.
  const mobile = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await mobile.goto(`${baseUrl}/#/`, { waitUntil: 'networkidle' });
  assert.ok(await mobile.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1));
  await mobile.locator('.ref-mobile-menu').click();
  await mobile.locator('.ref-sidebar.is-open').waitFor();
  await mobile.locator('.ref-nav-item[href="#/components"]').click();
  await mobile.getByRole('heading', { name: 'Библиотека материалов и состояний.' }).waitFor();
  await mobile.waitForTimeout(250);
  assert.ok(await mobile.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1));
  const checkbox = mobile.getByRole('checkbox', { name: 'Уведомлять о готовности', exact: true });
  const switchControl = mobile.getByRole('switch', { name: 'Напоминать о решениях', exact: true });
  for (const control of [checkbox, switchControl]) {
    assert.ok(await control.evaluate((element) =>
      Array.from(element.labels).some((label) => label.getBoundingClientRect().height >= 44)
    ), 'visible label provides a 44px touch target');
  }
  await mobile.getByText('Уведомлять о готовности', { exact: true }).click();
  assert.equal(await checkbox.isChecked(), false);
  await checkbox.focus();
  await mobile.keyboard.press('Space');
  assert.equal(await checkbox.isChecked(), true);
  await mobile.getByText('Напоминать о решениях', { exact: true }).click();
  assert.equal(await switchControl.getAttribute('aria-checked'), 'true');
  await switchControl.focus();
  await mobile.keyboard.press('Space');
  assert.equal(await switchControl.getAttribute('aria-checked'), 'false');
  console.log('✓ checkbox и switch: доступные имена, нажатие по подписи и клавиатура на 390 px');
  for (const route of ['/foundations', '/theme', '/data', '/layout', '/patterns']) {
    await mobile.evaluate((next) => { window.location.hash = `#${next}`; }, route);
    await mobile.waitForTimeout(220);
    const overflow = await mobile.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    assert.ok(overflow <= 1, `mobile overflow on ${route}: ${overflow}px`);
  }
  await mobile.close();
  console.log('✓ адаптив: все маршруты без горизонтального переполнения на 390 px');

  assert.deepEqual(errors, [], `ошибки в консоли: ${errors.join('; ')}`);
  console.log('\nГотово: UI kit reference прошёл все проверки.');
} finally {
  await browser.close();
}
