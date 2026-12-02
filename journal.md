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
