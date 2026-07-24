import { chromium } from 'playwright';
import { writeFileSync, mkdirSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const outputDir = join(__dirname, 'public', 'og-images');

if (!existsSync(outputDir)) {
  mkdirSync(outputDir, { recursive: true });
}

const pages = [
  { slug: 'home', title: 'Inclusion Body Myositis\n(IBM) Awareness', subtitle: 'Patients, Caregivers & Resources' },
  { slug: 'types', title: 'IBM Types', subtitle: 'Sporadic, Hereditary & Inclusion Body Myopathies' },
  { slug: 'stages', title: 'IBM Stages', subtitle: 'Early, Middle & Advanced Stage Guide' },
  { slug: 'tips-early', title: 'Early Stage Tips', subtitle: 'What to Do After Diagnosis' },
  { slug: 'tips-middle', title: 'Middle Stage Tips', subtitle: 'Adaptive Equipment & Home Modifications' },
  { slug: 'tips-advanced', title: 'Advanced Stage Tips', subtitle: 'Wheelchair, Respiratory & Nutrition' },
  { slug: 'tips-general', title: 'General Tips', subtitle: 'Insurance, Disability & Support' },
  { slug: 'travel', title: 'Travel with IBM', subtitle: 'Airline Tips, Hotels & Equipment' },
  { slug: 'equipment', title: 'Equipment Guide', subtitle: 'Adaptive Equipment for Daily Living' },
  { slug: 'caregiving', title: 'Caregiving Guide', subtitle: 'Support for IBM Caregivers' },
  { slug: 'bathroom', title: 'Bathroom Modifications', subtitle: 'Bidets, Lifts & Grab Bars' },
  { slug: 'resources', title: 'IBM Resources', subtitle: 'Organizations, Specialists & Support' },
  { slug: 'just-diagnosed', title: 'Just Diagnosed?', subtitle: 'Your First 30 Days with IBM' },
  { slug: 'blog', title: 'IBM Awareness Blog', subtitle: 'Research, Tips & Daily Living' },
  { slug: 'adaptive-clothing', title: 'Adaptive Clothing', subtitle: 'Dressing with Muscle Weakness' },
  { slug: 'home-modifications', title: 'Home Modifications', subtitle: 'Making Your Home IBM-Friendly' },
  { slug: 'treatment', title: 'IBM Treatment', subtitle: 'What Works, What Doesn\'t & Clinical Trials' },
  { slug: 'exercises', title: 'Exercise & IBM', subtitle: 'Safe, Effective Exercise Guidelines' },
  { slug: 'blog-incidence', title: 'IBM Incidence Study', subtitle: 'New Population Data from England' },
  { slug: 'blog-gene-therapy', title: 'Gene Therapy for IBM', subtitle: 'Promise in Mouse Model Study' },
  { slug: 'blog-ultrasound', title: 'Muscle Ultrasound', subtitle: 'New Diagnostic Tool for IBM' },
  { slug: 'blog-hand-exercises', title: 'At-Home Hand Exercises', subtitle: 'Pilot Study Results' },
  { slug: 'blog-falls', title: 'IBM Falls & Fractures', subtitle: '2.5x Higher Risk & New Tracking Tool' },
  { slug: 'blog-research-model', title: 'New IBM Research Model', subtitle: 'Linking Muscle Aging to Disease' },
  { slug: 'blog-misdiagnosis', title: '"It\'s Just Aging"', subtitle: 'Why That Diagnosis Might Be Wrong' },
  { slug: 'blog-exercise', title: 'Exercise & IBM', subtitle: 'Why Movement Matters' },
  { slug: 'blog-travel', title: 'Travelling with IBM', subtitle: 'Equipment You Need & How to Pack' },
  { slug: 'blog-bidets', title: 'Bidets for IBM', subtitle: 'A Medical Necessity, Not a Luxury' },
  { slug: 'blog-disability', title: 'Disability Benefits', subtitle: 'How to Apply for SSDI with IBM' },
];

function generateHTML(title, subtitle) {
  return `<!DOCTYPE html>
<html>
<head>
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body {
    width: 1200px;
    height: 630px;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    background: linear-gradient(135deg, #1B4D5C 0%, #0D3842 100%);
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    padding: 60px 80px;
    position: relative;
    overflow: hidden;
  }
  body::before {
    content: '';
    position: absolute;
    top: -100px;
    right: -100px;
    width: 400px;
    height: 400px;
    background: rgba(232, 168, 56, 0.1);
    border-radius: 50%;
  }
  body::after {
    content: '';
    position: absolute;
    bottom: -150px;
    left: -150px;
    width: 500px;
    height: 500px;
    background: rgba(232, 168, 56, 0.05);
    border-radius: 50%;
  }
  .content {
    text-align: center;
    z-index: 1;
  }
  .title {
    font-size: 56px;
    font-weight: 700;
    color: #ffffff;
    line-height: 1.2;
    margin-bottom: 20px;
    white-space: pre-line;
  }
  .subtitle {
    font-size: 28px;
    color: #E8A838;
    font-weight: 500;
    margin-bottom: 30px;
  }
  .brand {
    font-size: 20px;
    color: rgba(255, 255, 255, 0.7);
    letter-spacing: 2px;
    text-transform: uppercase;
  }
  .accent-line {
    width: 80px;
    height: 4px;
    background: #E8A838;
    margin: 0 auto 30px;
    border-radius: 2px;
  }
</style>
</head>
<body>
  <div class="content">
    <div class="title">${title}</div>
    <div class="accent-line"></div>
    <div class="subtitle">${subtitle}</div>
    <div class="brand">IBM Awareness</div>
  </div>
</body>
</html>`;
}

async function generateImages() {
  console.log('Starting OG image generation...');
  
  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: { width: 1200, height: 630 },
  });
  
  for (const page of pages) {
    try {
      const html = generateHTML(page.title, page.subtitle);
      const tempPath = join(outputDir, `temp-${page.slug}.html`);
      writeFileSync(tempPath, html);
      
      const tempPage = await context.newPage();
      await tempPage.goto(`file:///${tempPath.replace(/\\/g, '/')}`);
      await tempPage.waitForTimeout(500);
      
      const screenshotPath = join(outputDir, `${page.slug}.png`);
      await tempPage.screenshot({ path: screenshotPath, type: 'png' });
      await tempPage.close();
      
      // Clean up temp file
      const { unlinkSync } = await import('fs');
      unlinkSync(tempPath);
      
      console.log(`Generated: ${page.slug}.png`);
    } catch (error) {
      console.error(`Failed to generate ${page.slug}:`, error.message);
    }
  }
  
  await browser.close();
  console.log('OG image generation complete!');
}

generateImages();
