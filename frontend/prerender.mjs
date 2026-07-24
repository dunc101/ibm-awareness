import render from 'prerender';
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const distDir = join(__dirname, 'dist');

// Routes to prerender
const routes = [
  '/',
  '/types',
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

// Blog post slugs - AUTO-GENERATED from blog.ts
// Run: node -e "import('./src/data/blog.ts').then(m => console.log(JSON.stringify(m.blogPosts.map(p => p.slug))))"
// Or just update this list when adding new posts
const blogSlugs = [
  'ibm-incidence-demographics-english-study',
  'gene-therapy-hereditary-ibm-mouse-model',
  'muscle-ultrasound-ibm-diagnosis',
  'at-home-hand-exercise-pilot-study-ibm',
  'ibm-falls-fractures-risk-and-new-clinical-trial-tool',
  'new-model-understanding-ibm-research',
  'ibm-not-just-aging',
  'exercise-with-ibm',
  'travelling-with-ibm-equipment',
  'bidets-for-ibm-patients',
  'disability-benefits-ibm',
];

async function prerenderRoutes() {
  console.log('Starting prerender...');
  
  for (const route of routes) {
    try {
      const result = await render({
        url: `https://ibm-awareness.org${route}`,
        // Use the built index.html as template
        html: readFileSync(join(distDir, 'index.html'), 'utf-8'),
      });
      
      const outputPath = join(distDir, route === '/' ? 'index.html' : `${route}/index.html`);
      const outputDir = dirname(outputPath);
      
      if (!existsSync(outputDir)) {
        mkdirSync(outputDir, { recursive: true });
      }
      
      writeFileSync(outputPath, result.html);
      console.log(`Prerendered: ${route}`);
    } catch (error) {
      console.error(`Failed to prerender ${route}:`, error.message);
    }
  }
  
  // Prerender blog posts
  for (const slug of blogSlugs) {
    try {
      const result = await render({
        url: `https://ibm-awareness.org/blog/${slug}`,
        html: readFileSync(join(distDir, 'index.html'), 'utf-8'),
      });
      
      const outputPath = join(distDir, 'blog', slug, 'index.html');
      const outputDir = dirname(outputPath);
      
      if (!existsSync(outputDir)) {
        mkdirSync(outputDir, { recursive: true });
      }
      
      writeFileSync(outputPath, result.html);
      console.log(`Prerendered: /blog/${slug}`);
    } catch (error) {
      console.error(`Failed to prerender /blog/${slug}:`, error.message);
    }
  }
  
  console.log('Prerender complete!');
}

prerenderRoutes();
