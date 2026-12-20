import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const external = (id: string) =>
  ['react', 'react-dom', 'react/jsx-runtime', 'antd', '@ant-design/icons'].some(
    (name) => id === name || id.startsWith(`${name}/`),
  );

export default defineConfig({
  plugins: [react()],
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
