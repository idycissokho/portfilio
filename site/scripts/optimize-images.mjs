// Convertit les photos originales (../photos-portfolio, hors build et hors git)
// en AVIF + WebP redimensionnés dans public/images, et écrit un manifeste
// (dimensions) dans src/data/images.json pour éviter tout décalage de mise en page.
//
// Usage : npm run images
import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const SRC = path.resolve(root, '../photos-portfolio');
const OUT = path.join(root, 'public/images');
const MANIFEST = path.join(root, 'src/data/images.json');

// id public  ->  [fichier source, largeurs à produire (max 1600)]
const IMAGES = {
  portrait: ['portrait.png', [480, 800]],
  'ansd-podium': ['ansd/277FF6F1-1F9D-4762-ACBD-405EC32B9D96_1_105_c.jpeg', [800, 1600]],
  'ansd-pitch': ['ansd/23F6A13E-E3F1-4172-94AA-BB2617A2B8A6_4_5005_c.jpeg', [800, 1600]],
  'ansd-salle': ['ansd/2AC35A0E-B9FA-4993-8A50-FC37D79F163E_4_5005_c.jpeg', [800, 1600]],
  'ansd-trophee': ['ansd/872652BA-282F-42BB-BFE0-00AD7974D865_1_105_c.jpeg', [800, 1600]],
  'ansd-portrait': ['ansd/8BCCEB73-5EE1-42BC-9351-2C4F7A46B5DE_4_5005_c.jpeg', [800, 1600]],
  'forum-donnees': ['forum-donnees-2026.jpeg', [800, 1600]],
  'docsen-banniere': ['docsen/1763426808477.jpeg', [800, 1600]],
  'docsen-pitch': ['docsen/1763426815209.jpeg', [800, 1600]],
  'docsen-public': ['docsen/1763426815951.jpeg', [800, 1600]],
  'docsen-attestation': ['docsen/1763426817178.jpeg', [800, 1600]],
  'imf-carte-macro': ['projets/03-carte-macro.png', [800, 1600]],
  'imf-carte-micro': ['projets/04-carte-micro.png', [800, 1600]],
  'imf-tableau': ['projets/02-tableau-de-bord.png', [800, 1600]],
};

await mkdir(OUT, { recursive: true });
const manifest = {};

for (const [id, [file, widths]] of Object.entries(IMAGES)) {
  const src = path.join(SRC, file);
  if (!existsSync(src)) {
    console.warn(`! introuvable : ${file}`);
    continue;
  }
  const base = sharp(src).rotate(); // applique l'orientation EXIF
  const meta = await base.metadata();
  const oriented = meta.orientation >= 5 ? { w: meta.height, h: meta.width } : { w: meta.width, h: meta.height };
  const sizes = [...new Set(widths.map((w) => Math.min(w, oriented.w, 1600)))];

  for (const w of sizes) {
    const pipeline = sharp(src).rotate().resize({ width: w, withoutEnlargement: true });
    await pipeline.clone().avif({ quality: 52, effort: 6 }).toFile(path.join(OUT, `${id}-${w}.avif`));
    await pipeline.clone().webp({ quality: 74 }).toFile(path.join(OUT, `${id}-${w}.webp`));
  }
  // Petit aperçu flou (LQIP) en base64, affiché pendant le chargement
  const lqip = await sharp(src).rotate().resize(16).webp({ quality: 40 }).toBuffer();
  manifest[id] = {
    width: oriented.w,
    height: oriented.h,
    sizes,
    lqip: `data:image/webp;base64,${lqip.toString('base64')}`,
  };
  console.log(`✓ ${id} (${sizes.join(', ')} px)`);
}

// Image Open Graph 1200×630 : composée à partir du portrait
const og = path.join(SRC, 'portrait.png');
if (existsSync(og)) {
  const W = 1200, H = 630;
  const photo = await sharp(og).rotate().resize(420, 520, { fit: 'cover', position: 'top' }).toBuffer();
  const svg = `
  <svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
    <rect width="100%" height="100%" fill="#F5F0E4"/>
    ${Array.from({ length: 9 }, (_, i) => `<ellipse cx="980" cy="120" rx="${120 + i * 70}" ry="${80 + i * 52}" fill="none" stroke="#B8892D" stroke-opacity="${0.28 - i * 0.025}" stroke-width="1.2"/>`).join('')}
    <rect x="56" y="55" width="430" height="530" fill="none" stroke="#2B2118" stroke-width="1.5"/>
    <text x="560" y="200" font-family="Georgia, serif" font-size="30" fill="#8A6A2A" letter-spacing="4">14.69° N · 17.44° O — DAKAR</text>
    <text x="556" y="300" font-family="Georgia, serif" font-size="88" fill="#2B2118">Idy Cissokho</text>
    <text x="560" y="372" font-family="Georgia, serif" font-size="36" fill="#2B2118" font-style="italic">Ingénieur Logiciel | Backend</text>
    <line x1="560" y1="420" x2="1120" y2="420" stroke="#B8892D" stroke-width="2"/>
    <circle cx="560" cy="420" r="7" fill="#B8892D"/>
    <text x="560" y="480" font-family="Georgia, serif" font-size="27" fill="#5A4632">3ᵉ place — Hackathon des 20 ans de l&apos;ANSD</text>
    <text x="560" y="524" font-family="Georgia, serif" font-size="27" fill="#5A4632">Spring Boot · Laravel · PostgreSQL · Docker</text>
  </svg>`;
  await sharp(Buffer.from(svg))
    .composite([{ input: photo, left: 61, top: 60 }])
    .jpeg({ quality: 84 })
    .toFile(path.join(root, 'public/og-image.jpg'));
  console.log('✓ og-image.jpg');
}

await writeFile(MANIFEST, JSON.stringify(manifest, null, 2));
console.log(`Manifeste écrit : ${path.relative(root, MANIFEST)}`);
