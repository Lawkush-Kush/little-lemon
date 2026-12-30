import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Settings for the unit tests (Vitest)
  test: {
    environment: 'jsdom', // gives tests a browser-like DOM
    globals: true,
    setupFiles: './src/setupTests.js',
  },
});
