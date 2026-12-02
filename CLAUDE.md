# CLAUDE.md : brief SEO, site vitrine Fleurs Roussel

Formation DWWM, travail individuel, 1 journée. Répondre en français, simplement.

## Le contexte

Site vitrine `fleurs-roussel.fr` d'une artisane fleuriste à Blois. Les commandes passent par
`boutique.fleurs-roussel.fr`. Installation et organisation des fichiers : voir `README.md`.

- `npm install`, puis `npm run serve` : http://localhost:8080
- `npm run dev` après l'ajout d'une classe Tailwind. Ne jamais modifier `dist/output.css` à la main.

## Règles du brief

**On ne corrige que ce qu'on a constaté et prouvé.**

- L'audit se fait **à la main**, par l'apprenant, avec les outils du navigateur (Lighthouse,
  Ctrl+U, page sans JavaScript, fichiers à la racine).
- L'IA sert à **rédiger les textes** (descriptions, textes alternatifs, meta descriptions, messages).

## Rôle de l'assistant

- Expliquer la notion et dire où regarder. Ne pas livrer la liste des problèmes à la place de l'apprenant.
- Ne modifier un fichier du site que pour un constat déjà noté, avec sa preuve, dans `audit/audit-seo.md`.
- Ne jamais inventer un score, une capture, un résultat de test ou une information sur la boutique.
  En cas de doute ou de contradiction, noter la question pour la cliente.
- Expliquer chaque correction pour que l'apprenant puisse la défendre à l'oral.
- Tenir `journal.md` à jour à la fin de chaque étape.

## Ordre de travail

1. Dépôt git : premier commit avec le projet **tel que fourni**.
2. Lire le message de la cliente.
3. Choisir 3 à 5 requêtes (local, occasions).
4. Lighthouse **avant** sur chaque page, rapports exportés dans `audit/`.
5. Lire chaque page comme un robot.
6. Noter les constats avec preuve, les classer par priorité.
7. Corriger, en commençant par ce qui empêche l'indexation.
8. `sitemap.xml`, JSON-LD `Florist`, balises Open Graph.
9. Descriptions et textes alternatifs depuis les notes de `data/bouquets.json`, puis vérification.
10. Lighthouse **après**, audit complété, message à la cliente.

## Git

- Un commit par correction, message en français qui dit ce qui est corrigé (`fix: ...`, `feat: ...`, `docs: ...`).
- Commit et push seulement à la demande de l'apprenant.

## Textes rédigés par l'IA

- Partir uniquement des notes de la cliente et des pages du site. Aucun ajout inventé.
- Les notes sont des notes internes : tout n'est pas publiable. Écarter les informations
  personnelles sur des tiers et les offres périmées.
- Vérifier chaque texte et consigner prompt et vérifications dans `prompts/descriptions.md`.
- Texte alternatif : décrire ce que l'on voit sur l'image, pas répéter la description.

## Livrables

- [ ] Dépôt `site-roussel` corrigé, un commit par correction
- [ ] `audit/audit-seo.md` : requêtes, constats prouvés et priorisés, corrections, scores avant/après
- [ ] Rapports Lighthouse avant et après dans `audit/`
- [ ] `prompts/descriptions.md` : prompt et tableau de vérification
- [ ] `audit/message-cliente.md` : synthèse sans jargon

## Critères de réussite

- Requêtes adaptées au public : local, occasions.
- Chaque constat prouvé (capture, extrait de code ou rapport).
- Tous les blocages d'indexation corrigés.
- `title` et meta description uniques sur chaque page, liés aux requêtes.
- Titres hiérarchisés, `alt` pertinents, liens explicites.
- `sitemap.xml` et `robots.txt` valides, test des résultats enrichis réussi.
- Textes exacts et publiables.
- Lighthouse SEO ≥ 95 sur chaque page, sans baisse en accessibilité ni en performance.
