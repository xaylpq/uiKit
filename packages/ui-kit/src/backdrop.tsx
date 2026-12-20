import { useTheme } from './theme';

/** Fixed decorative background: preset mesh gradients or a custom image with scrim. */
export function ThemeBackdrop() {
  const { prefs } = useTheme();

  return (
    <div className="dk-backdrop" data-kind={prefs.background} aria-hidden="true">
      <div className="dk-backdrop-mesh" />
      <div className="dk-backdrop-grid" />
      {prefs.background === 'image' && prefs.backgroundImage && (
        <div
          className="dk-backdrop-image"
          style={{ backgroundImage: `url("${prefs.backgroundImage}")` }}
        />
      )}
      <div className="dk-backdrop-scrim" />
    </div>
  );
}
