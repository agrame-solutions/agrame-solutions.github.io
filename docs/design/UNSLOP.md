# Protocole anti-slop (`/unslop`)

Le skill `/unslop` n'est pas installé dans ce harness. Ce fichier le remplace par des règles **vérifiables**.
Chaque interdit a un motif de détection. Le job CI `unslop` échoue si un motif apparaît dans `src/`.

| # | Interdit | Motif de détection | Pourquoi |
|---|---|---|---|
| 1 | Dégradés SaaS violet/bleu | `bg-gradient-to-`, `linear-gradient(`, `radial-gradient(` | Signature n°1 des landing pages générées |
| 2 | Orbes / halos flous | `blur-[3-9][0-9]px`, `backdrop-blur`, `filter: blur` | Décor sans fonction |
| 3 | Formes trop arrondies | `rounded-2xl`, `rounded-3xl`, `rounded-full` sur un conteneur | Cliché « SaaS friendly » |
| 4 | Ombres portées | `shadow-xl`, `shadow-2xl`, `box-shadow` | Le site repose sur des filets 1 px |
| 5 | Emojis en icônes | `[\x{1F300}-\x{1FAFF}\x{2600}-\x{27BF}]` dans `src/**/*.astro` | Non professionnel, rendu variable |
| 6 | Grille de 3 cartes identiques | revue manuelle | Hiérarchie plate, aucun propos |
| 7 | `div` superflues | `div > div > div` (3 niveaux sans rôle), `div` à enfant unique | Bruit sémantique |
| 8 | Lorem ipsum | `lorem ipsum`, `dolor sit amet` | Contenu non livré |
| 9 | Chiffre non sourcé | tout nombre affiché absent de `docs/context/FACTS.md` | Crédibilité |
| 10 | Curseur custom | `cursor:` autre que `pointer`, `not-allowed`, `default`, `text` | Gadget |
| 11 | Animation en boucle | `infinite`, `animation-iteration-count: infinite` | Distraction |
| 12 | Jaune en texte sur papier | `color: var(--yellow)` sur fond `--paper`/`--surface` | Échec AA (1,4:1) |

### Exception 11 · Ambiance animée

Seuls trois décors peuvent boucler : les carrés du header (`.header-field__square`), le fond global (`.ambient-field--site`) et l’orbite du hero (`.ambient-field--hero`). La déclaration doit porter le marqueur `/* unslop-exempt: ambience-header */`, `/* unslop-exempt: ambience-site */` ou `/* unslop-exempt: ambience-hero */` sur la même ligne que `animation`. Conditions : `aria-hidden`, `pointer-events: none`, opacité ≤ 0,30 pour le header et ≤ 0,24 pour le site/hero, mouvement en `translate3d` uniquement, arrêt complet sous `prefers-reduced-motion`. Toute autre boucle reste interdite.

## Règles sémantiques

- Un `<main>`, un `<header>`, un `<footer>`, un `<nav>` par page.
- Une `<section>` par section, toujours avec un titre (`h2`) et `aria-labelledby`.
- `<article>` pour chaque étude de cas.
- `<dl>/<dt>/<dd>` pour les paires « libellé / valeur » (métriques, specs).
- `<ul>/<li>` pour toute énumération.
- Une `div` n'est autorisée que comme conteneur de style **sans équivalent sémantique**.

## Ce qu'on fait à la place

| Au lieu de… | Faire |
|---|---|
| Carte arrondie + ombre | Bloc bordé 1 px, repères d'angle, fond `--surface` |
| Dégradé de fond | Trame technique SVG 24 px à 3 % d'opacité |
| Icônes emoji | SVG inline 1,5 px stroke, `aria-hidden="true"` |
| Compteur animé | Chiffre statique en Archivo 800 + unité en mono |
| Hero centré sur 2 colonnes | Grille éditoriale décalée (texte 7/12, visuel 5/12) |

## Vérification

```bash
npx tsx scripts/check-unslop.mjs   # à brancher en CI (Tâche 10)
```
