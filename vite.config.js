import { defineConfig } from 'vite';
import { resolve } from 'path';

// Multi-page build: every HTML entry is listed so `vite build` emits them all.
export default defineConfig({
  root: '.',
  publicDir: 'public',
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        readvisor: resolve(__dirname, 'pages/readvisor.html'),
        hotels: resolve(__dirname, 'pages/hotels.html'),
        pricing: resolve(__dirname, 'pages/pricing.html'),
        guide: resolve(__dirname, 'pages/guide-delete-google-review.html'),
        comparison: resolve(__dirname, 'pages/compare-trustyou.html'),
      },
    },
  },
});
