# Audit SEO : Fleurs Roussel

## 1. Requêtes visées

| Requête | Qui la tape, à quelle occasion | Page visée |
|:--|:--|:--|
| fleuriste Blois | Un habitant de Blois ou des environs qui veut acheter un bouquet | Accueil |
| atelier floral Blois | Une personne qui veut apprendre à composer un bouquet | Ateliers |
| livraison fleurs Blois | Une personne qui veut faire livrer un bouquet à un proche, parfois le jour même | Livraison |
| bouquet mariage Blois | De futurs mariés qui cherchent un bouquet pour leur mariage | Bouquets |
| fleurs anniversaire Blois | Une personne qui cherche un bouquet pour l'anniversaire d'un proche | Bouquets |

## 2. Scores Lighthouse

Réglages (identiques avant et après) : Lighthouse 13.5.0, mode Navigation, appareil mobile, navigation privée.

| Page | Perf. avant | Access. avant | SEO avant | Perf. après | Access. après | SEO après |
|:--|:-:|:-:|:-:|:-:|:-:|:-:|
| Accueil | 75 | 91 | 61 | 100 | 100 | 100 |
| Bouquets | 78 | 98 | 66 | 99 | 100 | 100 |
| Livraison | 100 | 98 | 66 | 100 | 100 | 100 |
| Ateliers | 100 | 100 | 66 | 100 | 100 | 100 |
| Contact | 100 | 100 | 66 | 100 | 100 | 100 |
| Mentions légales | 100 | 100 | 66 | 100 | 100 | 100 |

Les rapports « après » de Livraison, Ateliers, Contact et Mentions légales ont été mesurés avant le changement
de chargement des polices (constat 24), et celui de Bouquets avant le constat 26.

Sur Bouquets, les points restants du rapport sont indicatifs (non notés) ; l’absence de compression dépend du serveur.

## 3. Constats

Priorités : **P1** empêche l'indexation, **P2** gêne le classement ou la compréhension, **P3** amélioration.

| N° | Priorité | Page | Constat | Preuve | Correction apportée | Commit |
|:-:|:-:|:--|:--|:--|:--|:--|
| 1 | P1 | Tout le site | Les robots n'ont le droit d'explorer aucune page | `robots.txt`, ligne 3 : `Disallow: /` ; [rapport accueil](lighthouse-avant/accueil.html) ; [capture](captures/accueil-seo.png) | `robots.txt` : `Allow: /` et adresse du sitemap | `fix: autoriser l’exploration du site dans robots.txt` |
| 2 | P1 | Accueil | La page demande à ne pas être indexée | `index.html`, ligne 8 : `<meta name="robots" content="noindex, nofollow">` ; [capture](captures/accueil-seo.png) | Balise `meta robots` supprimée | `fix: retirer le noindex de la page d’accueil` |
| 3 | P1 | Accueil | L'adresse officielle (canonical) pointe vers le site de test | `index.html`, ligne 9 : `<link rel="canonical" href="https://preprod.fleurs-roussel.fr/">` | `canonical` remplacé par `https://fleurs-roussel.fr/` | `fix: corriger l’adresse canonical de l’accueil` |
| 4 | P2 | Accueil | La grande image n'a pas de texte de remplacement | `index.html`, ligne 55 : `<img src="images/accueil.jpg" class="w-full rounded-3xl">` ; [rapport accueil](lighthouse-avant/accueil.html) ; [capture](captures/accueil-seo.png) | Texte alternatif ajouté : « Illustration d'un vase vert avec un bouquet de fleurs colorées » | `fix: alléger l'image d'accueil et ajouter son texte alternatif` |
| 5 | P2 | Accueil | Le titre et la description ne disent ni le métier ni la ville | `index.html`, lignes 6 et 7 : `<title>Accueil</title>`, `content="Bienvenue sur le site de Fleurs Roussel."` ; [capture](captures/accueil-title-description.png) | Nouveau titre et nouvelle description (métier et ville) | `fix: titres et descriptions uniques sur les six pages` |
| 6 | P2 | Les six pages | Le nom de la boutique dans l'en-tête est un `h1`, répété sur chaque page | `index.html`, ligne 22, et ligne 20 des cinq autres pages : `<h1 …>Fleurs Roussel</h1>` | Le `h1` de l'en-tête devient un `p` | `fix: hiérarchiser les titres des pages` |
| 7 | P2 | Accueil | Trois `h1` et des `h3` placés avant tout `h2` : le plan de la page n'est pas hiérarchisé | `index.html`, `h1` lignes 22, 44, 61 ; `h3` lignes 69, 82, 95 ; premier `h2` ligne 111 | Un seul `h1` ; « Les bouquets de la semaine » passe en `h2` | `fix: hiérarchiser les titres des pages` |
| 8 | P2 | Accueil | Deux liens ne disent pas où ils mènent | `index.html`, ligne 125 : « en savoir plus » ; ligne 148 : « cliquez ici » | « les zones et tarifs de livraison » et « Réservez votre place à l'atelier floral » | `fix: rendre les liens explicites` |
| 9 | P2 | Accueil | L'image principale pèse près de 4 Mo et retarde l'affichage (LCP : 20,7 s) | Onglet Réseau : `accueil.jpg`, 3 954 ko, 4000 × 4000 px ; [capture poids](captures/accueil-poids-image.png) ; [capture LCP](captures/accueil-performances.png) | Image réduite à 1200 × 1200 px et compressée (3 954 ko → 64 ko) ; `width`, `height` et `fetchpriority` ajoutés | `fix: alléger l'image d'accueil et ajouter son texte alternatif` |
| 10 | P2 | Contact | La page affiche un numéro de téléphone différent de celui de la cliente | `contact.html`, ligne 52 : 02 54 78 12 30 ; signature du message de Madame Roussel et pieds de page : 02 54 00 00 00 | Numéro remplacé par 02 54 00 00 00 (texte et lien `tel:`) | `fix: corriger le numéro de téléphone de la page contact` |
| 11 | P2 | Bouquets, Livraison, Ateliers, Contact, Mentions légales | Les titres sont identiques ou trop vagues : ni le métier ni la ville | Ligne 6 : `<title>Fleurs Roussel</title>` (`bouquets.html`, `livraison.html`, `ateliers.html`), `Contact` (`contact.html`), `Mentions légales` (`mentions-legales.html`) | Un titre unique par page, avec le sujet et la boutique | `fix: titres et descriptions uniques sur les six pages` |
| 12 | P2 | Les six pages | La même meta description partout | Ligne 7 des six pages : `content="Bienvenue sur le site de Fleurs Roussel."` | Une description unique par page, vérifiée (`prompts/descriptions.md`) | `fix: titres et descriptions uniques sur les six pages` |
| 13 | P2 | Livraison | Niveaux de titres sautés : des `h4` suivent directement le `h1` | `livraison.html`, `h1` ligne 40 ; `h4` lignes 45, 56 et 59 | Les trois `h4` deviennent des `h2` | `fix: hiérarchiser les titres des pages` |
| 14 | P2 | Livraison | Un lien ne dit pas où il mène | `livraison.html`, ligne 60 : « cliquez ici » | Lien « contactez la boutique » | `fix: rendre les liens explicites` |
| 15 | P2 | Bouquets | Le catalogue n’existe qu’avec JavaScript : sans lui, aucun bouquet, prix ni image | `bouquets.html`, ligne 48 : `<ul id="liste-bouquets">` vide, remplie par `js/catalogue.js` ; [capture sans JavaScript](captures/bouquets-sans-javascript.png) | Les 12 bouquets sont écrits dans `bouquets.html` (noms en `h2`) ; le JavaScript ne sert plus qu’au filtre | `fix: écrire le catalogue dans le HTML` |
| 16 | P2 | Bouquets | Aucun des 12 bouquets n’a de description | `data/bouquets.json` : `"description": ""` | 12 descriptions rédigées à partir des notes, vérifiées (`prompts/descriptions.md`) | `feat: ajouter les descriptions et textes alternatifs des bouquets` |
| 17 | P2 | Bouquets | Les images des bouquets du catalogue n’ont pas de texte alternatif | `data/bouquets.json` : `"alt": ""` ; `js/catalogue.js`, ligne 16 : `alt="${bouquet.alt}"` | 12 textes alternatifs décrivant les illustrations, vérifiés | `feat: ajouter les descriptions et textes alternatifs des bouquets` |
| 18 | P2 | Bouquets | Le fichier public du catalogue contient des notes internes : informations personnelles sur une cliente et offre périmée | `data/bouquets.json`, champ `notes` de « Roses anciennes » (ligne 59) et de « Douceur de maman » (ligne 84) | Champ `notes` retiré du fichier publié (il reste dans l’historique git) | `fix: retirer les notes internes du catalogue public` |
| 19 | P2 | Tout le site | Pas de sitemap : la liste des pages n'est pas fournie aux robots | `http://localhost:8080/sitemap.xml` répond 404 ; `robots.txt` n'en indique aucun ; [capture](captures/sitemap-404.png) | `sitemap.xml` créé avec les six pages ; déjà indiqué dans `robots.txt` (constat 1) | `feat: ajouter le sitemap.xml` |
| 22 | P2 | Bouquets, Livraison, Ateliers, Contact, Mentions légales | Pas d’adresse officielle (`canonical`) | Aucune balise `rel="canonical"` dans le `head` de ces cinq fichiers ; repère du mémo des balises | `canonical` ajoutée à chacune des cinq pages | `fix: ajouter l’adresse canonical des autres pages` |
| 23 | P3 | Bouquets | Après la correction 15, les filtres apparaissaient après coup et faisaient bouger la liste (CLS 0,132) | Mesure intermédiaire Lighthouse : élément déplacé `ul#liste-bouquets`, performance 94 | Boutons écrits dans le HTML et masqués sans JavaScript : CLS 0,029, performance 99 ([rapport](lighthouse-apres/bouquets.html)) | `fix: éviter le décalage des filtres sur la page bouquets` |
| 24 | P3 | Les six pages | La feuille Google Fonts bloquait le premier affichage | Rapports Lighthouse du commit `4c94d6b`, « Requêtes de blocage du rendu » : environ 0,8 s pour la feuille de polices | Polices préchargées puis appliquées sans bloquer, avec repli `noscript` | `fix: charger les polices sans bloquer l’affichage` |
| 25 | P3 | Accueil | L’image principale pouvait encore être allégée | Rapport accueil du commit `4c94d6b`, « Améliorer l’affichage des images » : 56 Kio à économiser | WebP en 1200 et 720 px (28 ko et 14 ko) avec `srcset` ; performance 100 ([rapport](lighthouse-apres/accueil.html)) | `fix: servir l’image d’accueil en WebP selon la taille d’écran` |
| 26 | P3 | Bouquets | La première image, plus gros élément visible, n’était pas prioritaire | [Rapport bouquets](lighthouse-apres/bouquets.html), « Détection de la requête LCP » : `fetchpriority=high` à appliquer | `fetchpriority="high"` ajouté ; effet non remesuré | `fix: charger en priorité la première image des bouquets` |
| 20 | P3 | Les six pages | Pas de balises Open Graph : un partage sur Facebook n’affiche ni image ni texte | Aucun `og:` dans le code source ; message de la cliente | Balises Open Graph sur les six pages (titre, description, adresse, image) | `feat: ajouter les balises Open Graph` |
| 21 | P3 | Tout le site | Pas de données structurées décrivant la boutique | Aucun `ld+json` dans le code source | Bloc JSON-LD `Florist` sur l’accueil (adresse, téléphone, horaires) ; test des résultats enrichis : 2 éléments valides, aucune erreur ([capture](captures/test-resultats-enrichis.png)) | `feat: ajouter les données structurées Florist` |

Les captures vont dans `audit/captures/`.

## 4. Questions pour la cliente

- « Soleil d’automne » (septembre à novembre) et « Pivoine poudrée » (mai et juin) restent proposés à la commande hors saison : faut-il les masquer ou indiquer leur période ?
- Certaines illustrations ne correspondent pas au produit : « Orchidée blanche » ne montre pas d’orchidée et « Blanc pur » contient une fleur jaune. Avez-vous des photos de vos bouquets ?
