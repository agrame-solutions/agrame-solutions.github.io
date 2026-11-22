# Journal des dépendances et plugins

Règle : **aucune installation hors liste autorisée sans « OUI » explicite de l'utilisateur.**
Protocole : proposition (nom, commande, source, licence, taille, réversibilité) → attente du « OUI » → journalisation ici.

## Autorisé par le plan (Tâche 1)

| Paquet | Version | Rôle | Réversible par |
|---|---|---|---|
| `astro` | ^5 | Framework statique | `npm uninstall astro` |
| `tailwindcss` + `@tailwindcss/vite` | ^4 | Styles utilitaires | `npm uninstall` |
| `@astrojs/sitemap` | ^3 | `sitemap-index.xml` | retrait de l'intégration |
| `sharp` | ^0.33 | Optimisation images (`astro:assets`) | `npm uninstall` |
| `@fontsource-variable/archivo` | ^5 | Police auto-hébergée | `npm uninstall` |
| `@fontsource/ibm-plex-mono` | ^5 | Police auto-hébergée | `npm uninstall` |
| `vitest` | ^2 | Tests unitaires | `npm uninstall` |

## Demandé mais non installé

| Plugin | Statut | Motif |
|---|---|---|
| `appelet-design` | ❌ non installé | Introuvable dans le harness. Remplacé par la chaîne `auteur` → `design-md-skill` → `impeccable` → `accessibility` (plan §10.2). |
| `/unslop` | ❌ non installé | Encodé en règles versionnées : `docs/design/UNSLOP.md` (plan §10.3). |
| `graphify` | ❌ non installé | Remplacé par SVG inline sur mesure (plan §10.5). |
| `ponytail` | ❌ non installé | Fonction inconnue, aucune source fournie (plan §10.5). |

## Déjà disponible (aucune installation)

| Capacité | Usage |
|---|---|
| Firecrawl MCP | Vérification de fiches constructeur (budget ≤ 12 requêtes) |
| `impeccable`, `auteur`, `design-md-skill`, `frontend-design-direction`, `design-motion-principles`, `make-interfaces-feel-better`, `accessibility` | Chaîne design et audit |

## Historique

| Date | Action | Décision |
|---|---|---|
| 2026-11-22 | Création du journal | — |
