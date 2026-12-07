import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
// Published on GitHub Pages at /V-deo/shoes/ — relative paths so it works from any folder
export default defineConfig({ plugins: [react()], base: './', build: { outDir: '../../docs/shoes', emptyOutDir: true, assetsInlineLimit: 0 } });
