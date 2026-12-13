import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import type { Plugin } from 'vite';

function swBuildVersionPlugin(): Plugin {
  let outDir = 'dist';
  return {
    name: 'hybrid-camp-sw-version',
    apply: 'build',
    configResolved(config) {
      outDir = config.build.outDir;
    },
    closeBundle() {
      const swPath = resolve(outDir, 'sw.js');
      const version = `v-${Date.now().toString(36)}`;
      if (existsSync(swPath)) {
        const content = readFileSync(swPath, 'utf-8');
        if (content.includes('__BUILD_VERSION__')) {
          writeFileSync(swPath, content.replaceAll('__BUILD_VERSION__', version), 'utf-8');
        }
      }

      // Lazy JS/CSS chunk'larını tek tıkla "Salonda Çevrimdışı Hazırla" için listele (MP4 videolar hariç)
      const assetsDir = resolve(outDir, 'assets');
      const assetFiles = existsSync(assetsDir)
        ? readdirSync(assetsDir)
            .filter((name) => name.endsWith('.js') || name.endsWith('.css'))
            .map((name) => `./assets/${name}`)
        : [];

      const precacheManifest = {
        version,
        files: [
          './',
          './index.html',
          './manifest.webmanifest',
          './icon-192.png',
          './icon-512.png',
          './apple-touch-icon.png',
          ...assetFiles,
        ],
      };

      writeFileSync(
        resolve(outDir, 'precache-manifest.json'),
        JSON.stringify(precacheManifest, null, 2),
        'utf-8'
      );
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  base: './',
  plugins: [react(), swBuildVersionPlugin()],
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: 'vendor-react',
              test: /[\\/]node_modules[\\/](react|react-dom|scheduler)[\\/]/,
              priority: 20,
            },
            {
              name: 'vendor-icons',
              test: /[\\/]node_modules[\\/]lucide-react[\\/]/,
              priority: 15,
            },
          ],
        },
      },
    },
  },
});
