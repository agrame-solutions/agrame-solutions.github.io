# AGRAME Solutions — Contexte projet

Site vitrine statique (portfolio IRVE). Astro 5 + Tailwind 4. **Aucun backend, aucune base de données.**
Plan complet : `STRATEGY_AND_EXECUTION_PLAN (Version 2).md` — lu **une seule fois**. Ce fichier fait foi au quotidien.

## Commandes

```
npm run dev      # serveur local
npm run build    # build statique -> dist/
npm run preview  # prévisualiser le build
npm run test     # vitest
npm run og       # régénère public/og-image.png
```

## Décisions verrouillées

- **Stack** : Astro 5, `output: 'static'`, Tailwind 4 via `@tailwindcss/vite`.
- **Base path** : `PUBLIC_BASE_PATH` (défaut `/`). **Tout lien interne passe par `withBase()`** de `src/lib/url.ts`. Aucun `href="/..."` en dur.
- **Palette** : `--ink #0B0B0C` · `--ink-2 #17171A` · `--paper #F4F1EA` · `--surface #FBF9F4` · `--yellow #FFC400` · `--yellow-ink #7A5B00` · `--steel #5E6369` · `--line #D9D3C5`.
- **Typo** : Archivo (display + UI), IBM Plex Mono (labels/chiffres). Auto-hébergées via `@fontsource`.
- **Grille** : conteneur 1240 px, 12 colonnes, rythme 8 px, rayons ≤ 2 px, filets 1 px, **aucune ombre**.
- **Mouvement** : 150–220 ms, `cubic-bezier(.2,.7,.2,1)`, `prefers-reduced-motion` respecté.
- **JS livré** ≤ 20 kB gzip. Seuls scripts : menu mobile, reveal au scroll, validation formulaire.

## Règles non négociables

1. **Aucun chiffre inventé.** Toute donnée chiffrée vient de `docs/context/FACTS.md`.
2. **Sémantique HTML** : `main`/`section`/`article`/`nav`/`header`/`footer`/`dl`. Une `div` jamais pour un seul enfant, jamais 3 niveaux imbriqués sans rôle.
3. **Interdits visuels** : voir `docs/design/UNSLOP.md` (12 motifs bloquants, vérifiés en CI).
4. **Aucune installation** de plugin/skill/paquet hors de la liste autorisée sans « OUI » explicite. Journal : `docs/decisions/plugins.md`.
5. **Accessibilité** : WCAG 2.2 AA. Focus visible, labels réels, contrastes vérifiés. Jamais de jaune en texte sur papier.

## Règles de tokens (obligatoires)

- Lire **uniquement** les fichiers de la tâche en cours (budget : `§11.1` du plan).
- `grep` avant `read`. Une lecture par fichier et par session.
- `edit` ciblé. Jamais `write` sur un fichier déjà validé.
- Ne jamais redumper les PDF : les faits sont déjà dans `docs/context/FACTS.md`.
- Journaliser chaque tâche dans `docs/context/TOKENS.md`.

## Architecture

```
src/config.ts          # siteConfig (identité, contact, liens)
src/lib/url.ts         # withBase()
src/styles/global.css  # @theme (tokens) + base
src/layouts/Base.astro # head SEO/OG/JSON-LD
src/components/*.astro # Section, CtaButton, Nav, Footer, ProofStrip,
                       # ServiceCard, MethodDiagram, ProjectCard,
                       # Timeline, ContactForm
src/content.config.ts  # collection `projets`
src/content/projets/   # 4 études de cas .md
src/pages/             # index, projets/[slug], mentions-legales, merci
```

## Déploiement

GitHub Pages via `.github/workflows/deploy.yml` (`withastro/action@v3`). Vercel en secours (`base` vide).
