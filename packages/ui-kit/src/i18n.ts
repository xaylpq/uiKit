/**
 * Lightweight l10n layer for @xaylpq/ui-kit.
 *
 * All user-facing Russian copy lives in the flat `ru` dictionary below and is
 * addressed with `t('ui.<area>.<key>', vars)`. `{name}` placeholders are
 * replaced from `vars`; unknown names stay visible as `{name}`. Keys are
 * prefixed with `ui.` so consumers can tell kit copy from their own strings.
 *
 * Components resolve copy while rendering, so switching the active locale is a
 * single `setLocale()` call. Exported preset constants (`GLASS_PRESETS`,
 * `BACKGROUNDS`) resolve their labels once when the module is imported.
 */
export const ru = {
  // Theme studio
  'ui.theme.glass.clear': 'Прозрачное',
  'ui.theme.glass.frosted': 'Матовое',
  'ui.theme.glass.dense': 'Плотное',
  'ui.theme.background.aurora.label': 'Аврора',
  'ui.theme.background.aurora.hint': 'сирень · небо · персик',
  'ui.theme.background.lagoon.label': 'Лагуна',
  'ui.theme.background.lagoon.hint': 'бирюза · мята · песок',
  'ui.theme.background.dusk.label': 'Сумерки',
  'ui.theme.background.dusk.hint': 'индиго · закат',
  'ui.theme.background.paper.label': 'Бумага',
  'ui.theme.background.paper.hint': 'тёплый свет · сетка',
  'ui.theme.background.image.label': 'Фотография',
  'ui.theme.background.image.hint': 'своя картинка',
  'ui.theme.background.none.label': 'Без фона',
  'ui.theme.background.none.hint': 'чистая тема',
  'ui.theme.mode.light': 'Светлая',
  'ui.theme.mode.dark': 'Тёмная',
  'ui.theme.mode.system': 'Системная',
  'ui.theme.modeSection': 'Режим темы',
  'ui.theme.accentSection': 'Акцент',
  'ui.theme.accentSwatchAria': 'Акцент {color}',
  'ui.theme.glassSection': 'Стекло',
  'ui.theme.blur': 'Размытие',
  'ui.theme.saturation': 'Насыщенность',
  'ui.theme.opacity': 'Плотность',
  'ui.theme.radius': 'Скругление',
  'ui.theme.effects': 'Живые эффекты',
  'ui.theme.effectsHint': 'плавные переходы и движение фона',
  'ui.theme.backgroundSection': 'Фон приложения',
  'ui.theme.customImage': 'Своя картинка',
  'ui.theme.imagePlaceholder': 'https://… или /backgrounds/photo.webp',
  'ui.theme.imageUrlAria': 'Адрес фонового изображения',
  'ui.theme.imageApply': 'Применить',
  'ui.theme.imageUpload': 'Загрузить файл',
  'ui.theme.imageLocal': 'своя картинка · локально',
  'ui.theme.imageNotLoaded': 'картинка ещё не загружена',
  'ui.theme.imageInvalidUrl': 'Нужен http(s)-адрес, путь от корня или data:image.',
  'ui.theme.imageInvalidFile': 'Выберите файл изображения.',
  'ui.theme.imageTooLarge': 'До 6 МБ — иначе браузер не сохранит картинку локально.',
  'ui.theme.scrim': 'Затемнение',
  'ui.theme.imageBlur': 'Размытие фото',
  'ui.theme.footerNote': 'Настройки живут в localStorage',
  'ui.theme.reset': 'Сбросить',
  'ui.theme.drawerTitle': 'Тема и фон',

  // Dataset
  'ui.dataset.searchPlaceholder': 'Поиск по строкам…',
  'ui.dataset.empty': 'Ничего не найдено',
  'ui.dataset.searchAria': 'Поиск по датасету',
  'ui.dataset.columns': 'Колонки',
  'ui.dataset.range': 'Строки {from}–{to} из {total}',
  'ui.dataset.total': 'Всего строк: {count}',
  'ui.dataset.found': 'Найдено: {found} из {total}',
  'ui.dataset.perPage': 'по {count} на странице',

  // Kanban
  'ui.kanban.searchPlaceholder': 'Поиск по карточкам…',
  'ui.kanban.emptyColumn': 'Перетащите карточку сюда',
  'ui.kanban.searchAria': 'Поиск по канбану',
  'ui.kanban.count.one': '{count} карточка',
  'ui.kanban.count.few': '{count} карточки',
  'ui.kanban.count.many': '{count} карточек',
  'ui.kanban.moveCard': 'Переместить карточку',
  'ui.kanban.moveCardAria': 'Переместить карточку {key}',

  // Gantt
  'ui.gantt.empty': 'Нет задач для отображения',
  'ui.gantt.task': 'Задача',
  'ui.gantt.today': 'сегодня',

  // Controls
  'ui.controls.selectPlaceholder': 'Выберите значение',
  'ui.controls.searchPlaceholder': 'Поиск…',
  'ui.controls.searchAria': 'Поиск',

  // Patterns
  'ui.patterns.harness.human': 'В',
  'ui.patterns.decision.release': 'Выпуск',
  'ui.patterns.decision.ticket': 'Тикет',
  'ui.patterns.gate.eyebrow': 'Ваше решение',
  'ui.patterns.evidence.tests': 'Тесты',
  'ui.patterns.evidence.security': 'Безопасность',
  'ui.patterns.checklist.progress': '{done} из {total}',

  // Primitives
  'ui.spinner.loading': 'Загрузка…',
} as const;

export type Locale = 'ru';
export type MessageKey = keyof typeof ru;
// Keys without placeholders keep their literal type, so `as const` presets
// such as GLASS_PRESETS retain their exact label types.
type Interpolated = `${string}{${string}}${string}`;
type Translation<K extends MessageKey> = (typeof ru)[K] extends Interpolated ? string : (typeof ru)[K];

const dictionaries: Record<Locale, Record<string, string>> = { ru };
let currentLocale: Locale = 'ru';

/** Translate a key; `{name}` placeholders are replaced from `vars`. */
export function t<K extends MessageKey>(key: K): Translation<K>;
export function t<K extends MessageKey>(key: K, vars: Record<string, string | number>): string;
export function t(key: MessageKey, vars?: Record<string, string | number>): string {
  const dictionary = dictionaries[currentLocale] ?? ru;
  const value = dictionary[key as string] ?? (key as string);
  if (!vars) return value;
  return value.replace(/\{(\w+)\}/g, (_, name: string) =>
    vars[name] === undefined ? `{${name}}` : String(vars[name]),
  );
}

export function getLocale(): Locale {
  return currentLocale;
}

export function setLocale(locale: Locale): void {
  if (locale in dictionaries) currentLocale = locale;
}
