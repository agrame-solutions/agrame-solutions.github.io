/**
 * Génère public/og-image.png (1200×630) — aperçu de partage LinkedIn / WhatsApp.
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

  <rect x="72" y="64" width="52" height="52" fill="#FFC400"/>
  <path d="M84 104 98 76l14 28M89.5 94h17" fill="none" stroke="#0B0B0C" stroke-width="4.6" stroke-linejoin="miter" stroke-linecap="square"/>
  <text x="144" y="104" fill="#F4F1EA" font-family="Arial, Helvetica, sans-serif" font-size="26" font-weight="bold" letter-spacing="-0.5">AGRAME</text>
  <text x="278" y="104" fill="#8A8A8A" font-family="Courier New, monospace" font-size="16" letter-spacing="6">SOLUTIONS</text>

  <text x="72" y="238" fill="#F4F1EA" font-family="Arial, Helvetica, sans-serif" font-size="66" font-weight="bold" letter-spacing="-2.4">L’ingénierie électrique,</text>
  <text x="72" y="312" fill="#F4F1EA" font-family="Arial, Helvetica, sans-serif" font-size="66" font-weight="bold" letter-spacing="-2.4">du relevé à la mise</text>
  <text x="72" y="386" fill="#F4F1EA" font-family="Arial, Helvetica, sans-serif" font-size="66" font-weight="bold" letter-spacing="-2.4">en service.</text>

  <rect x="72" y="424" width="168" height="6" fill="#FFC400"/>

  <text x="72" y="492" fill="#B9B4A8" font-family="Courier New, monospace" font-size="20" letter-spacing="0.6">+500 PdC déployés · +3 000 PdC supervisés</text>
  <text x="72" y="528" fill="#B9B4A8" font-family="Courier New, monospace" font-size="20" letter-spacing="0.6">2 000 kVA · IRVE P1 · P2 · P3</text>

  <text x="72" y="586" fill="#F4F1EA" font-family="Arial, Helvetica, sans-serif" font-size="23" font-weight="bold">Zakariya AGRAME</text>
  <text x="330" y="586" fill="#8A8A8A" font-family="Courier New, monospace" font-size="17" letter-spacing="2">INGÉNIERIE · MANAGEMENT · RÉALISATION · INNOVATION</text>
</svg>`;

await mkdir('public', { recursive: true });
await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile('public/og-image.png');

console.log('public/og-image.png généré (1200×630)');
