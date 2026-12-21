import { useEffect, useState } from 'react';
import {
  AppstoreOutlined,
  ArrowRightOutlined,
  BgColorsOutlined,
  BulbOutlined,
  BuildOutlined,
  CloseOutlined,
  ExperimentOutlined,
  GithubOutlined,
  LayoutOutlined,
  MenuOutlined,
  ProjectOutlined,
} from '@ant-design/icons';
import {
  Badge,
  Button,
  FloatButton,
  GlassPanel,
  IconButton,
  ThemeBackdrop,
  ThemeProvider,
  ThemeStudioDrawer,
  useTheme,
} from '@xaylpq/ui-kit';
import { Overview } from './pages/Overview';
import { Foundations } from './pages/Foundations';
import { ThemeLab } from './pages/ThemeLab';
import { Components } from './pages/Components';
import { Planning } from './pages/Planning';
import { LayoutLab } from './pages/LayoutLab';
import { Patterns } from './pages/Patterns';
import { t } from './l10n';

type Route = '/' | '/foundations' | '/theme' | '/components' | '/data' | '/layout' | '/patterns';

const NAV: { to: Route; label: string; icon: React.ReactNode; group: string; caption: string }[] = [
  { to: '/', label: t('ref.nav.overview.label'), icon: <AppstoreOutlined />, group: t('ref.nav.group.start'), caption: t('ref.nav.overview.caption') },
  { to: '/foundations', label: t('ref.nav.foundations.label'), icon: <ExperimentOutlined />, group: t('ref.nav.group.foundations'), caption: t('ref.nav.foundations.caption') },
  { to: '/theme', label: t('ref.common.themeAndBackground'), icon: <BgColorsOutlined />, group: t('ref.nav.group.foundations'), caption: t('ref.nav.theme.caption') },
  { to: '/components', label: t('ref.nav.components.label'), icon: <BuildOutlined />, group: t('ref.nav.group.library'), caption: t('ref.nav.components.caption') },
  { to: '/data', label: t('ref.nav.data.label'), icon: <ProjectOutlined />, group: t('ref.nav.group.library'), caption: t('ref.nav.data.caption') },
  { to: '/layout', label: t('ref.nav.layout.label'), icon: <LayoutOutlined />, group: t('ref.nav.group.library'), caption: t('ref.nav.layout.caption') },
  { to: '/patterns', label: t('ref.nav.patterns.label'), icon: <AppstoreOutlined />, group: t('ref.nav.group.library'), caption: t('ref.nav.patterns.caption') },
];

function readRoute(): Route {
  const value = window.location.hash.replace(/^#/, '') || '/';
  return NAV.some((item) => item.to === value) ? (value as Route) : '/';
}

function useHashRoute(): [Route, (next: Route) => void] {
  const [route, setRoute] = useState<Route>(readRoute);
  useEffect(() => {
    const onChange = () => {
      setRoute(readRoute());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onChange);
    if (!window.location.hash) window.history.replaceState(null, '', '#/');
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return [route, (next) => { window.location.hash = `#${next}`; }];
}

function ReferenceApp() {
  const { prefs, resolved, setPrefs } = useTheme();
  const [route, navigate] = useHashRoute();
  const [studioOpen, setStudioOpen] = useState(false);
  const [mobileNav, setMobileNav] = useState(false);
  const active = NAV.find((item) => item.to === route) ?? NAV[0];
  useEffect(() => setMobileNav(false), [route]);

  const groups = Array.from(new Set(NAV.map((item) => item.group)));

  return (
    <>
      <ThemeBackdrop />
      <a className="ref-skip-link" href="#ref-content">{t('ref.app.skipToContent')}</a>
      <div className="ref-app">
        <div className={`ref-nav-backdrop ${mobileNav ? 'is-visible' : ''}`} onClick={() => setMobileNav(false)} />
        <GlassPanel tone="strong" padding="none" className={`ref-sidebar ${mobileNav ? 'is-open' : ''}`}>
          <div className="ref-sidebar-brand-row">
            <a className="ref-brand" href="#/" aria-label={t('ref.app.brandHomeAria')}>
              <span className="ref-brand-mark"><i>d</i></span>
              <span className="ref-brand-copy"><strong>devkit UI</strong><small>liquid glass kit</small></span>
            </a>
            <button className="ref-sidebar-close" onClick={() => setMobileNav(false)} aria-label={t('ref.app.closeMenuAria')}><CloseOutlined /></button>
          </div>
          <div className="ref-side-meta"><Badge tone="info" dot>v0.1 · reference kit</Badge><span>Ant Design 6.7</span></div>

          <nav className="ref-nav" aria-label={t('ref.app.navAria')}>
            {groups.map((group) => (
              <div className="ref-nav-group" key={group}>
                <div className="ref-nav-label">{group}</div>
                {NAV.filter((item) => item.group === group).map((item) => (
                  <a
                    key={item.to}
                    href={`#${item.to}`}
                    className={`ref-nav-item ${route === item.to ? 'is-active' : ''}`}
                    aria-current={route === item.to ? 'page' : undefined}
                  >
                    <span className="ref-nav-icon">{item.icon}</span>
                    <span className="ref-nav-text"><strong>{item.label}</strong><small>{item.caption}</small></span>
                    <ArrowRightOutlined className="ref-nav-arrow" />
                  </a>
                ))}
              </div>
            ))}
          </nav>

          <div className="ref-side-note">
            <div className="ref-side-note-icon"><LayoutOutlined /></div>
            <div>
              <strong>{t('ref.app.sideNoteTitle')}</strong>
              <span>Layout · Grid · Flex · Space · Splitter · Affix · Anchor · Masonry · Watermark</span>
            </div>
          </div>

          <div className="ref-side-foot">
            <a href="https://github.com/xaylpq/uiKit" target="_blank" rel="noreferrer"><GithubOutlined /> xaylpq/uiKit <ArrowRightOutlined /></a>
            <small>{t('ref.app.footerNote')}</small>
          </div>
        </GlassPanel>

        <div className="ref-main">
          <GlassPanel tone="default" padding="none" className="ref-topbar">
            <div className="ref-topbar-left">
              <button className="ref-mobile-menu" onClick={() => setMobileNav(true)} aria-label={t('ref.app.openMenuAria')}><MenuOutlined /></button>
              <div className="ref-breadcrumb"><span>devkit UI</span><i>/</i><strong>{active.label}</strong></div>
            </div>
            <div className="ref-topbar-right">
              <span className="ref-status-chip"><i /> React 19 · AntD 6.7</span>
              <IconButton
                label={resolved === 'dark' ? t('ref.app.themeToLight') : t('ref.app.themeToDark')}
                size="sm"
                onClick={() => setPrefs({ ...prefs, mode: resolved === 'dark' ? 'light' : 'dark' })}
              >
                <BulbOutlined />
              </IconButton>
              <Button variant="glass" size="sm" icon={<BgColorsOutlined />} onClick={() => setStudioOpen(true)} className="ref-theme-trigger">{t('ref.common.themeAndBackground')}</Button>
            </div>
          </GlassPanel>

          <main className="ref-content" id="ref-content">
            <div className="ref-page" key={route}>
              {route === '/' && <Overview navigate={(path) => navigate(path as Route)} />}
              {route === '/foundations' && <Foundations />}
              {route === '/theme' && <ThemeLab />}
              {route === '/components' && <Components />}
              {route === '/data' && <Planning />}
              {route === '/layout' && <LayoutLab navigate={(path) => navigate(path as Route)} />}
              {route === '/patterns' && <Patterns />}
            </div>
            <footer className="ref-footer">
              <span>devkit UI · liquid glass reference kit · v0.1</span>
              <span>@xaylpq/ui-kit · <a href="https://github.com/xaylpq/uiKit" target="_blank" rel="noreferrer">GitHub</a></span>
            </footer>
          </main>
        </div>
      </div>

      <ThemeStudioDrawer
        open={studioOpen}
        onClose={() => setStudioOpen(false)}
        className="ref-theme-drawer"
      />
      <FloatButton.BackTop visibilityHeight={340} className="ref-backtop" />
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <ReferenceApp />
    </ThemeProvider>
  );
}
