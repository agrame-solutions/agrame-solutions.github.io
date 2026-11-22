import { describe, it, expect } from 'vitest';
import { withBase } from '../src/lib/url';

describe('withBase', () => {
  it('retourne la racine quand le chemin est "/"', () => {
    expect(withBase('/', '/')).toBe('/');
    expect(withBase('/', '/repo/')).toBe('/repo/');
  });

  it('préfixe un chemin absolu par la base', () => {
    expect(withBase('/projets/zunder/', '/repo/')).toBe('/repo/projets/zunder/');
    expect(withBase('projets/zunder/', '/repo/')).toBe('/repo/projets/zunder/');
  });

  it('laisse intacts les ancres, mailto, tel et URLs absolues', () => {
    expect(withBase('#contact', '/repo/')).toBe('#contact');
    expect(withBase('mailto:a@b.c', '/repo/')).toBe('mailto:a@b.c');
    expect(withBase('tel:+331234', '/repo/')).toBe('tel:+331234');
    expect(withBase('https://example.org/x', '/repo/')).toBe('https://example.org/x');
    expect(withBase('//cdn.example.org/x', '/repo/')).toBe('//cdn.example.org/x');
  });

  it('tolère une base sans slash final', () => {
    expect(withBase('/a', '/repo')).toBe('/repo/a');
  });

  it('ne double pas les slashs', () => {
    expect(withBase('/a', '/repo//')).toBe('/repo/a');
  });
});
