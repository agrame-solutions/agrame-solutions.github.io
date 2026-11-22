/**
 * Prépare les assets sources.
 *  - neutralise le logo employeur sur le casque (inpainting par interpolation verticale)
 *  - supprime les coins arrondis « incrustés » de la photo (extrapolation depuis les bords)
 *  - exporte portrait.jpg (800x800) + banner.jpg dans src/assets
 *
 * Reproductible : `node scripts/prepare-assets.mjs`
 */
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';

const SRC_PORTRAIT = '1763818864167.jfif';
const SRC_BANNER = '1761130917719.jfif';

/** Rectangle du logo à effacer, en coordonnées de l'image source (400x400). */
const LOGO = { left: 138, top: 44, width: 90, height: 28 };

/** Taille des zones de coin à traiter (les coins arrondis de la source). */
const CORNER = 48;

/** Seuil de « blanc » : au-delà, le pixel appartient au fond hors cadre. */
const WHITE = 244;

await mkdir('src/assets', { recursive: true });

const base = sharp(SRC_PORTRAIT).removeAlpha();
const { data, info } = await base.raw().toBuffer({ resolveWithObject: true });
const { width, height, channels } = info;

const at = (x, y, c) => data[(y * width + x) * channels + c];
const set = (x, y, c, v) => {
  data[(y * width + x) * channels + c] = v;
};

/* 1 — Logo employeur : interpolation verticale entre la ligne au-dessus et celle en dessous. */
for (let x = LOGO.left; x < LOGO.left + LOGO.width; x++) {
  const yTop = LOGO.top - 1;
  const yBot = LOGO.top + LOGO.height;
  for (let y = LOGO.top; y < LOGO.top + LOGO.height; y++) {
    const t = (y - yTop) / (yBot - yTop);
    for (let c = 0; c < 3; c++) {
      set(x, y, c, Math.round(at(x, yTop, c) * (1 - t) + at(x, yBot, c) * t));
    }
  }
}

/* 2 — Coins arrondis : le fond hors cadre est blanc pur. On le comble en propageant
       les couleurs du bord intérieur (dilatation itérative), ce qui conserve le dégradé. */
const isWhite = (x, y) => at(x, y, 0) > WHITE && at(x, y, 1) > WHITE && at(x, y, 2) > WHITE;

/** Rayon des coins arrondis de la source (mesuré : ~41 px sur 400). */
const RADIUS = 41;

/**
 * Chaque coin est un arc de cercle de rayon RADIUS. Les pixels situés hors de l'arc
 * (fond blanc) sont recolorés en prolongeant radialement le dégradé du fond,
 * ce qui conserve la vignette au lieu d'aplatir le coin.
 */
const arcs = [
  { cx: RADIUS, cy: RADIUS, x0: 0, y0: 0 },
  { cx: width - 1 - RADIUS, cy: RADIUS, x0: width - CORNER, y0: 0 },
  { cx: RADIUS, cy: height - 1 - RADIUS, x0: 0, y0: height - CORNER },
  { cx: width - 1 - RADIUS, cy: height - 1 - RADIUS, x0: width - CORNER, y0: height - CORNER },
];

for (const { cx, cy, x0, y0 } of arcs) {
  for (let j = 0; j < CORNER; j++) {
    for (let i = 0; i < CORNER; i++) {
      const x = x0 + i;
      const y = y0 + j;
      if (x < 0 || y < 0 || x >= width || y >= height) continue;
      if (!isWhite(x, y)) continue;

      const vx = x - cx;
      const vy = y - cy;
      const len = Math.hypot(vx, vy);
      if (len === 0) continue;

      // Direction vers le centre de l'arc (l'intérieur de l'image).
      const ux = -vx / len;
      const uy = -vy / len;

      let sx = x;
      let sy = y;
      let found = false;

      while (sx >= 0 && sy >= 0 && sx < width && sy < height) {
        const ix = Math.round(sx);
        const iy = Math.round(sy);

        if (ix >= 0 && iy >= 0 && ix < width && iy < height && !isWhite(ix, iy)) {
          const r = at(ix, iy, 0);
          const g = at(ix, iy, 1);
          const b = at(ix, iy, 2);
          const spread = Math.max(r, g, b) - Math.min(r, g, b);
          const bright = (r + g + b) / 3;
          if (spread > 40 || bright < 190) {
            found = true;
            break;
          }
        }
        sx += ux;
        sy += uy;
      }

      if (!found) continue;

      // On s'enfonce de quelques pixels pour éviter la bande d'anti-aliasing.
      const px = Math.min(width - 1, Math.max(0, Math.round(sx + ux * 5)));
      const py = Math.min(height - 1, Math.max(0, Math.round(sy + uy * 5)));

      for (let c = 0; c < 3; c++) set(x, y, c, at(px, py, c));
    }
  }
}

await sharp(data, { raw: { width, height, channels } })
  .blur(0.4)
  .extract({ left: 15, top: 15, width: width - 30, height: height - 30 })
  .resize(800, 800, { kernel: 'lanczos3' })
  .jpeg({ quality: 92, mozjpeg: true })
  .toFile('src/assets/portrait.jpg');

await sharp(SRC_BANNER)
  .jpeg({ quality: 90, mozjpeg: true })
  .toFile('src/assets/banner.jpg');

console.log('portrait.jpg (800x800) + banner.jpg prêts');
