import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { defineConfig, Plugin, UserConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';
import { viteSingleFile } from 'vite-plugin-singlefile';

const rootDir = import.meta.dirname;

function emitPublicIconsPlugin(): Plugin {
  const iconFiles = [
    'icon.svg',
    'apple-touch-icon.png',
    'pwa-192x192.png',
    'pwa-512x512.png',
    'pwa-maskable-512x512.png',
  ];
  return {
    name: 'emit-public-icons',
    enforce: 'pre',
    generateBundle() {
      for (const fileName of iconFiles) {
        const fullPath = path.join(rootDir, 'public', fileName);
        if (fs.existsSync(fullPath)) {
          this.emitFile({
            type: 'asset',
            fileName,
            source: fs.readFileSync(fullPath),
          });
        }
      }
    },
  };
}

export default defineConfig(({ mode }): UserConfig => {
  const isStandalone = mode === 'standalone';

  if (isStandalone) {
    const standaloneConfig: UserConfig = {
      base: './',
      publicDir: false,
      define: {
        __IS_STANDALONE_HTML__: true,
      },
      plugins: [
        react(),
        tailwindcss(),
        viteSingleFile({
          removeViteModuleLoader: true,
        }),
      ],
      resolve: {
        alias: {
          '@': rootDir,
          'virtual:pwa-register': path.resolve(rootDir, 'src/services/pwaStub.ts'),
        },
      },
      build: {
        outDir: path.resolve(rootDir, 'public/offline-pack/standalone-dist'),
        emptyOutDir: true,
        assetsInlineLimit: 100_000_000,
        cssCodeSplit: false,
        rollupOptions: {
          output: {
            inlineDynamicImports: true,
          },
        },
      },
    };
    return standaloneConfig;
  }

  const pwaConfig: UserConfig = {
    base: './',
    publicDir: false,
    define: {
      __IS_STANDALONE_HTML__: false,
    },
    plugins: [
      react(),
      tailwindcss(),
      emitPublicIconsPlugin(),
      VitePWA({
        registerType: 'autoUpdate',
        manifest: {
          id: './',
          name: 'المنصة الرقمية لإدارة وحصر الممتلكات الوقفية – نموذج إب',
          short_name: 'أوقاف إب',
          description:
            'منصة عرض تفاعلية لمناقشة مشروع التخرج الأولية: المنصة الرقمية لإدارة وحصر الممتلكات الوقفية (نموذج إب).',
          theme_color: '#0E4D36',
          background_color: '#FAF7F0',
          display: 'standalone',
          dir: 'rtl',
          lang: 'ar',
          start_url: './',
          scope: './',
          icons: [
            {
              src: './pwa-192x192.png',
              sizes: '192x192',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: './pwa-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: './pwa-maskable-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'maskable',
            },
          ],
        },
        workbox: {
          globPatterns: ['**/*.{js,css,html,ico,png,svg,woff,woff2,json}'],
          maximumFileSizeToCacheInBytes: 20 * 1024 * 1024,
          cleanupOutdatedCaches: true,
          clientsClaim: true,
          skipWaiting: true,
          navigateFallback: 'index.html',
        },
      }),
    ],
    resolve: {
      alias: {
        '@': rootDir,
      },
    },
    build: {
      outDir: path.resolve(rootDir, 'public/offline-pack/site'),
      emptyOutDir: true,
    },
  };
  return pwaConfig;
});
