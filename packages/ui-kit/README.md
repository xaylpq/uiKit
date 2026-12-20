# @xaylpq/ui-kit

Liquid glass слой для React 19 и Ant Design 6. Исходники компонентов и темы выделены из Atlas / Atlas Personal и прототипа Devkit Owner Console.

## Установка в workspace

Пакет собирается в `dist/`:

```bash
npm run build -w @xaylpq/ui-kit
```

Подключение:

```tsx
import '@xaylpq/ui-kit/styles.css';
import { ThemeProvider, ThemeBackdrop, ThemeStudio, useTheme } from '@xaylpq/ui-kit';
```

Peer-зависимости: `react >= 19`, `react-dom >= 19`, `antd >= 6`, `@ant-design/icons >= 6`.

## Точки входа

- `ThemeProvider` — режим, акцент, токены, AntD `ConfigProvider`, `App`.
- `ThemeBackdrop` — фиксированный фон: mesh-пресеты или изображение с затемнением/размытием.
- `ThemeStudio` — готовый редактор темы: режим, палитра акцента + `ColorPicker`, пресеты стекла, ползунки blur/saturation/opacity/radius, пресеты фона, URL/файл изображения, scrim/imageBlur, сброс.
- `useTheme` — `{ prefs, resolved, setPrefs, resetTheme }`.
- `GlassPanel`, `Card` — liquid-glass поверхности с тонами `default | strong | soft | dark`.
- `Button`, `IconButton`, `Badge`, `StatusPill`, `Avatar`, `Alert`, `EmptyState`, `Spinner`, `PageHeader`.
- `TextField`, `TextAreaField`, `SelectField`, `SearchField`, `CheckboxField`, `SwitchField` — AntD controls под токенами kit.
- `Monogram`, `HarnessAvatar`, `ProgressRing`, `Sparkline`, `MetricCard`, `DecisionRow`, `GateChecklist`, `EvidenceTile`, `Checklist` — паттерны owner-console.
- `Dataset<T>`, `KanbanBoard<T>`, `GanttChart<T>` — таблица-датасет с поиском/сортировкой/группами/скрытием колонок/пагинацией, Kanban с drag-and-drop и доступным selector-ом, Gantt-шкала по датам с прогрессом и линией «сегодня».
- `Layout`, `Row`, `Col`, `Flex`, `Space`, `Splitter`, `Divider`, `Affix`, `Anchor`, `Breadcrumb`, `FloatButton`, `Masonry`, `Watermark` — прямые реэкспорты Ant Design 6; стилизуются токенами kit.

## Токены

Все CSS-переменные имеют префикс `--dk-`:

`--dk-accent`, `--dk-accent-contrast`, `--dk-accent-soft`, `--dk-accent-line`, `--dk-radius`, `--dk-blur`, `--dk-saturate`, `--dk-glass-bg`, `--dk-glass-bg-strong`, `--dk-glass-bg-soft`, `--dk-glass-border`, `--dk-glass-shadow`, `--dk-border`, `--dk-text`, `--dk-text-2`, `--dk-text-3`, `--dk-ok/warn/danger/info/violet/teal/amber/pink`, `--dk-track`, `--dk-field-bg`.

Тема применяется на `document.documentElement`: `data-dk-theme="light|dark"`, `data-dk-effects="on|off"`, а поверхность считается из `opacity`. `prefers-reduced-motion` и `effects: false` отключают движение фона и анимации.

## Ограничения

- Это UI-пакет, не backend и не auth-провайдер.
- `ThemeStudio` хранит предпочтения в `localStorage`; для приложения с профилем пользователя можно передать свой `storageKey` в `ThemeProvider` и синхронизировать `prefs`.
- Встроенный `backgroundImage` по умолчанию ссылается на `/backgrounds/dusk-ridge.webp`. Потребитель пакета кладёт свой файл по этому пути либо сразу выбирает собственный URL/файл.
- `Watermark` и `Masonry` — новые API Ant Design 6; при обновлении major-версии AntD проверяйте `npm run typecheck` и витрину `apps/reference`.
