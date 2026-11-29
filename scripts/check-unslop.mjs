/**
 * Garde-fou anti-slop (docs/design/UNSLOP.md).
 * Échoue si un motif interdit apparaît dans src/.
 * `npm run unslop`
 */
import { readdir, readFile } from 'node:fs/promises';
import { join, extname } from 'node:path';

const ROOT = 'src';
const EXT = new Set(['.astro', '.ts', '.css', '.md']);

const rules = [
  { name: 'Dégradé SaaS (bg-gradient-*)', re: /bg-gradient-to-/ },
  { name: 'Flou décoratif / glassmorphism', re: /backdrop-blur|blur-(?:3[0-9]|[4-9][0-9])px/ },
  { name: 'Rayon excessif', re: /rounded-(?:2xl|3xl|full)\b/ },
  { name: 'Ombre portée', re: /shadow-(?:xl|2xl)\b|box-shadow/ },
  { name: 'Emoji en icône', re: /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u },
  { name: 'Lorem ipsum', re: /lorem ipsum|dolor sit amet/i },
  { name: 'Animation en boucle', re: /animation[^;{}]*infinite|animate-(?:pulse|bounce|ping|spin)/ },
  { name: 'Curseur custom', re: /cursor:\s*(?!pointer|not-allowed|default|text|inherit|auto)/ },
];

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(path);
    else if (EXT.has(extname(entry.name))) yield path;
  }
}

const violations = [];

for await (const file of walk(ROOT)) {
  const lines = (await readFile(file, 'utf8')).split('\n');
  lines.forEach((line, i) => {
    for (const rule of rules) {
      if (!rule.re.test(line)) continue;
      // Exceptions documentées : seule l'ambiance (header, site, hero) peut boucler, à opacité réduite.
      const ambienceMarkers = [
        'unslop-exempt: ambience-header',
        'unslop-exempt: ambience-site',
        'unslop-exempt: ambience-hero',
      ];
      if (
        rule.name === 'Animation en boucle' &&
        ambienceMarkers.some((marker) => line.includes(marker))
      ) {
        continue;
      }
      violations.push(`${file}:${i + 1}  [${rule.name}]  ${line.trim().slice(0, 110)}`);
    }
  });
}

if (violations.length > 0) {
  console.error(`\n${violations.length} motif(s) interdit(s) :\n`);
  violations.forEach((v) => console.error(`  ${v}`));
  console.error('\nVoir docs/design/UNSLOP.md\n');
  process.exit(1);
}

console.log('unslop: aucun motif interdit détecté.');
