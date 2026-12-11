import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The site is served from a GitHub Pages project URL,
// https://<username>.github.io/step-by-step-academy/, so assets need that base.
export default defineConfig({
  base: '/step-by-step-academy/',
  plugins: [react()],
});
