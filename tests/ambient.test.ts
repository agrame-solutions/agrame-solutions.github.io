import { readFileSync } from 'node:fs';
import { describe, it, expect } from 'vitest';

const read = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

const squareBlock = (source: string, name: string) => {
  const start = source.indexOf(`const ${name} = [`);
  const end = source.indexOf('];', start);
  if (start === -1 || end === -1) throw new Error(`Bloc ${name} introuvable`);
  return source.slice(start, end);
};

const numbers = (block: string, key: 'duration' | 'dx' | 'dy') =>
  [...block.matchAll(new RegExp(`${key}:\\s*'?(-?\\d+)`, 'g'))].map((m) => Math.abs(Number(m[1])));

describe('Ambiance animée des carrés', () => {
  const field = read('src/components/AmbientField.astro');
  const nav = read('src/components/Nav.astro');
  const css = read('src/styles/global.css');

  const groups = [
    { name: 'site', block: squareBlock(field, 'siteSquares'), maxDuration: 22 },
    { name: 'hero', block: squareBlock(field, 'heroSquares'), maxDuration: 16 },
    { name: 'header', block: squareBlock(nav, 'fieldSquares'), maxDuration: 20 },
  ];

  it.each(groups)('$name : des cycles assez courts pour un mouvement perceptible', ({ block, maxDuration }) => {
    expect(Math.max(...numbers(block, 'duration'))).toBeLessThanOrEqual(maxDuration);
  });

  it.each(groups)('$name : des déplacements suffisants pour être visibles', ({ block }) => {
    expect(Math.min(...numbers(block, 'dx'))).toBeGreaterThanOrEqual(40);
    expect(Math.min(...numbers(block, 'dy'))).toBeGreaterThanOrEqual(30);
  });

  it('garde les boucles documentées et désactive l’animation en reduced motion', () => {
    expect(css).toContain('unslop-exempt: ambience-site');
    expect(css).toContain('unslop-exempt: ambience-hero');
    expect(css).toContain('unslop-exempt: ambience-header');
    expect(css).toMatch(/prefers-reduced-motion: reduce\)\s*\{\s*\.header-field__square,\s*\.ambient-field__square\s*\{\s*animation: none/);
    expect(css).toMatch(/\.hero-halo,\s*\.hero-ring\s*\{\s*animation: none/);
  });

  it('hero : halo et anneau accélérés avec morphing d’eau et orbite complète', () => {
    expect(css).toMatch(/\.hero-halo\s*\{[^}]*animation: hero-halo-drift 8s\b/);
    expect(css).toMatch(/\.hero-ring\s*\{\s*animation: hero-ring-drift 11s\b/);
    expect(css).toMatch(/@keyframes hero-halo-drift\s*\{[\s\S]*border-radius:/);
    expect(css).toMatch(/@keyframes hero-ring-drift\s*\{[\s\S]*rotate\(360deg\)/);
  });
});
