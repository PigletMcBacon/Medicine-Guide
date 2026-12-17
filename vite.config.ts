import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';
import { parseGuidelineMarkdown } from './src/lib/markdownParser';
import type { ParsedGuideline } from './src/types/guideline';

const VIRTUAL_GUIDELINES_ID = 'virtual:guidelines';
const RESOLVED_VIRTUAL_ID = '\0' + VIRTUAL_GUIDELINES_ID;

function collectMarkdownFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  const results: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectMarkdownFiles(fullPath));
    } else if (entry.isFile() && entry.name.endsWith('.md') && !entry.name.startsWith('_')) {
      results.push(fullPath);
    }
  }
  return results;
}

function guidelinesPlugin(): Plugin {
  const contentDir = path.resolve(__dirname, 'content/guidelines');

  return {
    name: 'medguide-markdown-loader',
    resolveId(id) {
      if (id === VIRTUAL_GUIDELINES_ID) {
        return RESOLVED_VIRTUAL_ID;
      }
      return undefined;
    },
    load(id) {
      if (id !== RESOLVED_VIRTUAL_ID) return undefined;

      const files = collectMarkdownFiles(contentDir);
      const guidelines: ParsedGuideline[] = files.map((file) => {
        const raw = fs.readFileSync(file, 'utf-8');
        const rel = path.relative(__dirname, file).replace(/\\/g, '/');
        return parseGuidelineMarkdown(raw, rel);
      });

      guidelines.sort((a, b) => a.meta.title.localeCompare(b.meta.title));

      return `export const guidelines = ${JSON.stringify(guidelines)};\nexport default guidelines;`;
    },
    configureServer(server) {
      server.watcher.add(contentDir);
      server.watcher.on('change', (changedPath) => {
        if (changedPath.startsWith(contentDir) && changedPath.endsWith('.md')) {
          const mod = server.moduleGraph.getModuleById(RESOLVED_VIRTUAL_ID);
          if (mod) {
            server.moduleGraph.invalidateModule(mod);
          }
          server.ws.send({ type: 'full-reload' });
        }
      });
    },
  };
}

export default defineConfig({
  base: './',
  resolve: {
    preserveSymlinks: true,
  },
  plugins: [
    react(),
    tailwindcss(),
    guidelinesPlugin(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'pwa-192.svg'],
      manifest: {
        name: 'MedGuide TH — Internal Medicine Guidelines',
        short_name: 'MedGuide TH',
        description:
          'สรุป Clinical Practice Guidelines อายุรศาสตร์ปีล่าสุด พร้อมใช้บนหอผู้ป่วยสำหรับ Extern & Intern',
        theme_color: '#0f766e',
        background_color: '#0f172a',
        display: 'standalone',
        start_url: './',
        icons: [
          {
            src: 'pwa-192.svg',
            sizes: '192x192',
            type: 'image/svg+xml',
            purpose: 'any maskable',
          },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,ico,woff2}'],
        maximumFileSizeToCacheInBytes: 12 * 1024 * 1024,
        cleanupOutdatedCaches: true,
        skipWaiting: true,
        clientsClaim: true,
      },
    }),
  ],
});
