import fs from 'fs';
import path from 'path';
import { build } from 'vite';

const rootDir = process.cwd();
const publicDir = path.join(rootDir, 'public');
const packDir = path.join(publicDir, 'offline-pack');
const siteDir = path.join(packDir, 'site');
const standaloneDistDir = path.join(packDir, 'standalone-dist');

function walkFiles(dir, baseDir = dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const results = [];
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(fullPath, baseDir));
    } else {
      results.push(path.relative(baseDir, fullPath).replace(/\\/g, '/'));
    }
  }
  return results;
}

async function run() {
  fs.mkdirSync(packDir, { recursive: true });

  // 1. Build standalone single-file HTML (works directly on file:// with zero server)
  console.log('[offline-pack] Building standalone single-file HTML...');
  await build({
    configFile: path.join(rootDir, 'vite.offline.config.ts'),
    mode: 'standalone',
  });

  const builtStandaloneHtml = path.join(standaloneDistDir, 'index.html');
  const targetStandaloneHtml = path.join(packDir, 'standalone.html');
  if (!fs.existsSync(builtStandaloneHtml)) {
    throw new Error('Standalone HTML build failed: index.html not found');
  }
  // Remove external icon links that might fail on file:// or keep inline svg favicon
  let htmlContent = fs.readFileSync(builtStandaloneHtml, 'utf8');
  const iconSvgPath = path.join(publicDir, 'icon.svg');
  if (fs.existsSync(iconSvgPath)) {
    const svgBase64 = fs.readFileSync(iconSvgPath).toString('base64');
    const dataUri = `data:image/svg+xml;base64,${svgBase64}`;
    htmlContent = htmlContent
      .replace('href="./icon.svg"', `href="${dataUri}"`)
      .replace('href="./apple-touch-icon.png"', `href="${dataUri}"`);
  }
  fs.writeFileSync(targetStandaloneHtml, htmlContent, 'utf8');
  fs.rmSync(standaloneDistDir, { recursive: true, force: true });

  // 2. Build multi-file relative PWA site (for localhost/USB server mode with full SW caching)
  console.log('[offline-pack] Building relative PWA site...');
  await build({
    configFile: path.join(rootDir, 'vite.offline.config.ts'),
    mode: 'pwa-site',
  });

  // Copy local icons into siteDir so Workbox precaches them too
  const iconFiles = [
    'icon.svg',
    'apple-touch-icon.png',
    'pwa-192x192.png',
    'pwa-512x512.png',
    'pwa-maskable-512x512.png',
  ];
  for (const icon of iconFiles) {
    const src = path.join(publicDir, icon);
    if (fs.existsSync(src)) {
      fs.copyFileSync(src, path.join(siteDir, icon));
    }
  }

  // Write manifest of all files in site/ for the browser ZIP packager
  const siteFiles = walkFiles(siteDir).sort();
  fs.writeFileSync(
    path.join(packDir, 'site-manifest.json'),
    JSON.stringify({ generatedAt: new Date().toISOString(), files: siteFiles }, null, 2),
    'utf8'
  );

  console.log(
    `[offline-pack] Ready: standalone.html (${Math.round(fs.statSync(targetStandaloneHtml).size / 1024)} KB), site files: ${siteFiles.length}`
  );
}

run().catch((err) => {
  console.error('[offline-pack] Error:', err);
  process.exit(1);
});
