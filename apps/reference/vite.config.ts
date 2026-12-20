import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const here = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@xaylpq/ui-kit/styles.css': path.resolve(here, '../../packages/ui-kit/src/styles.css'),
      '@xaylpq/ui-kit': path.resolve(here, '../../packages/ui-kit/src/index.ts'),
    },
  },
  server: {
    host: '127.0.0.1',
    port: 5181,
    strictPort: true,
  },
  preview: {
    host: '127.0.0.1',
    port: 5181,
    strictPort: true,
  },
});
