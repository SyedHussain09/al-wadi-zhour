import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = path.resolve(import.meta.dirname, '..');
const ivory = '#FBF8F1';
const ink = '#10261E';
const blue = '#12458A';
const gold = '#C99B32';

const hero = await sharp(path.join(root, 'public/images/gateway-hero.webp'))
  .resize(560, 590, { fit: 'cover', position: 'east' })
  .composite([{
    input: Buffer.from('<svg width="560" height="590"><rect width="560" height="590" rx="38" fill="white"/></svg>'),
    blend: 'dest-in',
  }])
  .png()
  .toBuffer();

const logo = await sharp(await readFile(path.join(root, 'public/images/brand-logo.webp')))
  .resize(150, 150, { fit: 'contain', background: ivory })
  .png()
  .toBuffer();

const overlay = Buffer.from(`
  <svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="fade" x1="0" x2="1">
        <stop offset="0" stop-color="${ivory}" stop-opacity="0"/>
        <stop offset="1" stop-color="${ivory}"/>
      </linearGradient>
    </defs>
    <rect x="20" y="20" width="1160" height="590" rx="38" fill="none" stroke="${gold}" stroke-width="2"/>
    <rect x="450" y="20" width="170" height="590" fill="url(#fade)"/>
    <rect x="560" y="20" width="620" height="590" fill="${ivory}"/>
    <line x1="580" y1="78" x2="580" y2="552" stroke="${gold}" stroke-width="2"/>
    <text x="900" y="88" text-anchor="end" fill="${blue}" font-family="Tahoma, Arial, sans-serif" font-size="18" font-weight="700">AL WADI ZHOUR</text>
    <g direction="rtl" unicode-bidi="bidi-override" text-anchor="start" fill="${ink}" font-family="Tahoma, Arial, sans-serif" font-size="49" font-weight="700">
      <text x="1115" y="265">دعم واضح للقوى العاملة</text>
      <text x="1115" y="338">واستفسارات السفر</text>
      <text x="1115" y="411">في أنحاء الإمارات</text>
    </g>
    <line x1="905" y1="458" x2="1115" y2="458" stroke="${gold}" stroke-width="3"/>
    <text x="1115" y="503" direction="rtl" unicode-bidi="bidi-override" text-anchor="start" fill="${blue}" font-family="Tahoma, Arial, sans-serif" font-size="22">تفاصيل واضحة. تواصل مباشر. خطوة تالية مفهومة.</text>
    <text x="1115" y="575" direction="rtl" unicode-bidi="bidi-override" text-anchor="start" fill="${ink}" font-family="Tahoma, Arial, sans-serif" font-size="18" font-weight="700">الإمارات السبع</text>
    <rect x="20" y="20" width="1160" height="590" rx="38" fill="none" stroke="${gold}" stroke-width="2"/>
  </svg>
`);

await sharp({ create: { width: 1200, height: 630, channels: 3, background: ivory } })
  .composite([
    { input: hero, left: 20, top: 20 },
    { input: overlay, left: 0, top: 0 },
    { input: logo, left: 965, top: 45 },
  ])
  .png({ compressionLevel: 9, adaptiveFiltering: true })
  .toFile(path.join(root, 'public/images/og-ar.png'));

for (const name of ['og-en.png', 'og-ar.png']) {
  const file = path.join(root, 'public/images', name);
  const optimized = await sharp(file)
    .png({ compressionLevel: 9, adaptiveFiltering: true, palette: true, quality: 92, colours: 256, dither: 0.8 })
    .toBuffer();
  await writeFile(file, optimized);
}

console.log('Created exact 1200x630 social cards and optimized both previews');
