/**
 * Décline le monogramme AGRAME en PNG pour les navigateurs, iOS et le manifest.
 * `node scripts/generate-icons.mjs` — aucune dépendance supplémentaire (sharp déjà présent).
 */
import sharp from 'sharp';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

const source = join('public', 'favicon.svg');
const svg = await readFile(source);

const targets = [
  { file: 'favicon-32.png', size: 32 },
  { file: 'favicon-192.png', size: 192 },
  { file: 'favicon-512.png', size: 512 },
  { file: 'apple-touch-icon.png', size: 180 },
];

for (const { file, size } of targets) {
  await sharp(svg, { density: 384 })
    .resize(size, size, { fit: 'cover' })
    .png({ compressionLevel: 9 })
    .toFile(join('public', file));
  console.log(`✓ public/${file} (${size}×${size})`);
}
