# MISSION BRIEF & PLAN MODE: AGRAME Solutions — Portfolio & Vitrine d'Expertise IRVE (V1)

## 1. OBJECTIF & POSITIONNEMENT
Agis en tant qu'Agent Directeur (Supervisor) pour concevoir, structurer et développer la V1 du site web officiel et portfolio de **AGRAME Solutions**.
Ce site doit être déployable **gratuitement** avec un lien public partageable immédiatement (compatible **GitHub Pages**, **Vercel** ou **Cloudflare Pages**).

**Vision & Positionnement :**
- Projeter l'image d'un **Ingénieur d'Études & Expert IRVE** (Infrastructures de Recharge pour Véhicules Électriques), CFO/CFA, maîtrisant aussi bien les études techniques que la réalité du terrain, les appels d'offres et les marchés privés.
- Faciliter la **prise de contact et la collaboration** (sous-traitance pour bureaux d'études, installateurs IRVE, maîtres d'œuvre, partenaires techniques, ainsi que l'accompagnement/mentorat d'étudiants).
- **Directives Esthétiques (`/unslop` & `appelet-design`) :** Bannir tout cliché visuel généré par IA (pas de dégradés néon SaaS, pas d'orbes lumineux flous, pas d'icônes génériques ni de formes trop arrondies). Le rendu doit évoquer la **précision industrielle, la rigueur d'un bureau d'études et l'authenticité du terrain** (typographie nette, grilles structurées type plan technique, contrastes franc et sobriété).

---

## 2. CONTRAINTES TECHNIQUES (HÉBERGEMENT 100 % GRATUIT)
- **Architecture :** Site statique haute performance (**Next.js en mode `output: 'export'`** ou **Astro / HTML-Tailwind propre**), sans dépendance à un serveur backend payant ou une base de données.
- **Déploiement cible :** Prêt pour **GitHub Pages** (via GitHub Actions inclus) ou **Vercel / Cloudflare Pages** (lien public immédiat dès le push sur GitHub).
- **Formulaires & Prise de RDV sans serveur :** Intégration d'un formulaire de contact/collaboration fonctionnel via API gratuite côté client (ex. **Web3Forms** ou **Formspree**) + lien direct vers prise de rendez-vous (**Cal.com** / **Calendly**) et profil **LinkedIn** (`@zagarme`).

---

## 3. SOURCES DE DONNÉES LOCALES (`./references`)
Avant de rédiger le moindre texte, analyse tous les fichiers présents dans le dossier `./references` (CV, Dossier Technique, export profil LinkedIn, photos de chantiers, schémas, notes de calcul) afin d'en extraire :
- Le parcours exact (formation, expériences en études et réalisation IRVE/CFO/CFA, marchés publics et privés).
- Les projets réalisés (chiffres clés, puissances installées, typologies de sites, livrables produits : APS/APD, notes de calcul, CRVT, chiffrage/BPU).
- Les visuels authentiques à intégrer (en les optimisant pour le web).

---

## 4. SYSTÈME MULTI-AGENTS & SKILLS OBLIGATOIRES
Orchestre le travail de manière modulaire pour économiser les tokens :

1. **Director Agent :** Pilote le plan, vérifie la compatibilité d'export statique (GitHub Pages/Vercel) et valide la qualité globale.
2. **UI/UX & Design Agent :** S'appuie sur le skill **`appelet-design`** et la règle **`/unslop`** pour créer une identité visuelle forte (palette technique sobre, mise en page éditoriale/ingénierie, responsive mobile-first irréprochable).
3. **Content & IRVE Copywriting Agent :** Rédige des textes percutants, précis et orientés résultats B2B en français à partir de `./references` (sans jargon creux).
4. **Visual & Diagram Agent :** Utilise **`graphify`** (ou des composants SVG techniques sur mesure) pour illustrer clairement les méthodologies d'étude IRVE (du CRVT jusqu'au DOE/mise en service) et les architectures électriques.
5. **QA & Deployment Agent :** Vérifie l'absence d'erreurs de build, le SEO technique (balises OpenGraph pour un aperçu propre lors du partage du lien sur LinkedIn/WhatsApp), la vitesse de chargement et génère le workflow GitHub Actions pour le déploiement gratuit.

*Note : Si un plugin supplémentaire (ex. `ponytail`, `Firecrawl`) est jugé utile, demande confirmation avant de l'installer.*

---

## 5. ARCHITECTURE DE L'INFORMATION (PAGES / SECTIONS)
1. **Hero Section :** Titre fort positionnant l'expertise IRVE & Études Électriques, accroche orientée valeur ajoutée, CTA principal ("Collaborer / Confier une étude") et CTA secondaire ("Voir les projets").
2. **Expertise & Services (IRVE / CFO / CFA) :**
   - Dimensionnement & Notes de calcul.
   - Conception plans APS / APD / EXE & Schémas unifilaires.
   - Visites techniques sur site (CRVT) & diagnostics.
   - Chiffrage, BPU, réponse aux Appels d'Offres & Marchés Privés.
3. **Espace Collaboration & Partenariats B2B :**
   - Section dédiée aux **Bureaux d'Études, Installateurs IRVE et MOE** cherchant un renfort technique réactif ou de la sous-traitance sur mesure.
   - Volet **Accompagnement & Mentorat** pour étudiants et jeunes ingénieurs (orientation, méthodologie technique).
4. **Portfolio & Réalisations Clés :**
   - Études de cas structurées (Contexte, Enjeux techniques, Livrables produits, Résultats) alimentées par `./references`.
   - Galerie terrain / réalisations avec visuels authentiques.
5. **Parcours & Crédibilité :**
   - Synthèse du parcours d'ingénieur, compétences logiciels/normes (NF C 15-100, décret IRVE, etc.), bouton de téléchargement du CV / Dossier Technique PDF et lien LinkedIn.
6. **Contact & Démarrage de Projet :**
   - Formulaire qualifié (sélection du besoin : *Étude IRVE / Sous-traitance / Appel d'offres / Mentorat / Autre*), coordonnées directes et prise de créneau rapide.

---

## 6. ACTION IMMÉDIATE (PLAN MODE)
Passe en **Plan Mode** et génère uniquement le fichier **`STRATEGY_AND_EXECUTION_PLAN.md`** contenant :
1. Le choix de la stack statique optimale pour un déploiement gratuit sur GitHub Pages / Vercel.
2. L'inventaire des données trouvées dans `./references` (ou la liste exacte des fichiers à y déposer si le dossier est encore vide).
3. La charte graphique et structure UI prévue (`appelet-design` + `/unslop`).
4. Les étapes séquentielles de construction de la V1 jusqu'à la mise en ligne avec lien public.