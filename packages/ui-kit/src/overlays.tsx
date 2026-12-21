import { Drawer as AntDrawer } from 'antd';
import type { DrawerProps as AntDrawerProps } from 'antd';
import { cx } from './primitives';

/**
 * Props for the kit's Drawer. Everything from Ant Design's Drawer is accepted,
 * plus the pre-v6 `width`/`height` shorthands (mapped to AntD v6's `size`) so
 * existing call sites keep working without deprecation warnings.
 */
export interface DrawerProps extends Omit<AntDrawerProps, 'width' | 'height' | 'size'> {
  /** Width for left/right placement. Shorthand for `size`; defaults to `90%`. */
  width?: AntDrawerProps['size'];
  /** Height for top/bottom placement. Shorthand for `size`; defaults to `90%`. */
  height?: AntDrawerProps['size'];
  /** AntD v6 size. Takes precedence over `width`/`height`; defaults to `90%`. */
  size?: AntDrawerProps['size'];
}

/**
 * Opaque, scrollable Ant Design Drawer wrapper.
 *
 * - Defaults to 90% of the viewport (`size="90%"`); pass `width`/`height`/`size`
 *   to pin a fixed size (for example `width={560}` for a job panel).
 * - The panel uses the solid `--dk-surface` token, so it stays readable over
 *   any glass setting or background image. The body scrolls independently
 *   while the header and optional `footer` stay pinned.
 * - `className` is forwarded to the sliding section (AntD v6 semantics), so
 *   existing `r-drawer` / `app-theme-drawer` selectors continue to match. The
 *   root also receives `dk-drawer`; the section receives `dk-drawer-panel`.
 * - Use `footer` for a pinned action row; it renders in AntD's footer slot.
 *
 *   <Drawer open={open} onClose={close} title="Задание" width={560}>
 *     ...
 *   </Drawer>
 */
export function Drawer({
  width,
  height,
  size,
  className,
  rootClassName,
  placement = 'right',
  ...rest
}: DrawerProps) {
  return (
    <AntDrawer
      {...rest}
      placement={placement}
      size={size ?? width ?? height ?? '90%'}
      rootClassName={cx('dk-drawer', rootClassName)}
      className={cx('dk-drawer-panel', className)}
    />
  );
}
