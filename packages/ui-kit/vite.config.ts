import path from 'node:path';
import { defineConfig } from 'vite';
import type { Plugin } from 'vite';
import react from '@vitejs/plugin-react';

const external = (id: string) =>
  ['react', 'react-dom', 'react/jsx-runtime', 'antd', '@ant-design/icons'].some(
    (name) => id === name || id.startsWith(`${name}/`),
  );

/**
 * Vite's library mode emits the bundled CSS next to the font files but, with
 * `base: './'`, still prefixes font URLs with `../` (it assumes the CSS lives
 * in an assets/ subfolder). Rewrite those URLs so dist/ui-kit.css points at
 * the woff2 files that sit beside it. Source-based consumers (the reference
 * app, devkit) never see this: their bundlers process src/styles.css directly.
 */
function relativeFontUrls(): Plugin {
  return {
    name: 'ui-kit-relative-font-urls',
    enforce: 'post',
    generateBundle(_options, bundle) {
      for (const [fileName, output] of Object.entries(bundle)) {
        if (output.type !== 'asset' || !fileName.endsWith('.css')) continue;
        if (typeof output.source !== 'string') continue;
        output.source = output.source.replace(/url\((["']?)\.\.\/([^)"']+\.woff2)\1\)/g, 'url($1./$2$1)');
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), relativeFontUrls()],
  // Relative asset URLs keep the emitted woff2 files resolvable from the
  // published dist/ui-kit.css regardless of where a consumer mounts the CSS.
  base: './',
  build: {
    lib: {
      entry: path.resolve(import.meta.dirname, 'src/index.ts'),
      name: 'DevkitUIKit',
      formats: ['es'],
      fileName: 'ui-kit',
      cssFileName: 'ui-kit',
    },
    rollupOptions: {
      external,
    },
  },
});
