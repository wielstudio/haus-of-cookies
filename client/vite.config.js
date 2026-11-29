import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const base = process.env.VITE_BASE_PATH || '/';

function ghPagesSpaPlugin(basePath) {
  const normalized = basePath.endsWith('/') ? basePath : `${basePath}/`;
  return {
    name: 'gh-pages-spa-assets',
    generateBundle(_options, bundle) {
      if (normalized === '/') return;
      for (const file of Object.values(bundle)) {
        if (file.type === 'chunk' && typeof file.code === 'string') {
          file.code = file.code.replace(
            /(["'`]|url\()\/(images|icons|menu\/|favicon\.ico)/g,
            `$1${normalized}$2`
          );
        } else if (file.type === 'asset' && typeof file.source === 'string' && file.fileName.endsWith('.css')) {
          file.source = file.source.replace(
            /url\((["']?)\/(images|icons|menu)/g,
            `url($1${normalized}$2`
          );
        }
      }
    },
    closeBundle() {
      if (normalized === '/') return;
      const distDir = path.resolve(process.cwd(), 'dist');
      const indexHtml = path.join(distDir, 'index.html');
      const notFoundHtml = path.join(distDir, '404.html');
      if (fs.existsSync(indexHtml)) {
        fs.copyFileSync(indexHtml, notFoundHtml);
      }
    },
  };
}

export default defineConfig({
  base,
  plugins: [react(), ghPagesSpaPlugin(base)],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
        },
      },
    },
  },
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true,
      },
    },
  },
});
