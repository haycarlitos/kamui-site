import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// The site is served at the root of kamui.page, so no base path.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: { target: 'es2022' },
});
