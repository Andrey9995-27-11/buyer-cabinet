import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Относительный base позволяет публиковать собранный сайт в любой подкаталог
// (GitHub Pages, корпоративный статический хостинг и т. п.).
export default defineConfig({
  plugins: [react()],
  base: './',
});
