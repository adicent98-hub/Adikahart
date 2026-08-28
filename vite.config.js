import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { copyFileSync } from 'node:fs';

const githubPagesFallback = {
  name: 'github-pages-fallback',
  closeBundle() {
    copyFileSync('dist/index.html', 'dist/404.html');
  },
};

export default defineConfig({
  base: '/Adikahart/',
  plugins: [react(), githubPagesFallback],
});
