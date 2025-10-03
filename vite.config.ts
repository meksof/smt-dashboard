import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    target: 'esnext',
  },
  server: {
    port: 3131,
  },
  resolve: {
    extensions: ['.ts', '.js']
  },
  css: {
    modules: false,
    devSourcemap: true
  }
});