import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite configuration for the DevOps portfolio
// The `base` option will be overridden in CI for GitHub Pages if necessary.
export default defineConfig({
  plugins: [react()],
  base: '/about/',
  resolve: {
    alias: {
      '@components': new URL('./src/components', import.meta.url).pathname,
      '@data': new URL('./src/data', import.meta.url).pathname,
      '@hooks': new URL('./src/hooks', import.meta.url).pathname,
      '@app-types': new URL('./src/types', import.meta.url).pathname
    }
  },
  server: {
    port: 5173
  },
  build: {
    outDir: 'dist'
  }
});
