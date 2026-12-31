import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

const CESIUM_DIRS = ['Assets', 'Workers', 'Widgets', 'ThirdParty'] as const;
const CESIUM_MIME_TYPES: Record<string, string> = {
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.wasm': 'application/wasm',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.xml': 'application/xml',
  '.glb': 'model/gltf-binary',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
};

export default defineConfig(() => {
  const cesiumSource = path.resolve(__dirname, 'node_modules/cesium/Build/Cesium');
  const cesiumPrefix = '/cesiumStatic/';

  return {
    define: {
      CESIUM_BASE_URL: JSON.stringify(cesiumPrefix),
    },
    plugins: [
      react(),
      tailwindcss(),
      // Serves Cesium static workers/assets/widgets in dev and copies them into
      // dist/cesiumStatic on production builds so CesiumJS works offline/keyless.
      {
        name: 'cesium-static-assets',
        configureServer(server) {
          server.middlewares.use((req, res, next) => {
            const rawUrl = req.url?.split('?')[0] ?? '';
            if (!rawUrl.startsWith(cesiumPrefix)) {
              return next();
            }
            const relPath = decodeURIComponent(rawUrl.slice(cesiumPrefix.length));
            const topDir = relPath.split('/')[0];
            if (!(CESIUM_DIRS as readonly string[]).includes(topDir)) {
              res.statusCode = 403;
              res.end('Forbidden');
              return;
            }
            const resolved = path.resolve(cesiumSource, relPath);
            if (!resolved.startsWith(cesiumSource + path.sep)) {
              res.statusCode = 403;
              res.end('Forbidden');
              return;
            }
            if (!fs.existsSync(resolved) || fs.statSync(resolved).isDirectory()) {
              res.statusCode = 404;
              res.end('Not found');
              return;
            }
            const ext = path.extname(resolved).toLowerCase();
            res.setHeader('Content-Type', CESIUM_MIME_TYPES[ext] ?? 'application/octet-stream');
            res.setHeader('Cache-Control', 'public, max-age=3600');
            fs.createReadStream(resolved).pipe(res);
          });
        },
        apply: undefined,
        closeBundle(error?: Error): void {
          if (error) return;
          const distDir = path.resolve(__dirname, 'dist');
          if (!fs.existsSync(distDir) || !fs.existsSync(cesiumSource)) return;
          const targetBase = path.resolve(distDir, 'cesiumStatic');
          for (const dir of CESIUM_DIRS) {
            const src = path.join(cesiumSource, dir);
            const dest = path.join(targetBase, dir);
            if (fs.existsSync(src)) {
              fs.cpSync(src, dest, {recursive: true, force: true});
            }
          }
        },
      },
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    // Pre-bundle pre-installed React hook libraries at boot so lazy discovery
    // with HMR disabled cannot split React across mismatched .vite/deps hashes.
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react'],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
