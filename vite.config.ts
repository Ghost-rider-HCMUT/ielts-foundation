import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  // Relative base ensures assets load reliably on any GitHub Pages subpath or static host
  base: './',
  plugins: [react(), tailwindcss()],
});
