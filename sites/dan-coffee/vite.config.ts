import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
// The site is published on GitHub Pages at /V-deo/coffee/: relative paths so it also works from any folder
export default defineConfig({ plugins: [react()], base: './', build: { outDir: '../../docs/coffee', emptyOutDir: true, assetsInlineLimit: 0 } });
