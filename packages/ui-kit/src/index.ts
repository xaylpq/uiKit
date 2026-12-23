import './styles.css';

/**
 * @xaylpq/ui-kit — the shared liquid-glass layer for devkit projects.
 *
 * Import the style once in the app entry:
 *   import '@xaylpq/ui-kit/styles.css';
 *
 * Layout primitives (Layout, Row, Col, Flex, Space, Splitter, Divider, Affix,
 * Anchor, FloatButton, Breadcrumb, Masonry, Watermark) are re-exported directly
 * from Ant Design so teams can build screens from the same layout vocabulary.
 */

export {
  Anchor,
  Affix,
  Breadcrumb,
  Col,
  Divider,
  Flex,
  FloatButton,
  Layout,
  Masonry,
  Row,
  Space,
  Splitter,
  Watermark,
} from 'antd';
export type {
  ColProps,
  FlexProps,
  LayoutProps,
  RowProps,
  SpaceProps,
  SplitterProps,
} from 'antd';

export {
  ACCENT_PRESETS,
  BACKGROUNDS,
  DEFAULT_THEME,
  FONT_STACK,
  GLASS_PRESETS,
  ThemeModeSwitch,
  ThemeProvider,
  ThemeStudio,
  ThemeStudioDrawer,
  accentContrast,
  applyTheme,
  loadThemePrefs,
  normalizeTheme,
  resolveTheme,
  saveThemePrefs,
  useTheme,
} from './theme';
export type { BackgroundPreset, ThemeMode, ThemePrefs, ThemeStudioDrawerProps } from './theme';
export { ThemeBackdrop } from './backdrop';

export { Drawer } from './overlays';
export type { DrawerProps } from './overlays';

export {
  Alert,
  Avatar,
  Badge,
  Button,
  Card,
  EmptyState,
  GlassPanel,
  IconButton,
  PageHeader,
  Spinner,
  cx,
} from './primitives';
export type { ButtonProps, ButtonSize, ButtonVariant, GlassPanelProps, IconButtonProps, Tone } from './primitives';

export {
  Checklist,
  DecisionRow,
  EvidenceTile,
  GateChecklist,
  HarnessAvatar,
  MetricCard,
  Monogram,
  ProgressRing,
  Sparkline,
  StatusPill,
} from './patterns';
export type {
  ChecklistItem,
  EvidenceKind,
  GateItem,
  GateState,
  HarnessKind,
  MonogramProps,
} from './patterns';

export {
  CheckboxField,
  SearchField,
  SelectField,
  SwitchField,
  TextAreaField,
  TextField,
} from './controls';
export type { SelectOption } from './controls';

export { Dataset, GanttChart, KanbanBoard } from './data';
export type { DatasetColumn, DatasetProps, GanttItem, GanttProps, KanbanBoardProps, KanbanColumn } from './data';

export { getLocale, ru, setLocale, t } from './i18n';
export type { Locale, MessageKey } from './i18n';

export { LiquidTabs } from './navigation';
