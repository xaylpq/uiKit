# devkit UI Kit

**Liquid glass референс-дизайн-система для продуктов devkit.**

В версии 0.1.1 улучшены общие поля CheckboxField и SwitchField, доступные имена и управление с клавиатуры. Подписи стали действующими целями нажатия, а на мобильных экранах предусмотрена высота 44 px. Эти проверенные изменения используются в консоли devkit и стартовом шаблоне приложений.

Репозиторий: [xaylpq/uiKit](https://github.com/xaylpq/uiKit) · Витрина: [dev.znws-project.ru](https://dev.znws-project.ru/)

Пакет `@xaylpq/ui-kit` — это не ещё одна библиотека компонентов, а общий язык интерфейсов:

- **Liquid glass** — токены прозрачности, blur, насыщенности, скругления и бликов;
- **Theme engine** — светлая / тёмная / системная тема, акцент, три пресета стекла и тонкая настройка ползунками;
- **Фон** — `aurora`, `lagoon`, `dusk`, `paper`, `none` и собственная картинка (URL, файл или `data:image`);
- **Компоненты** — выделены из Atlas, Atlas Personal и утверждённого прототипа Devkit Owner Console;
- **Данные и планирование** — `Dataset` (поиск, сортировка, группы, колонки, пагинация), `KanbanBoard` (drag-and-drop + selector для клавиатуры) и `GanttChart` (диапазон по датам, прогресс, линия «сегодня»);
- **Layout Ant Design 6** — все инструменты компоновки реэкспортируются из AntD: `Layout`, `Row`, `Col`, `Flex`, `Space`, `Splitter`, `Divider`, `Affix`, `Anchor`, `Breadcrumb`, `FloatButton`, `Masonry`, `Watermark`.

## Структура

```text
uiKit/
  packages/ui-kit/       @xaylpq/ui-kit: компоненты, тема, CSS-токены, .d.ts
  apps/reference/        живая витрина и Layout Lab на Vite + React + Ant Design 6
  docs/provenance.md     что и откуда выделено
  .github/workflows/     typecheck + build + UI smoke в CI
```

## Запуск витрины

```powershell
npm install
npm run dev          # http://127.0.0.1:5181
```

Production-сборка:

```powershell
npm run build        # packages/ui-kit/dist + apps/reference/dist
npm run preview      # http://127.0.0.1:5181
```

Проверки:

```powershell
npm run typecheck    # обе workspace-единицы
npm test             # unit-тесты темы и нормализации фонов
npm run test:ui      # Playwright Core + системный Chrome; нужен запущенный preview
```

## Использование пакета

```tsx
import '@xaylpq/ui-kit/styles.css';
import {
  ThemeProvider, ThemeBackdrop, ThemeStudio,
  GlassPanel, Button, MetricCard, DecisionRow,
  Layout, Row, Col, Flex, Space, Splitter,
} from '@xaylpq/ui-kit';

export function App() {
  return (
    <ThemeProvider>
      <ThemeBackdrop />
      <GlassPanel>
        <DecisionRow
          kind="release"
          title="Экспорт выписки в PDF"
          description="5 доказательств · ревью approve · CI 4/4"
        />
      </GlassPanel>
    </ThemeProvider>
  );
}
```

`ThemeProvider` оборачивает Ant Design `ConfigProvider` и `App`, выставляет CSS-переменные `--dk-*` на `<html>`, разрешает режим `system` по `prefers-color-scheme` и сохраняет настройки под ключом `devkit.uikit.theme.v1`. `ThemeStudio` можно встроить в страницу настроек или открыть в `Drawer`.

### API темы

```ts
interface ThemePrefs {
  mode: 'light' | 'dark' | 'system';
  accent: string;          // #rrggbb
  blur: number;            // 0..56 px
  saturation: number;      // 100..240 %
  opacity: number;         // 24..96 %
  radius: number;          // 8..32 px
  effects: boolean;
  background: 'aurora' | 'lagoon' | 'dusk' | 'paper' | 'image' | 'none';
  backgroundImage: string | null;
  scrim: number;           // 0..90 %
  imageBlur: number;       // 0..24 px
}
```

`useTheme()` возвращает `{ prefs, resolved, setPrefs, resetTheme }`. Чистые функции `normalizeTheme`, `loadThemePrefs`, `saveThemePrefs`, `applyTheme`, `resolveTheme`, `accentContrast` экспортируются для серверных/тестовых сценариев и собственных настроек.

Изображение фона: в `ThemeStudio` можно вставить URL, загрузить файл до 6 МБ или использовать встроенный `apps/reference/public/backgrounds/dusk-ridge.webp`. Затемнение (`scrim`) и размытие фото настраиваются отдельно, чтобы стекло и текст оставались читаемыми. При переполнении `localStorage` тема продолжает работать в памяти.

## Компоненты

- **Основа:** `ThemeProvider`, `ThemeBackdrop`, `ThemeStudio`, `ThemeModeSwitch`, `useTheme`.
- **Примитивы:** `GlassPanel`, `Card`, `Button`, `IconButton`, `Badge`, `StatusPill`, `Avatar`, `Alert`, `EmptyState`, `Spinner`, `PageHeader`.
- **Поля:** `TextField`, `TextAreaField`, `SelectField`, `SearchField`, `CheckboxField`, `SwitchField`.
- **Паттерны прототипа:** `Monogram`, `HarnessAvatar`, `ProgressRing`, `Sparkline`, `MetricCard`, `DecisionRow`, `GateChecklist`, `EvidenceTile`, `Checklist`.
- **Данные и планирование:** `Dataset`, `KanbanBoard`, `GanttChart`.
- **Ant Design bridge:** прозрачные поверхности, поля, таблицы, табы, модалки, drawer, popover и dropdown получают токены kit через `ConfigProvider` + CSS-переменные. Поведение и доступность остаются AntD.

Подробнее — [README пакета](packages/ui-kit/README.md) и [происхождение компонентов](docs/provenance.md).

## Скриншоты

![Обзор витрины](apps/reference/screenshots/overview.png)

![Theme Studio](apps/reference/screenshots/theme.png)

![Тёмная тема с фотографией](apps/reference/screenshots/theme-dark.png)

![Layout Lab](apps/reference/screenshots/layout.png)

![Dataset, Kanban и Gantt](apps/reference/screenshots/data.png)

## Лицензия

MIT.
