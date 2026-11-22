# AGRAME Solutions — Plan Stratégique & Exécution V1

> **Document de planification.** Aucun code n'est produit à ce stade. Ce document est la référence unique pour la construction, la mise en ligne et la validation de la V1.

**Objectif :** Livrer un site vitrine + portfolio statique, en français, positionnant Zakariya AGRAME comme ingénieur d'études et expert IRVE (AC/DC jusqu'à 1 MW), déployé gratuitement avec un lien public partageable.

**Architecture :** Astro 5 en génération 100 % statique, Tailwind CSS 4 avec design tokens en variables CSS, contenu des études de cas en Markdown (content collections), zéro backend, formulaire délégué à Web3Forms, déploiement GitHub Pages via GitHub Actions.

**Stack :** Astro 5 · Tailwind CSS 4 · TypeScript · `astro:assets` (Sharp) · `@fontsource` · Web3Forms · Cal.com · GitHub Actions

**Spec source :** `MISSION BRIEF & PLAN MODE.md`

---

## 0. ENGAGEMENTS D'EXÉCUTION (directive du 22/11/2026)

> Réponse point par point à la directive « Section 3 — Plugins, Skills & Capacités » et « Section 4 — Règles de tokens & cache ». **Aucune de ces deux sections n'existe dans les briefs présents sur le disque** (V1 et MISSION BRIEF s'arrêtent à 6 sections) : elles sont donc traitées ici comme des exigences ajoutées, pas comme un héritage du brief.

| Réf. | Exigence | Statut réel vérifié | Traitement |
|---|---|---|---|
| S3.1 | `appelet-design` = référence design principale | ⚠️ **non installé** | §10.2 — chaîne d'équivalents installés + demande d'autorisation |
| S3.2 | `/unslop` appliqué strictement | ⚠️ **non installé** comme skill | §10.3 — encodé en règles versionnées + garde-fou CI (plus vérifiable qu'un skill) |
| S3.3 | Firecrawl MCP pour fiches fabricants | ✅ **disponible** | §10.4 — 3 usages cadrés, budget de requêtes, protocole de citation |
| S3.4 | `ponytail` + `graphify` | ❌ **absents, `ponytail` inconnu** | §10.5 — `graphify` remplacé par SVG sur mesure ; `ponytail` bloqué en attente de description |
| S3.5 | Aucune installation sans confirmation | ✅ **règle active** | §10.6 — protocole en 3 étapes, verrou d'exécution |
| S4.1 | Contexte modulaire, lecture ciblée | ✅ **règle active** | §11.1 — budget de fichiers par tâche |
| S4.2 | Réutilisation pour économiser les tokens | ✅ **règle active** | §11.2 — cache, composants, `AGENTS.md` |

---

## 1. DÉCISIONS VERROUILLÉES

| Sujet | Décision | Justification |
|---|---|---|
| Stack | **Astro 5 + Tailwind 4**, `output: 'static'` | Zéro JS par défaut → LCP quasi instantané, HTML pur, build < 2 s, aucun serveur. Next.js en export apporte un runtime React inutile pour 6 sections et complique le `base` path GitHub Pages. |
| DA | **Jaune sécurité + encre + papier chaud** | Reprise directe de l'identité déjà présente sur les visuels LinkedIn. Crédible « bureau d'études », mémorable, anti-cliché SaaS. |
| Visuels | Portrait casque (logo Sogetrel neutralisé) + détourage bannière | Actifs authentiques déjà disponibles. Le logo employeur est retouché pour éviter toute ambiguïté d'endossement. |
| Contact | **Web3Forms** + **Cal.com** en placeholders `PUBLIC_*` | Aucun backend, 250 envois/mois gratuits, anti-spam natif (honeypot + `access_key`). |
| Skills design | **`impeccable`** (direction + audit) · **`auteur`** (DA, linter anti-slop) · **`design-md-skill`** (tokens) · `frontend-design-direction` · `design-motion-principles` · `make-interfaces-feel-better` · `accessibility` | `appelet-design` n'est pas installé (vérifié). Ces sept skills couvrent le même périmètre et sont déjà présents. |
| Anti-slop | **Protocole `/unslop` encodé** dans `docs/design/UNSLOP.md` + checklist QA + grep CI bloquant | Un skill externe n'est pas auditable ; des règles versionnées le sont. Voir §10.3. |
| Schémas | **SVG inline sur mesure** (`MethodDiagram.astro`, < 4 kB) | `graphify` absent. Le SVG inline est plus léger, accessible et versionnable. |
| Langue | Français, `lang="fr"` | Cible : BE, installateurs IRVE, MOE, maîtres d'ouvrage français. |

**Nom de marque retenu :** `AGRAME Solutions` — signature `Zakariya AGRAME · Ingénieur d'études IRVE & CFO/CFA`.

---

## 2. INVENTAIRE DES DONNÉES (source : `./` racine)

> ⚠️ **Le dossier `./references` mentionné dans le brief n'existe pas.** Les fichiers sources sont à la racine du dossier de travail. Le plan ci-dessous traite la racine comme `./references`.

### 2.1 Fichiers trouvés

| Fichier | Type | Exploitation |
|---|---|---|
| `CV - Zakariya AGRAME (Oct-2026).pdf` | PDF **image** (1 page, non sélectionnable) | Source du parcours, formations, langues, coordonnées. Extrait par rendu visuel. |
| `Dossier Technique - Zakariya AGRAME (Ind F.).pdf` | PDF texte (2 pages) | **Source principale** : compétences, certifications, 6 projets majeurs chiffrés, expériences détaillées. |
| `1763818864167.jfif` | Photo 400×400 | Portrait casque Sogetrel, fond jaune. Usage : hero + avatar. |
| `1761130917719.jfif` | Bannière ~1400×350 | Détourage portrait + accroche « Turning Energy Into Impact, Ideas Into Reality. » + jaune. Usage : direction artistique + visuel hero secondaire. |
| `Zakariya AGRAME LinkedIn (...).lnk` | Raccourci Windows | **Non exploitable** (pas d'accès session LinkedIn). |
| `MISSION BRIEF & PLAN MODE.md` | Brief | Cadrage. |

### 2.2 Matière éditoriale validée (à réutiliser telle quelle)

**Identité & contact**
- Zakariya AGRAME — Lyon / Saint-Chamond (42400), Auvergne-Rhône-Alpes
- `+33 7 80 84 74 75` · `agrame.zakariya.97@gmail.com`
- `linkedin.com/in/zagrame` *(le brief indique `@zagarme` — le CV fait foi : `zagrame`)*
- Permis B & C

**Preuves chiffrées (à afficher en bandeau de preuve)**
- Station **1 000 kW / 1 MW** (Zunder, Genas) — étude d'exécution + suivi complet
- **~120 points de charge** sur **13 sites** (URSSAF AuRA, ~360 k€)
- **2 bornes DC 240 kW + 4 bornes AC 2×22 kW** (station Autel, Chassieu)
- **4 bornes Circontrol 44 kW** + armoire dédiée (XPO Logistics, recharge poids lourds)
- **Transformateur 2 000 kVA**, 2 départs 800 A, 35 m de câble puissance (projet MCS/CCS2)
- Plage maîtrisée : **3,7 kW → 1 MW**
- **Major de promotion** Master 1 & 2 EEEA, mention Très Bien

**Compétences (4 piliers de service)**
1. Dimensionnement & notes de calcul — CANECO-BT, sélectivité, protections, bilans de puissance
2. Conception APS / APD / EXE — AutoCAD, schémas unifilaires, implantation, génie civil
3. Visites techniques (VT) & CRVT — relevés, contraintes de site, levée de réserves
4. Chiffrage, BPU, appels d'offres — marchés publics (DAE Lot 3) & privés, de l'avant-vente à la facturation

**Logiciels & normes** : CANECO-BT, AutoCAD, Dialux EVO, PVSyst, Sunny Design, Praxedo, TIA Portal, Proteus, PSIM, MATLAB/Simulink, Power BI, Python, SQL · NF C 15-100, décret IRVE, marchés publics.

**Certifications** : habilitations BR, BC, B2V, B0/H0(V), B1V · certifications IRVE **P1, P2, P3** (AC & DC forte puissance).

**Parcours** : Sogetrel (stage avr. 2024 → alternance → CDI sept. 2025, Ingénieur d'Études & Responsable Maintenance Rhône-Alpes) · AGRAME FARM (chef de projet, 2020-2023) · Marsa Maroc (PFE) · ENSAM Casablanca (Ingénieur d'État) · Master EEEA Jean Monnet / IUT Roanne · DUT EST Agadir.

### 2.3 Éléments manquants — à combler

| Manque | Impact | Action |
|---|---|---|
| Photos de chantier (armoires IRVE, bornes, postes HT/BT) | Le portfolio repose uniquement sur du texte | **Priorité 1** — récupérer 6 à 10 photos depuis LinkedIn / terrain, anonymiser les plaques et visages, optimiser en AVIF |
| Schémas unifilaires réels (anonymisés) | Crédibilité technique | **Priorité 1** — 1 à 2 extraits nettoyés (noms clients retirés) |
| Captures CRVT / notes de calcul | Preuve de livrable | **Priorité 2** — captures floutées de CANECO-BT |
| Logo Sogetrel sur le casque | Ambiguïté employeur | Retouche : masquage local ou recadrage serré |
| Contenu LinkedIn (posts, recommandations) | Accroches, ton | À récupérer manuellement (session requise) — sinon rédaction à partir du Dossier Technique |
| CV en PDF texte | Accessibilité / ATS | Réexport du CV en PDF texte avant mise en ligne |
| Clé Web3Forms + URL Cal.com | Formulaire non fonctionnel | Placeholders `PUBLIC_WEB3FORMS_KEY` / `PUBLIC_CAL_URL` à remplir avant déploiement |

### 2.4 Décisions à confirmer avant mise en ligne (RGPD / vie privée)

1. **Numéro de téléphone personnel** : recommandation = ne pas l'afficher en clair, proposer le formulaire + email + Cal.com. Si affichage souhaité, l'insérer en texte (pas en image) et l'assumer.
2. **Nom des clients** (Zunder, URSSAF, XPO, Autel, Club Med, TotalEnergies…) : ce sont des références publiques mais sous contrat. Recommandation = nommer les comptes déjà publics, et utiliser « opérateur national », « bailleur public » pour les autres. À valider au cas par cas.
3. **Mention légale** : page `/mentions-legales` avec éditeur (particulier), hébergeur (GitHub Pages / Vercel), absence de cookies analytiques.

---

## 3. DIRECTION ARTISTIQUE

### 3.1 Intention

> **« Un dossier technique qui se lit comme un magazine. »**
> Précision du trait, chiffres qui parlent, aucune décoration gratuite. Le jaune n'est pas une couleur de marque décorative : c'est un **signal** — il désigne une action, une mesure, un point de vigilance. Maximum 10 % de la surface.

### 3.2 Palette (tokens CSS)

| Token | Valeur | Usage |
|---|---|---|
| `--ink` | `#0B0B0C` | Texte principal, fonds sombres |
| `--ink-2` | `#17171A` | Surfaces sombres secondaires |
| `--paper` | `#F4F1EA` | Fond principal (papier chaud, pas blanc clinique) |
| `--surface` | `#FBF9F4` | Cartes sur papier |
| `--yellow` | `#FFC400` | Accent, CTA primaire, marqueurs |
| `--yellow-ink` | `#7A5B00` | Jaune assombri pour texte sur clair (AA) |
| `--steel` | `#5E6369` | Texte secondaire |
| `--line` | `#D9D3C5` | Filets 1 px, grilles |

**Règles de contraste** : jamais de jaune en texte sur papier (échoue AA). Jaune = fond de bouton avec encre noire, ou aplat avec texte encre. Vérification AA obligatoire sur chaque paire.

### 3.3 Typographie

- **Display & UI : `Archivo`** (variable, `@fontsource-variable/archivo`). Graisses 600/700/800, `letter-spacing: -0.03em` sur les titres, `line-height: 0.95–1.05`.
- **Technique & labels : `IBM Plex Mono`** (`@fontsource/ibm-plex-mono`, 400/500). Numérotation `01 / 06`, unités, références normes, eyebrows.
- **Corps de texte : `Archivo` 400/500**, `line-height: 1.6`, mesure max **68 caractères**.
- Échelle fluide (`clamp`) : H1 `clamp(2.5rem, 7vw, 5.5rem)` · H2 `clamp(1.75rem, 3.5vw, 2.75rem)` · H3 `1.25rem` · corps `1.0625rem` · label `0.75rem` + `tracking .12em` + uppercase.
- Auto-hébergement des polices (`@fontsource`) → zéro requête Google, zéro CLS, conformité RGPD.

### 3.4 Grille & rythme

- Conteneur `1240px`, gouttières `24px` (mobile) / `40px` (≥1024px), grille 12 colonnes.
- Rythme vertical sur base **8 px** ; sections `padding-block: clamp(80px, 12vw, 160px)`.
- Filets 1 px `--line` comme séparateurs de sections — pas d'ombres portées, pas de cartes flottantes.
- Rayon de bordure : **2 px maximum** (ou 0). Aucun `rounded-2xl`.

### 3.5 Signature visuelle (les 5 détails qui rendent le site « pro »)

1. **Cadre de plan** : chaque section majeure est bordée de **repères d'angle** (4 équerres 1 px), comme une planche d'AutoCAD.
2. **Numérotation monospace** `01 — EXPERTISE` en marge gauche, alignée sur la grille.
3. **Trame technique** : motif SVG de grille 24 px à 3 % d'opacité sur les blocs sombres uniquement.
4. **Chiffres en très gros** (bandeau de preuve) avec unités en mono plus petites : `120` `points de charge`.
5. **Soulignement jaune au survol** : trait de 2 px qui se déploie de gauche à droite en 180 ms (pas de scale, pas de glow).

### 3.6 Mouvement

- Durées **150–220 ms**, courbe `cubic-bezier(.2,.7,.2,1)`.
- Apparition au scroll : `opacity 0→1` + `translateY(12px)`, décalage 60 ms par élément, `IntersectionObserver`, une seule fois.
- `@media (prefers-reduced-motion: reduce)` → tout en `opacity` seul, durées 0.
- Aucune animation en boucle, aucun parallaxe lourd, aucun curseur custom.

### 3.7 Interdits explicites (`/unslop` appliqué)

Dégradés violet/bleu SaaS · orbes flous · glassmorphism · emojis en guise d'icônes · grilles de 3 cartes arrondies avec ombre · « 🚀 Transformez votre… » · photos stock de poignée de main · illustrations 3D génériques · compteurs animés clignotants · bandeaux « Trusted by » vides · lorem ipsum · badges « 100 % » non prouvés.

### 3.8 Accessibilité (WCAG 2.2 AA)

Focus visible jaune 2 px + offset 2 px sur tous les interactifs · navigation clavier complète · `aria-current` sur l'ancre active · formulaire avec `<label>` réels, `aria-describedby` sur les erreurs, résumé d'erreurs · cibles ≥ 24×24 px · `lang="fr"` · hiérarchie de titres sans saut · texte alternatif descriptif (et `alt=""` pour le décoratif) · pas d'information portée par la seule couleur.

---

## 4. ARCHITECTURE DE L'INFORMATION

**Une page principale** (`/`) en 6 sections + **4 pages d'étude de cas** (`/projets/<slug>/`) + `/mentions-legales`.

| # | Section | Contenu | Objectif |
|---|---|---|---|
| 01 | **Hero** | Eyebrow mono `IRVE · CFO / CFA · AUVERGNE-RHÔNE-ALPES` · H1 · sous-titre preuve · 2 CTA · portrait casque + carte « 1 MW » | Qualifier en 5 s |
| 02 | **Bandeau de preuve** | 4 chiffres : 1 MW · 120+ PdC · 13 sites · P1/P2/P3 | Crédibiliser |
| 03 | **Expertise** | 4 blocs services + logiciels/normes | Comprendre l'offre |
| 04 | **Méthodologie IRVE** | SVG horizontal : CRVT → APS → APD → EXE → Chiffrage/BPU → Chantier → DOE/MES → Maintenance | Prouver la rigueur |
| 05 | **Collaboration B2B & Mentorat** | 3 profils (BE, installateurs, MOE) + volet étudiant | Générer la prise de contact |
| 06 | **Réalisations** | 4 cartes → études de cas | Prouver par l'exemple |
| 07 | **Parcours & crédibilité** | Timeline condensée, formations, téléchargements, LinkedIn | Rassurer |
| 08 | **Contact** | Formulaire qualifié + Cal.com + email | Convertir |

**Études de cas V1** (structure imposée : Contexte · Enjeux techniques · Livrables · Résultats) :
1. `zunder-genas-1mw` — Station 1 MW, étude d'exécution
2. `urssaf-aura-120-pdc` — 120 PdC / 13 sites / ~360 k€
3. `mcs-2000-kva` — Raccordement MCS/CCS2, transfo 2 000 kVA
4. `xpo-circontrol-44kw` — Recharge poids lourds + supervision

### 4.1 Arborescence de fichiers

```
/
├─ astro.config.mjs
├─ package.json
├─ tsconfig.json
├─ .github/workflows/deploy.yml
├─ public/
│  ├─ favicon.svg · apple-touch-icon.png
│  ├─ cv-zakariya-agrame.pdf
│  ├─ dossier-technique-zakariya-agrame.pdf
│  ├─ og-image.png (1200×630)
│  └─ robots.txt
├─ scripts/generate-og.mjs
├─ src/
│  ├─ styles/global.css          # tokens @theme + base + utilities
│  ├─ layouts/Base.astro         # <head> SEO, OG, JSON-LD, skip-link
│  ├─ components/
│  │  ├─ Nav.astro · Footer.astro
│  │  ├─ Section.astro           # cadre + numérotation + eyebrow
│  │  ├─ CtaButton.astro
│  │  ├─ ProofStrip.astro
│  │  ├─ ServiceCard.astro
│  │  ├─ MethodDiagram.astro     # SVG inline
│  │  ├─ ProjectCard.astro
│  │  ├─ Timeline.astro
│  │  └─ ContactForm.astro
│  ├─ content/
│  │  ├─ config.ts               # collection `projets` (zod)
│  │  └─ projets/*.md            # 4 études de cas
│  ├─ pages/
│  │  ├─ index.astro
│  │  ├─ projets/[slug].astro
│  │  └─ mentions-legales.astro
│  └─ assets/portrait-*.{avif,webp,jpg}
└─ STRATEGY_AND_EXECUTION_PLAN.md
```

---

## 5. CONTRAINTES GLOBALES

- **Aucune dépendance payante.** Aucun backend, aucune base de données, aucun cookie analytique par défaut.
- **JS total livré ≤ 20 kB** (gzip). Le seul JS autorisé : reveal au scroll, menu mobile, validation formulaire.
- **Lighthouse cible** : Performance ≥ 95 · Accessibilité ≥ 100 · Best Practices ≥ 95 · SEO ≥ 100 (mobile).
- **LCP < 1,2 s** sur 4G simulée ; **CLS < 0,02** ; images en AVIF avec `width`/`height` explicites.
- **`base` path configurable** : `PUBLIC_BASE_PATH` pour GitHub Pages projet (`/<repo>/`), vide pour Vercel/Cloudflare.
- **Tout texte en français**, tutoiement interdit, vouvoiement professionnel.
- **Aucun chiffre inventé.** Chaque métrique affichée doit être traçable au Dossier Technique ou au CV.
- **Nom de fichier et slugs en ASCII** (pas d'accents dans les URLs).

---

## 6. POINTS DE VIGILANCE (à tester explicitement)

1. **Base path GitHub Pages** — un `/assets/...` absolu casse toutes les images et le CSS en production alors que le build local passe. → Test : `npm run build && npx serve dist -p 4321` en simulant `base=/<repo>/`, vérifier que CSS, polices, images et liens internes se résolvent.
2. **Formulaire sans JavaScript** — si le JS échoue, l'utilisateur doit voir un message d'erreur explicite et un `mailto:` de secours. → Test : désactiver JS, soumettre.
3. **Web3Forms quota / clé absente** — une clé vide renvoie une erreur silencieuse. → Test : build avec `PUBLIC_WEB3FORMS_KEY=""`, vérifier le message d'erreur affiché et l'absence de fuite de la clé.
4. **Contraste jaune** — `#FFC400` en texte sur `#F4F1EA` échoue AA (1,4:1). → Test : audit axe-core + vérification manuelle des 6 paires de la palette.
5. **Images manquantes** — le portrait et la bannière sont les seuls visuels ; sans photos de chantier, la galerie doit dégrader proprement (pas de trous, pas d'images stock). → Test : build sans le dossier `assets/chantier/`, vérifier la mise en page.

---

## 7. EXÉCUTION — TÂCHES SÉQUENTIELLES

### Tâche 0 : Pré-vol dépôt & environnement

**Fichiers :** dépôt, `.gitignore`, `.nvmrc`, `AGENTS.md`, `docs/design/UNSLOP.md`, `docs/decisions/plugins.md`, `docs/context/TOKENS.md`

- [ ] Vérifier `node -v` ≥ 20 et `git --version`
- [ ] Créer `AGENTS.md` (≤ 120 lignes) : décisions verrouillées du §1, palette, typo, interdits du §3.7, règle d'autorisation §10.6. **C'est le seul fichier relu à chaque tâche** — le plan complet n'est lu qu'une fois (§11.2)
- [ ] Créer `docs/design/UNSLOP.md` : les 12 interdits du §3.7, chacun avec son motif de détection grep exact
- [ ] Créer `docs/decisions/plugins.md` : journal des installations (date, plugin, justification, « OUI » de l'utilisateur, réversibilité)
- [ ] Créer `docs/context/TOKENS.md` : tableau vide `tâche | fichiers lus | fichiers écrits | notes`
- [ ] Décider le nom du dépôt GitHub : `agrame-solutions` (site projet, `base=/agrame-solutions/`) ou `<user>.github.io` (racine, `base=/`)
- [ ] `git init` puis `git add . && git commit -m "chore: initial import (sources + brief)"`
- [ ] Créer `.gitignore` (`node_modules/`, `dist/`, `.astro/`, `_extract_*.txt`, `_cv_page_*.png`, `extract.py`, `render.py`)
- [ ] Nettoyer les fichiers temporaires d'extraction (`_extract_*.txt`, `_cv_page_1.png`, `extract.py`, `render.py`)

**Critère de sortie :** dépôt propre, aucun artefact d'extraction versionné.

---

### Tâche 1 : Scaffold Astro + Tailwind 4 + tokens

**Fichiers :** `package.json`, `astro.config.mjs`, `tsconfig.json`, `src/styles/global.css`

**Interfaces — Produit :** variables CSS `--ink`, `--paper`, `--yellow`, `--line`, `--steel`; classes utilitaires `.container`, `.eyebrow`, `.rule`, `.corner-frame`; `siteConfig` exporté depuis `src/config.ts` (`name`, `role`, `email`, `phone`, `linkedin`, `calUrl`, `base`).

- [ ] `npm create astro@latest . -- --template minimal --no-install --typescript strict`
- [ ] `npx astro add tailwind` (Tailwind 4 via `@tailwindcss/vite`) puis `npm i @fontsource-variable/archivo @fontsource/ibm-plex-mono @astrojs/sitemap sharp`
- [ ] `astro.config.mjs` : `output: 'static'`, `site: 'https://<user>.github.io'`, `base: process.env.PUBLIC_BASE_PATH ?? '/'`, `integrations: [sitemap()]`, `vite: { plugins: [tailwindcss()] }`
- [ ] `src/config.ts` : objet `siteConfig` avec les coordonnées du §2.2 et les placeholders `PUBLIC_WEB3FORMS_KEY` / `PUBLIC_CAL_URL`
- [ ] `global.css` : bloc `@theme` avec la palette du §3.2, `@font-face` via `@fontsource`, styles de base (`body` en `--paper`/`--ink`, `font-family: Archivo`), `.container`, `.eyebrow`, `.corner-frame`, focus visible
- [ ] `npm run dev` → vérifier que la page blanche s'affiche avec la bonne police et le fond `#F4F1EA`

**Critère de sortie :** `npm run build` produit `dist/` sans erreur ; la palette est appliquée.

---

### Tâche 2 : Layout de base, SEO et image OpenGraph

**Fichiers :** `src/layouts/Base.astro`, `scripts/generate-og.mjs`, `public/og-image.png`, `public/robots.txt`, `public/favicon.svg`

**Interfaces — Consomme :** `siteConfig` (Tâche 1). **Produit :** `<Base title description ogImage>` avec `<slot />`.

- [ ] `Base.astro` : `<html lang="fr">`, `<title>`, `meta description`, canonical, `og:title`/`og:description`/`og:image`/`og:type`/`og:locale=fr_FR`, `twitter:card=summary_large_image`, `theme-color #0B0B0C`, `link rel=icon`, `link rel=preload` sur la police display, skip-link
- [ ] JSON-LD `Person` (name, jobTitle, sameAs LinkedIn, address Saint-Chamond, knowsAbout IRVE/CFO/CFA) + `ProfessionalService`
- [ ] `favicon.svg` : monogramme `ZA` en encre sur carré jaune, coins à 2 px
- [ ] `scripts/generate-og.mjs` : SVG 1200×630 (fond `--ink`, `ZA` jaune, titre « Ingénierie IRVE & Études Électriques », nom, filet) rastérisé avec `sharp` → `public/og-image.png`
- [ ] `robots.txt` : `User-agent: *` / `Allow: /` + `Sitemap: <site>/sitemap-index.xml`
- [ ] `npm run build` puis vérifier `dist/og-image.png` (1200×630) et les balises dans `dist/index.html`

**Critère de sortie :** aperçu de partage correct simulé (coller l'URL dans LinkedIn Post Inspector après déploiement).

---

### Tâche 3 : Navigation, Hero et bandeau de preuve

**Fichiers :** `src/components/Nav.astro`, `src/components/CtaButton.astro`, `src/components/ProofStrip.astro`, `src/pages/index.astro`, `src/assets/portrait-*`

**Interfaces — Produit :** `CtaButton` avec props `{ href, variant: 'primary' | 'ghost', label }`.

- [ ] Traiter le portrait : recadrer serré, masquer le logo Sogetrel (retouche locale), exporter en `portrait-640.avif` / `portrait-960.avif` / `portrait.jpg` (fallback)
- [ ] `Nav.astro` : barre fixe fine, logo texte `AGRAME` + `/ SOLUTIONS` en mono, 5 ancres, CTA jaune « Confier une étude », menu mobile plein écran (details/summary ou 15 lignes de JS max)
- [ ] Hero : eyebrow mono, H1 « **L'ingénierie IRVE, du schéma unifilaire à la mise en service.** », sous-titre avec 1 MW / 120 PdC / P1-P2-P3, CTA primaire « Confier une étude » + secondaire « Voir les réalisations », portrait en `astro:assets` avec `loading="eager"`, `fetchpriority="high"`, `width`/`height`
- [ ] `ProofStrip.astro` : 4 chiffres en Archivo 800 (`clamp(2.5rem,6vw,4.5rem)`) + unités en mono, séparés par filets 1 px, fond `--ink` + trame technique 3 %
- [ ] Vérifier le rendu à 360 px, 768 px, 1440 px

**Critère de sortie :** hero lisible en 3 s, aucune image déformée, aucun défilement horizontal à 360 px.

---

### Tâche 4 : Expertise & Méthodologie IRVE (SVG)

**Fichiers :** `src/components/Section.astro`, `src/components/ServiceCard.astro`, `src/components/MethodDiagram.astro`

- [ ] `Section.astro` : props `{ index: '01', title, eyebrow? }`, rendu du cadre à repères d'angle + numérotation mono en marge
- [ ] `ServiceCard.astro` : 4 blocs (Dimensionnement · Conception APS/APD/EXE · VT/CRVT · Chiffrage/BPU/AO), icône **SVG 1,5 px stroke** dessinée à la main (pas de librairie), liste de livrables concrets, filet supérieur qui devient jaune au survol
- [ ] Bloc « Logiciels & normes » en mono, 2 colonnes, séparateurs verticaux 1 px
- [ ] `MethodDiagram.astro` : SVG inline `viewBox="0 0 1120 220"`, 8 nœuds numérotés, ligne horizontale 1 px, nœud actif en jaune, `<title>` + `role="img"` + `aria-label` ; en mobile, bascule en liste verticale via `flex`/`grid` (le SVG reste en `aria-hidden` si la liste porte le sens)
- [ ] **Vérification Firecrawl (≤ 3 requêtes)** : confirmer les plages de puissance et connecteurs des gammes citées (Alpitronic HYC, Schneider EVlink Pro AC, Circontrol) via les fiches constructeur. Consigner la source en commentaire Markdown sous chaque chiffre concerné. Ne jamais publier un chiffre fabricant non vérifié
- [ ] Vérifier le contraste du texte dans les nœuds et la lisibilité à 320 px

**Critère de sortie :** le schéma est compris sans légende externe ; aucun texte SVG < 11 px.

---

### Tâche 5 : Études de cas (content collection)

**Fichiers :** `src/content/config.ts`, `src/content/projets/*.md` (×4), `src/components/ProjectCard.astro`, `src/pages/projets/[slug].astro`

**Interfaces — Produit :** collection `projets` avec frontmatter `{ title, client, annee, puissance, typologie, resume, metrics: {label,value}[], ordre }`.

- [ ] `config.ts` : schéma zod strict (build en échec si un champ manque)
- [ ] Rédiger les 4 fichiers Markdown avec la structure Contexte / Enjeux techniques / Livrables / Résultats — **uniquement** des faits du Dossier Technique
- [ ] `ProjectCard.astro` : numéro mono, client, puissance, 2 métriques, flèche en trait 1 px ; lien vers `/projets/<slug>/`
- [ ] `[slug].astro` : `getStaticPaths()`, fil d'Ariane, en-tête avec métriques, corps Markdown stylé, navigation précédent/suivant, CTA de fin
- [ ] `npm run build` → vérifier la génération des 4 routes dans `dist/projets/`

**Critère de sortie :** 4 pages accessibles, aucun chiffre non sourcé, fil d'Ariane fonctionnel.

---

### Tâche 6 : Collaboration B2B, Mentorat, Parcours

**Fichiers :** `src/components/Timeline.astro`, sections dans `index.astro`

- [ ] Bloc « Collaborer » : 3 colonnes (Bureaux d'études · Installateurs IRVE · Maîtrise d'œuvre) avec le bénéfice concret en une phrase et un CTA par colonne
- [ ] Bloc « Mentorat » : encadré distinct (fond `--surface`, filet jaune gauche 3 px), 3 puces (méthodologie d'étude, préparation entretiens, relecture de livrables)
- [ ] `Timeline.astro` : 5 entrées condensées (Sogetrel 2024-… · Master EEEA · ENSAM · AGRAME FARM · DUT), année en mono, filet vertical 1 px
- [ ] Bloc téléchargements : `CV (PDF)` + `Dossier technique (PDF)` avec `download` et poids affiché
- [ ] Copier `CV - Zakariya AGRAME (Oct-2026).pdf` → `public/cv-zakariya-agrame.pdf` (réexport texte si possible) et le Dossier Technique → `public/dossier-technique-zakariya-agrame.pdf`

**Critère de sortie :** les deux PDF se téléchargent depuis le site déployé ; poids < 2 Mo chacun.

---

### Tâche 7 : Contact, formulaire et prise de rendez-vous

**Fichiers :** `src/components/ContactForm.astro`, section contact dans `index.astro`

- [ ] Champs : `name` (requis), `email` (requis, type=email), `organisation`, `besoin` (`<select>` : Étude IRVE / Sous-traitance / Appel d'offres / Mentorat / Autre), `message` (requis, min 20 car.), `consent` (case RGPD), honeypot `botcheck` masqué
- [ ] `action="https://api.web3forms.com/submit"` + `access_key` depuis `import.meta.env.PUBLIC_WEB3FORMS_KEY`, `subject` préfixé `[agrame-solutions]`
- [ ] Validation client en JS progressif : messages d'erreur sous chaque champ, `aria-invalid`, `aria-describedby`, résumé d'erreurs en haut ; **sans JS**, le formulaire reste soumis nativement
- [ ] Fallback visible si la clé est vide : encart « Formulaire en cours de configuration — écrivez à agrame.zakariya.97@gmail.com »
- [ ] Bloc RDV : bouton « Réserver un créneau » → `siteConfig.calUrl` (`target="_blank" rel="noopener"`), mention « 20 min · visio »
- [ ] Après envoi : redirection vers `/merci` ou message inline de confirmation (pas de rechargement vide)

**Critère de sortie :** soumission de test reçue sur l'email cible ; message d'erreur correct avec clé vide ; parcours clavier complet.

---

### Tâche 8 : Passe de finition (responsive, mouvement, a11y)

- [ ] Reveal au scroll via `IntersectionObserver` (≈ 15 lignes, `prefers-reduced-motion` respecté)
- [ ] Soulignement jaune au survol des liens (pseudo-élément, `transform: scaleX`)
- [ ] Audit des 6 paires de contraste ; corriger tout < 4,5:1 (texte courant) / < 3:1 (grand texte)
- [ ] Test clavier : Tab sur toute la page, focus toujours visible, ordre logique, `Esc` ferme le menu mobile
- [ ] Test à 360 / 390 / 768 / 1024 / 1440 / 1920 px ; aucun débordement horizontal (`overflow-x: clip` sur `body` en dernier recours)
- [ ] `prefers-reduced-motion` et `prefers-contrast: more` vérifiés
- [ ] `npm run build` + `npx serve dist` → parcours complet à la main

**Critère de sortie :** Lighthouse Accessibilité = 100, aucun focus perdu.

---

### Tâche 9 : Vérification de build et performance

- [ ] `npm run build` sans warning bloquant ; noter la taille de `dist/`
- [ ] Vérifier le poids JS total livré ≤ 20 kB gzip (`Get-ChildItem dist -Recurse -Include *.js` puis somme gzip)
- [ ] Lighthouse mobile (mode navigation privée) : Perf ≥ 95, A11y 100, BP ≥ 95, SEO 100
- [ ] Vérifier les images : format AVIF servi, `width`/`height` présents, aucun CLS
- [ ] Vérifier `sitemap-index.xml`, `robots.txt`, `og-image.png` accessibles dans `dist/`
- [ ] **Test base path** : `PUBLIC_BASE_PATH=/agrame-solutions/ npm run build` puis servir sous ce préfixe et vérifier CSS/polices/images/liens

**Critère de sortie :** rapport Lighthouse capturé et archivé dans `docs/qa/`.

---

### Tâche 10 : Déploiement GitHub Pages + lien public

**Fichiers :** `.github/workflows/deploy.yml`

```yaml
name: Deploy to GitHub Pages
on:
  push:
    branches: [main]
  workflow_dispatch:
permissions:
  contents: read
  pages: write
  id-token: write
concurrency:
  group: pages
  cancel-in-progress: true
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: withastro/action@v3
        with:
          path: .
  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

- [ ] `git push origin main`
- [ ] GitHub → Settings → Pages → Source = **GitHub Actions**
- [ ] Ajouter les secrets/variables : `PUBLIC_WEB3FORMS_KEY`, `PUBLIC_CAL_URL`, `PUBLIC_BASE_PATH`
- [ ] Attendre le run vert, récupérer l'URL publique `https://<user>.github.io/<repo>/`
- [ ] Vérifier en production : images, polices, formulaire, PDF, 4 études de cas, OG (LinkedIn Post Inspector), mobile réel
- [ ] Fallback documenté : import du dépôt sur Vercel (framework Astro, build `npm run build`, output `dist`) → `base` vide

**Critère de sortie :** lien public fonctionnel, partageable, vérifié sur un appareil tiers.

---

## 8. CE QUI RESTE À TA MAIN

1. **Clé Web3Forms** (gratuite, 2 min) et **URL Cal.com**.
2. **Photos de chantier** (6 à 10) + 1 à 2 schémas unifilaires anonymisés → sans eux, le portfolio reste textuel.
3. **Validation des noms de clients** (§2.4).
4. **Décision téléphone** en clair ou non.
5. **Nom du dépôt GitHub** (impacte le `base` path).

---

## 9. APRÈS LA V1 (hors périmètre)

Blog technique (NF C 15-100, décret IRVE) · calculateur de dimensionnement IRVE · version anglaise · formulaire de qualification multi-étapes · analytics respectueux (Plausible self-host) · domaine personnalisé (`agrame-solutions.fr`).

---

## 10. CAPACITÉS, SKILLS & PLUGINS

### 10.1 Registre d'état vérifié (22/11/2026)

| Capacité | Statut | Base de la vérification |
|---|---|---|
| `appelet-design` | ❌ **absent** | absent de la liste des skills invocables ; absent de `~/.config/opencode/skills` |
| `/unslop` | ❌ **absent** (ni skill, ni commande, ni règle) | idem |
| **Firecrawl MCP** | ✅ **disponible** | serveur `firecrawl` déclaré dans `~/.config/opencode/opencode.json` (remote OAuth) ; outils exposés dans la session |
| `ponytail` | ❌ **absent — fonction inconnue** | idem ; aucune description disponible localement |
| `graphify` | ❌ **absent** | idem |
| `impeccable` · `auteur` · `design-md-skill` · `frontend-design-direction` · `design-motion-principles` · `make-interfaces-feel-better` · `accessibility` | ✅ **disponibles** | présents dans la liste des skills invocables |

**Conséquence assumée :** je ne déclarerai jamais avoir « chargé `appelet-design` ». Les exigences sont traduites en artefacts versionnés, auditables et reproductibles.

### 10.2 Chaîne design de substitution (S3.1)

Ordre d'exécution, non interchangeable :

1. **`auteur`** — direction artistique et génération des sections ; impose la cohérence visuelle et embarque un linter anti-slop exécutable.
2. **`design-md-skill`** — production de `docs/design/DESIGN.md` : tokens, échelle typo, états composants, règles d'élévation. Source de vérité unique pour le CSS.
3. **`frontend-design-direction`** — arbitrage de la hiérarchie éditoriale et du ton visuel.
4. **`design-motion-principles`** + **`make-interfaces-feel-better`** — micro-interactions, espacements optiques, détails de finition.
5. **`impeccable`** — audit final (hiérarchie, densité, cohérence, états) avant la Tâche 8.
6. **`accessibility`** — passe WCAG 2.2 AA, intégrée à la Tâche 8.

**Livrable :** `docs/design/DESIGN.md`, versionné, qui doit permettre de reconstruire le site sans relire ce plan.

**Si tu veux `appelet-design` malgré tout :** dis-le explicitement, j'affiche la commande d'installation exacte, sa provenance et sa licence **avant** toute exécution (§10.6).

### 10.3 Protocole `/unslop` encodé (S3.2)

`/unslop` n'existe pas ici. Plutôt que de prétendre l'appliquer, il devient **trois artefacts vérifiables** :

1. **`docs/design/UNSLOP.md`** — les 12 interdits du §3.7, chacun avec son motif de détection :

| Interdit | Motif grep |
|---|---|
| Dégradés SaaS | `bg-gradient-to-\|linear-gradient(.*(purple\|violet\|indigo))` |
| Orbes flous | `blur-[3-9][0-9]px\|backdrop-blur` |
| Formes trop arrondies | `rounded-(2xl\|3xl\|full)` sur des cartes |
| Ombres lourdes | `shadow-(xl\|2xl)` |
| Emojis en icônes | `[\x{1F300}-\x{1FAFF}]` dans les `.astro` |
| « 3 cartes » génériques | revue manuelle : 3 blocs identiques sans hiérarchie |
| `div` superflues | `div > div > div` sur 3 niveaux sans rôle sémantique |
| Lorem ipsum | `lorem ipsum` |
| Chiffres non sourcés | tout chiffre du site sans entrée au §2.2 |
| Curseur custom | `cursor:` hors `pointer`/`not-allowed` |
| Animation en boucle | `infinite` |
| Texte jaune sur papier | paire `#FFC400` sur `#F4F1EA` |

2. **Checklist QA** — intégrée à la Tâche 8, cochée un par un.
3. **Garde-fou CI** — un job `unslop` dans le workflow qui échoue si un motif de la colonne droite apparaît dans `src/`.

**Règle sémantique HTML (exigence « pas de `div` superflues ») :** un `<section>` par section, `<article>` par étude de cas, `<nav>`/`<header>`/`<footer>`/`<main>` uniques, `<ul>/<li>` pour les listes, `<dl>` pour les paires label/valeur. Une `div` n'est autorisée que comme conteneur de style sans équivalent sémantique — et jamais pour envelopper un seul enfant.

### 10.4 Firecrawl MCP (S3.3)

**Disponible et activé.** Périmètre strict — il sert à **vérifier des faits techniques**, jamais à produire du contenu marketing.

| Usage | Requête type | Sortie attendue |
|---|---|---|
| Plages de puissance réelles | fiche Alpitronic HYC150 / HYC400 | puissance par sortie, nombre de points, connecteurs |
| Conformité connectique | fiche Schneider EVlink Pro AC / Circontrol | type de prise, mode de charge, protections |
| Norme & décret | texte décret IRVE / NF C 15-100 | formulation exacte citée sur le site |

**Protocole :**
- Budget : **≤ 12 requêtes** sur toute la V1, ≤ 3 par tâche concernée.
- Chaque fait vérifié est consigné en commentaire Markdown sous le chiffre concerné : `<!-- source: <url> — consulté 2026-11-22 -->`.
- Un chiffre fabricant non vérifié **ne sort pas**. En cas de doute, formulation générique (« jusqu'à 400 kW ») plutôt qu'une valeur inventée.
- Aucune donnée personnelle envoyée à Firecrawl.

### 10.5 `graphify` et `ponytail` (S3.4)

**`graphify` — remplacé, sans installation.** Les schémas sont produits en SVG inline dans `MethodDiagram.astro` : `viewBox` fixe, < 4 kB, `role="img"` + `<title>`, couleurs en tokens CSS, versionnable en Git, aucun JS. Un plugin de génération de graphes aurait ajouté une dépendance, un bundle et une sortie non maîtrisée pour un besoin de 8 nœuds.

**`ponytail` — bloqué, faute d'information.** Je n'ai ni description, ni dépôt, ni licence. Par application de la règle §10.6, **aucune installation**. Pour le débloquer il me faut : ce que fait le plugin, son dépôt d'origine, et ce qu'il apporte que les skills actuels ne couvrent pas. Si la réponse est « je ne sais pas », la décision par défaut est de s'en passer.

### 10.6 Règle d'autorisation dynamique (S3.5) — verrou

**Aucune installation de plugin, skill, MCP ou paquet inconnu sans ton « OUI » explicite.**

Protocole en 3 temps, obligatoire :

1. **Proposition** — j'affiche : nom exact, commande exacte, source (dépôt/registre), licence, taille, ce que ça remplace, comment on le désinstalle.
2. **Attente** — je ne fais rien tant que tu n'as pas répondu « OUI » (ou « non »). Un « ok » ambigu ne vaut pas autorisation d'installation.
3. **Journalisation** — après exécution, entrée dans `docs/decisions/plugins.md` : date, plugin, version, justification, décision, procédure de retrait.

**Exceptions explicites (déjà autorisées par ce plan, car nécessaires au build) :** les dépendances listées en Tâche 1 (`astro`, `tailwindcss`, `@astrojs/sitemap`, `sharp`, `@fontsource/*`). Toute dépendance hors de cette liste repasse par le protocole.

---

## 11. RÈGLES DE TOKENS & CACHE

### 11.1 Contexte modulaire — budget par tâche (S4.1)

Chaque tâche a une liste fermée de fichiers. **Tout fichier hors liste n'est pas lu.**

| Tâche | Fichiers lus | Fichiers écrits |
|---|---|---|
| 1 — Scaffold | `AGENTS.md`, `package.json` | `astro.config.mjs`, `src/config.ts`, `src/styles/global.css` |
| 2 — Layout/SEO | `AGENTS.md`, `src/config.ts` | `Base.astro`, `scripts/generate-og.mjs`, `robots.txt`, `favicon.svg` |
| 3 — Hero | `AGENTS.md`, `global.css`, `config.ts` | `Nav.astro`, `CtaButton.astro`, `ProofStrip.astro`, `index.astro` |
| 4 — Expertise/Schéma | `AGENTS.md`, `global.css` | `Section.astro`, `ServiceCard.astro`, `MethodDiagram.astro` |
| 5 — Études de cas | `AGENTS.md`, `config.ts`, `ProjectCard.astro` | `content/config.ts`, 4 × `.md`, `[slug].astro` |
| 6 — Collab/Parcours | `AGENTS.md`, `global.css` | `Timeline.astro`, sections `index.astro` |
| 7 — Contact | `AGENTS.md`, `config.ts` | `ContactForm.astro`, section `index.astro` |
| 8 — Finition | `global.css`, tous les `.astro` | corrections ciblées |
| 9 — Vérif | `dist/` uniquement | `docs/qa/` |
| 10 — Deploy | `astro.config.mjs` | `.github/workflows/deploy.yml` |

**Règles de lecture, non négociables :**
- **`grep` avant `read`.** Jamais de lecture d'un fichier « pour voir ».
- **Une lecture par fichier et par session.** Le contenu utile est recopié dans `docs/context/` si le fichier dépasse 200 lignes.
- **PDF : extraction page par page, jamais le dump complet.** Les 2 PDF sont déjà extraits ; les faits sont au §2.2 du plan. Aucune re-extraction.
- **Pas de parcours récursif** du disque ou du dossier home (une commande `-Recurse` sur `~/.claude` a déjà dépassé 3 min sans résultat — coût inutile).
- **`AGENTS.md` remplace la relecture du plan.** Le plan est lu une fois, `AGENTS.md` à chaque tâche.

### 11.2 Cache & réutilisation (S4.2)

| Mécanisme | Application concrète |
|---|---|
| Composants réutilisés | `Section`, `CtaButton`, `ProjectCard`, `ServiceCard` — une seule implémentation, zéro duplication entre sections |
| Cache de build | `.astro/` et `node_modules/.vite` **conservés** entre les tâches ; aucun `rm -rf` |
| Images | Sharp une seule fois par asset, sorties AVIF/WebP versionnées dans `src/assets` — jamais retraitées |
| Ordre stable des fichiers | `AGENTS.md` → tokens → composants → pages : ordre constant, favorable au cache de prompt |
| Édition ciblée | `edit` sur le bloc concerné, jamais `write` d'un fichier déjà validé |
| Skills réutilisés | La chaîne `auteur` → `impeccable` → `accessibility` tourne **une fois** en Tâche 8, pas à chaque composant |
| Firecrawl | Budget partagé de 12 requêtes, résultats consignés en commentaire → aucune requête répétée |

### 11.3 Mesure

À la fin de chaque tâche, une ligne dans `docs/context/TOKENS.md` : `tâche | fichiers lus | fichiers écrits | requêtes Firecrawl | note`. Toute tâche qui dépasse 8 fichiers lus est un signal de dérive à corriger avant de continuer.

---

## 12. CONFIRMATIONS ATTENDUES DE TA PART

| # | Sujet | Sans réponse, je fais quoi |
|---|---|---|
| 1 | Nom définitif du fichier de plan (`(Version 1)` est occupé par ton brief) | Je garde `(Version 2)` |
| 2 | `appelet-design` : installer ou rester sur les équivalents ? | Équivalents (§10.2) |
| 3 | `ponytail` : que fait-il ? dépôt ? | Je m'en passe |
| 4 | `graphify` : installer ou SVG sur mesure ? | SVG sur mesure (§10.5) |

