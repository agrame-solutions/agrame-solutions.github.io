/**
 * Génère public/og-image.png (1200x630) — aperçu de partage LinkedIn / WhatsApp.
 * `npm run og`
 */
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';

const W = 1200;
const H = 630;

const grid = Array.from({ length: 26 }, (_, i) => {
  const x = i * 48;
  return `<line x1="${x}" y1="0" x2="${x}" y2="${H}" />`;
})
  .concat(
    Array.from({ length: 14 }, (_, i) => {
      const y = i * 48;
      return `<line x1="0" y1="${y}" x2="${W}" y2="${y}" />`;
    }),
  )
  .join('');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" fill="#0B0B0C"/>
  <g stroke="#FFFFFF" stroke-opacity="0.055" stroke-width="1">${grid}</g>
  <rect x="72" y="72" width="52" height="52" fill="#FFC400"/>
  <text x="144" y="112" fill="#F4F1EA" font-family="Arial, Helvetica, sans-serif" font-size="26" font-weight="bold" letter-spacing="-0.5">AGRAME</text>
  <text x="278" y="112" fill="#8A8A8A" font-family="Courier New, monospace" font-size="18" letter-spacing="6">SOLUTIONS</text>

  <text x="72" y="286" fill="#F4F1EA" font-family="Arial, Helvetica, sans-serif" font-size="78" font-weight="bold" letter-spacing="-3">Ingénierie IRVE</text>
  <text x="72" y="372" fill="#F4F1EA" font-family="Arial, Helvetica, sans-serif" font-size="78" font-weight="bold" letter-spacing="-3">Études électriques</text>

  <rect x="72" y="414" width="168" height="6" fill="#FFC400"/>

  <text x="72" y="500" fill="#9A9A9A" font-family="Courier New, monospace" font-size="22" letter-spacing="1">1 MW · 120 PdC · 13 sites · P1/P2/P3</text>
  <text x="72" y="556" fill="#F4F1EA" font-family="Arial, Helvetica, sans-serif" font-size="24" font-weight="bold">Zakariya AGRAME</text>
  <text x="330" y="556" fill="#8A8A8A" font-family="Courier New, monospace" font-size="18" letter-spacing="2">CFO / CFA · AUVERGNE-RHÔNE-ALPES</text>
</svg>`;

await mkdir('public', { recursive: true });
await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile('public/og-image.png');

console.log('public/og-image.png généré (1200x630)');
