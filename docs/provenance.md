# Происхождение UI kit

Kit собран не с нуля: в него перенесены и обобщены проверенные решения из двух рабочих продуктов и утверждённого интерфейсного прототипа. Доменный код, API-клиенты и конкретные страницы не копировались.

| Источник | Что взято | Куда в kit |
| --- | --- | --- |
| `projects/atlas/repo/atlas/web/src/app/styles/tokens.css` | Слои поверхностей, blur/saturate, радиусы, типографическая шкала, состояния dark/light и отключение эффектов | `packages/ui-kit/src/styles.css`, `theme.tsx` |
| `projects/atlas/repo/atlas/web/src/shared/lib/theme.ts` | `ThemeMode`, `ThemePrefs`, `accentContrast`, загрузка/сохранение/применение темы | `theme.tsx` — расширено image-фоном, скруглением, плотностью и пресетами |
| `projects/atlas/repo/atlas/web/src/shared/ui/theme.tsx` | `ThemeProvider`, `ThemePanel`, `ThemeModeSwitch`, выбор акцента, стеклянные переключатели | `ThemeProvider`, `ThemeStudio`, `ThemeModeSwitch` |
| `projects/atlas/repo/atlas/web/src/shared/ui/controls.tsx`, `surface.tsx`, `Badge.tsx`, `PageHeader.tsx` | Варианты кнопок, поля, поверхности, бейджи и заголовки страниц | `primitives.tsx`, `controls.tsx`, дизайн-токены kit |
| `projects/atlas/repo/atlas/web/src/shared/ui/Dataset.tsx` | Идея универсального датасета: поиск, сортируемые колонки, выбор видимых колонок, группировка, плотные строки | `Dataset<T>` в `data.tsx` — упрощено до типизированного API без Emotion и доменных зависимостей |
| `projects/atlas/repo/atlas/web/src/shared/ui/board.tsx` | Drag-and-drop Kanban, счётчики колонок, сортировка/фильтры | `KanbanBoard<T>` в `data.tsx` — обобщённые колонки/карточки, поиск и selector перемещения для клавиатуры |
| `projects/atlas/repo/atlas/web/src/shared/ui/gantt.tsx` | Gantt-представление задач с датами, прогрессом и настройкой вида | `GanttChart<T>` в `data.tsx` — самостоятельный date-range без SVAR/router/API зависимостей |
| `projects/atlas-personal/repo/atlas-personal/libs/design-system/src/tokens.css`, `theme.ts` | Публичный API токенов и чистой логики темы; разделение design-system и UI-компонентов | `packages/ui-kit/src/index.ts`, `theme.tsx` |
| `projects/atlas-personal/repo/atlas-personal/libs/ui/src/theme.tsx`, `controls.tsx`, `surface.tsx` | Обёртки полей и поверхностей, фокус-кольца, семантика состояний | `controls.tsx`, `primitives.tsx`, CSS bridge AntD |
| `prototypes/devkit-web-console/src/ui.tsx`, `pages/Dashboard.tsx`, `pages/Ticket.tsx`, `pages/Notes.tsx` | `Monogram` (ProjectMark), `HarnessAvatar`, `ProgressRing`, `MetricCard`, `DecisionRow`, `GateChecklist`, `EvidenceTile`, `Checklist` | `patterns.tsx`, `styles.css` |
| `prototypes/devkit-web-console/src/styles.css`, `src/pages/Architecture.tsx` | Приёмы Owner Console: мягкие карточки, строки решений, контекст доказательств, спокойная типографика | `apps/reference` паттерны и `docs`-витрина |

## Что изменено намеренно

- **Новое имя токенов.** Переменные получили префикс `--dk-*`, чтобы kit можно было подключать рядом с существующими темами без конфликтов.
- **Liquid glass вместо «графита».** Поверхности стали прозрачными и многослойными; добавлены `ThemeBackdrop`, шесть сценариев фона, картинка, scrim и imageBlur.
- **Тема как первоклассный API.** `ThemeStudio` управляет blur, saturation, opacity и radius напрямую. AntD получает значения через `ConfigProvider`, а порталы (Modal/Drawer) — через CSS-bridge.
- **Паттерны вместо страниц.** Из прототипа взяты композиционные единицы (решение, гейт, доказательство, чек-лист), а не бизнес-логика демо-данных.
- **Данные и планирование — самостоятельные компоненты.** Dataset/Kanban/Gantt из Atlas переписаны как generic-компоненты с колбэками и без доменных типов; их можно подключить к любому API.
- **Ant Design layout — без обёрток.** `Layout`, сетка, Flex, Space, Splitter и остальные реэкспортируются напрямую; витрина показывает каждый инструмент в действии.

## Что не переносилось

- API-клиенты, авторизация, роутинг и доменные модели Atlas / Atlas Personal.
- Страницы, графики, календарь, Канбан/Гант из старых приложений (они остаются в своих продуктах и могут быть переиспользованы позже как отдельные паттерны).
- Серверные или инфраструктурные решения.

## Проверка происхождения

Витрина в разделе **Обзор → Выделено из реальных продуктов** показывает источники визуально. Этот документ — письменная трассировка для ревью и дальнейшего пополнения kit.
