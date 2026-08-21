import { readFileSync, writeFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const blogDataPath = join(__dirname, 'src', 'data', 'blog.ts');
const sitemapPath = join(__dirname, 'public', 'sitemap.xml');

// Read blog.ts and extract slugs and dates
const blogContent = readFileSync(blogDataPath, 'utf-8');
const slugMatches = [...blogContent.matchAll(/slug:\s*'([^']+)'/g)];
const dateMatches = [...blogContent.matchAll(/date:\s*'([^']+)'/g)];

const blogPosts = slugMatches.map((match, i) => ({
  slug: match[1],
  date: dateMatches[i] ? dateMatches[i][1] : '2026-07-03',
}));

// Static pages
const staticPages = [
  { path: '/', priority: '1.0', changefreq: 'weekly' },
  { path: '/types', priority: '0.9', changefreq: 'monthly' },
  { path: '/symptoms', priority: '0.9', changefreq: 'monthly' },
  { path: '/stages', priority: '0.9', changefreq: 'monthly' },
  { path: '/tips/early', priority: '0.8', changefreq: 'monthly' },
  { path: '/tips/middle', priority: '0.8', changefreq: 'monthly' },
  { path: '/tips/advanced', priority: '0.8', changefreq: 'monthly' },
  { path: '/tips/general', priority: '0.8', changefreq: 'monthly' },
  { path: '/advanced', priority: '0.9', changefreq: 'monthly' },
  { path: '/advanced/travel', priority: '0.8', changefreq: 'monthly' },
  { path: '/advanced/equipment', priority: '0.8', changefreq: 'monthly' },
  { path: '/advanced/caregiving', priority: '0.8', changefreq: 'monthly' },
  { path: '/advanced/bathroom', priority: '0.8', changefreq: 'monthly' },
  { path: '/resources', priority: '0.7', changefreq: 'monthly' },
  { path: '/just-diagnosed', priority: '0.9', changefreq: 'monthly' },
  { path: '/blog', priority: '0.8', changefreq: 'weekly' },
  { path: '/adaptive-clothing', priority: '0.7', changefreq: 'monthly' },
  { path: '/home-modifications', priority: '0.7', changefreq: 'monthly' },
  { path: '/treatment', priority: '0.9', changefreq: 'monthly' },
  { path: '/exercises', priority: '0.9', changefreq: 'monthly' },
];

const today = new Date().toISOString().split('T')[0];

const urls = staticPages.map(p => `  <url>
    <loc>https://ibm-awareness.org${p.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${p.changefreq}</changefreq>
    <priority>${p.priority}</priority>
  </url>`);

const blogUrls = blogPosts.map(p => `  <url>
    <loc>https://ibm-awareness.org/blog/${p.slug}</loc>
    <lastmod>${p.date}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>`);

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
${blogUrls.join('\n')}
</urlset>`;

writeFileSync(sitemapPath, sitemap);
console.log(`Sitemap generated with ${staticPages.length} static pages and ${blogPosts.length} blog posts.`);
