# Journal de bord : brief SEO Fleurs Roussel

Pour chaque étape : ce que j'ai fait, ce que j'ai compris, ce qui m'a bloqué, ce que l'IA a fait.

## 2026-12-02

### Mise en place

- **Fait :** lecture du brief avec l'assistant (Claude).
- **IA :** création de `CLAUDE.md`, de ce journal et du squelette `audit/audit-seo.md`.
  L'assistant a lu les fichiers du site ; aucun n'a été modifié.
- **Compris :**
- **Bloqué :** rien. Les deux PDF (message de la cliente, mémo des balises) sont arrivés, rangés hors du dépôt.
- **Git :** à ma demande, l'assistant a créé le dépôt, fait les deux premiers commits et poussé sur GitHub.
- **Prochaine étape :** lancement du site, lecture du message de la cliente, choix des requêtes.

### Requêtes visées

- **Fait :** 5 requêtes choisies et notées dans `audit/audit-seo.md`. `npm install` avait échoué
  parce que je l'avais lancé dans `brief SEO` au lieu de `site-roussel`.
- **IA :** un exemple, des critiques sur mes propositions, une reformulation des lignes, puis le report dans l'audit.
- **Compris :**
- **Prochaine étape :** mesures Lighthouse « avant » sur les six pages.

### Mesures « avant » et premiers constats

- **Fait :** six rapports Lighthouse exportés dans `audit/lighthouse-avant/`. Sur l'accueil, lecture du
  rapport, de `robots.txt` et du code source.
- **IA :** explications (export, indexation, `canonical`, `alt`), renommage de deux rapports, report des
  scores et des constats 1 à 4, rangement de deux captures. Commit et push à ma demande.
- **Compris :**
- **Bloqué :** l'export HTML du rapport et l'attribut `alt` m'ont demandé des explications.
- **Prochaine étape :** terminer l'inspection de l'accueil, puis les cinq autres pages.

### Titre et description de l'accueil

- **Fait :** constat 5. Textes retenus, à appliquer à l'étape des corrections :
  - `title` : Fleuriste à Blois | Fleurs Roussel
  - `description` : Artisan fleuriste à Blois depuis 1998 : bouquets de saison pour mariage, anniversaire ou deuil, livraison à Blois et environs, ateliers floraux.
- **IA :** à partir de mon brouillon, version courte de la description. Deux erreurs relevées dans mon texte
  (1988 au lieu de 1998 ; « premier samedi du mois » alors que le site dit « un samedi par mois »).
- **Compris :**

### Structure et liens de l'accueil

- **Fait :** constats 6 à 8. Corrections prévues :
  - ligne 22 : `h1` remplacé par `p` ; ligne 44 : reste le seul `h1` ; ligne 61 : `h2`
  - ligne 125 : « les zones et tarifs de livraison » ; ligne 148 : « Réservez votre place à l'atelier floral »
- **IA :** explication de la hiérarchie des titres et des liens explicites (exemple sur « cliquez ici »),
  reformulation de ma proposition de lien, report des constats.
- **Compris :**

### Image et informations de la boutique

- **Fait :** constats 9 (image de 4 Mo, 4000 × 4000 px) et 10 (téléphone). Le bon numéro est celui de la
  signature du message de la cliente : 02 54 00 00 00.
- **IA :** mesure des dimensions de l'image, recherche de tous les liens téléphone, lecture du message pour
  confirmer le numéro, report des constats.
- **Compris :**
- **Prochaine étape :** inspecter les cinq autres pages.

### Titres et descriptions des autres pages

- **Fait :** constats 11 et 12. Titres retenus, à appliquer à l'étape des corrections :
  - Accueil : Fleuriste à Blois | Fleurs Roussel
  - Bouquets : Bouquets mariage et anniversaire à Blois | Fleurs Roussel
  - Livraison : Livraison de fleurs à Blois | Fleurs Roussel
  - Ateliers : Atelier floral à Blois | Fleurs Roussel
  - Contact : Contact et horaires | Fleurs Roussel Blois
  - Mentions légales : Mentions légales | Fleurs Roussel
- **IA :** relecture des titres, variante proposée pour Bouquets (retenue), report des constats.
- **Compris :**
- **Descriptions :** proposées par l'IA, vérifiées par moi, consignées dans `prompts/descriptions.md`.

### Page Livraison

- **Fait :** constats 13 et 14. Corrections prévues : `h1` du logo en `p`, les trois `h4` en `h2` ;
  ligne 60 : « Pour savoir si votre commune peut être livrée, contactez la boutique. » (lien sur « contactez la boutique »).
- **IA :** deux formulations de lien proposées, report des constats.
- **Compris :**

### Page Bouquets

- **Fait :** page testée sans JavaScript (catalogue vide). Constats 15 à 18 : catalogue dépendant du
  JavaScript, descriptions et `alt` vides, notes internes lisibles dans `data/bouquets.json`.
- **IA :** explication du test, exemple sur les notes à ne pas publier, report des constats.
- **Compris :**
- **Prochaine étape :** fichiers à la racine, partage Facebook, données structurées.

### Fichiers à la racine et partage

- **Fait :** constats 19 à 21 (pas de sitemap, pas d'Open Graph, pas de données structurées).
  Question ajoutée pour la cliente sur les bouquets hors saison.
- **IA :** relecture des 12 notes, recadrage de la capture du sitemap, report des constats.
- **Compris :**
- **Prochaine étape :** corrections, en commençant par les P1.

### Corrections P1 et sitemap

- **Fait :** constats 1 à 3 corrigés (`robots.txt`, `noindex`, `canonical`), puis constat 19 (`sitemap.xml`).
- **IA :** a écrit `robots.txt` et `sitemap.xml` à ma demande, vérifié mes modifications d'`index.html`,
  réparé une erreur de son script dans l'audit, fait les commits.
- **Compris :**
- **Prochaine étape :** corrections P2.

### Catalogue, partage et données structurées

- **Fait :** constats 4, 6 à 10, 13 à 18 et 20 à 22 corrigés. Test des résultats enrichis réussi.
  Descriptions des bouquets vérifiées. Trois meta descriptions allongées.
- **IA :** a appliqué les corrections à ma demande, rédigé les textes des bouquets, testé le filtre,
  ajouté Open Graph, JSON-LD et les `canonical` en suivant le mémo, fait les commits.
- **Compris :**
- **Prochaine étape :** Lighthouse « après » et message à la cliente.

### Mesures « après » et message à la cliente

- **Fait :** six rapports « après » dans `audit/lighthouse-apres/`. SEO et accessibilité à 100 sur les six
  pages ; performance de 99 à 100, sans baisse. Le décalage sur Bouquets (CLS 0,132, constat 23) a été corrigé : 0,029.
- **IA :** lecture des rapports, tableau des scores, rédaction du message à la cliente (à relire).
- **Compris :**

### Peaufinage des performances

- **Fait :** constats 24 à 26 (polices, image WebP, priorité de la première image des bouquets).
  Accueil mesuré à 100, Bouquets à 99 avant la dernière modification.
- **IA :** analyse des rapports, corrections et tests, commits.
- **Compris :**
- **Fin :** les six rapports « après » mesurés en mobile sur la version finale : performance 99 à 100,
  accessibilité et SEO à 100. Cinq mesures faites d'abord en mode ordinateur ont été refaites.
