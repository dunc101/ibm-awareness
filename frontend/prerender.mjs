import { chromium } from 'playwright';
import { readFileSync, writeFileSync, mkdirSync, statSync } from 'fs';
import { createServer } from 'http';
import { join, dirname, extname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const distDir = join(__dirname, 'dist');
const PORT = 4174;

// Static routes to prerender
const routes = [
  '/',
  '/types',
  '/symptoms',
  '/stages',
  '/tips/early',
  '/tips/middle',
  '/tips/advanced',
  '/tips/general',
  '/advanced',
  '/advanced/travel',
  '/advanced/equipment',
  '/advanced/caregiving',
  '/advanced/bathroom',
  '/resources',
  '/just-diagnosed',
  '/blog',
  '/adaptive-clothing',
  '/home-modifications',
  '/treatment',
  '/exercises',
];

// Blog post slugs - AUTO-GENERATED from blog.ts (same extraction as generate-sitemap.mjs)
const blogContent = readFileSync(join(__dirname, 'src', 'data', 'blog.ts'), 'utf-8');
const blogSlugs = [...blogContent.matchAll(/slug:\s*'([^']+)'/g)].map((m) => m[1]);

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.json': 'application/json',
  '.webmanifest': 'application/manifest+json',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf',
  '.txt': 'text/plain',
  '.xml': 'application/xml',
};

async function prerenderRoutes() {
  console.log('Starting prerender...');

  // Serve the built dist with an SPA fallback to index.html
  const server = createServer((req, res) => {
    let pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    if (pathname === '/') pathname = '/index.html';
    let filePath = join(distDir, pathname);
    let isFile = false;
    try {
      isFile = statSync(filePath).isFile();
    } catch {
      isFile = false;
    }
    if (!filePath.startsWith(distDir) || !isFile) {
      filePath = join(distDir, 'index.html');
    }
    const content = readFileSync(filePath);
    const ext = extname(filePath);
    res.setHeader('Content-Type', MIME[ext] || 'application/octet-stream');
    res.end(content);
  });
  await new Promise((resolve) => server.listen(PORT, resolve));

  const browser = await chromium.launch();
  const page = await browser.newPage();

  // Don't let third-party scripts (analytics, etc.) slow down or fail rendering
  await page.route('**/*', (route) => {
    const url = route.request().url();
    if (/googletagmanager\.com|google-analytics\.com|gtag\.js|fontawesome|googleapis\.com\/css/.test(url)) {
      return route.abort();
    }
    return route.continue();
  });

  const allRoutes = [...routes, ...blogSlugs.map((slug) => `/blog/${slug}`)];
  let failed = 0;

  for (const route of allRoutes) {
    try {
      await page.goto(`http://localhost:${PORT}${route}`, {
        waitUntil: 'domcontentloaded',
        timeout: 30000,
      });
      await page.waitForSelector('#root:not(:empty)', { timeout: 15000 });
      await page.waitForTimeout(150);

      // Canonical/og:url get set to window.location.href at runtime, which is
      // localhost during prerendering — rewrite to the production origin.
      const html = (await page.content()).replaceAll(`http://localhost:${PORT}`, 'https://ibm-awareness.org');
      const outputPath = route === '/' ? join(distDir, 'index.html') : join(distDir, route, 'index.html');
      mkdirSync(dirname(outputPath), { recursive: true });
      writeFileSync(outputPath, html);
      console.log(`Prerendered: ${route}`);
    } catch (error) {
      failed += 1;
      console.error(`Failed to prerender ${route}:`, error.message);
    }
  }

  // True 404 page: Netlify serves /404.html with status 404 for unknown URLs.
  try {
    await page.goto(`http://localhost:${PORT}/page-not-found-404`, { waitUntil: 'domcontentloaded', timeout: 30000 });
    await page.waitForSelector('#root:not(:empty)', { timeout: 15000 });
    await page.waitForTimeout(150);
    writeFileSync(join(distDir, '404.html'), (await page.content()).replaceAll(`http://localhost:${PORT}`, 'https://ibm-awareness.org'));
    console.log('Prerendered: 404.html');
  } catch (error) {
    failed += 1;
    console.error('Failed to prerender 404.html:', error.message);
  }

  await browser.close();
  await new Promise((resolve) => server.close(resolve));

  if (failed > 0) {
    console.error(`Prerender FAILED: ${failed} route(s) did not render.`);
    process.exit(1);
  }
  console.log('Prerender complete!');
}

prerenderRoutes();
