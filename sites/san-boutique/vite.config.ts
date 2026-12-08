import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
// Published on GitHub Pages at /V-deo/boutique/ — relative paths so it works from any folder
export default defineConfig({ plugins: [react()], base: './', build: { outDir: '../../docs/boutique', emptyOutDir: true } });
