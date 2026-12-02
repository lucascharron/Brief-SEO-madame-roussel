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
| Accueil | 75 | 91 | 61 | | | |
| Bouquets | 78 | 98 | 66 | | | |
| Livraison | 100 | 98 | 66 | | | |
| Ateliers | 100 | 100 | 66 | | | |
| Contact | 100 | 100 | 66 | | | |
| Mentions légales | 100 | 100 | 66 | | | |

## 3. Constats

Priorités : **P1** empêche l'indexation, **P2** gêne le classement ou la compréhension, **P3** amélioration.

| N° | Priorité | Page | Constat | Preuve | Correction apportée | Commit |
|:-:|:-:|:--|:--|:--|:--|:--|
| 1 | P1 | Tout le site | Les robots n'ont le droit d'explorer aucune page | `robots.txt`, ligne 3 : `Disallow: /` ; [rapport accueil](lighthouse-avant/accueil.html) ; [capture](captures/accueil-seo.png) | | |
| 2 | P1 | Accueil | La page demande à ne pas être indexée | `index.html`, ligne 8 : `<meta name="robots" content="noindex, nofollow">` ; [capture](captures/accueil-seo.png) | | |
| 3 | P1 | Accueil | L'adresse officielle (canonical) pointe vers le site de test | `index.html`, ligne 9 : `<link rel="canonical" href="https://preprod.fleurs-roussel.fr/">` | | |
| 4 | P2 | Accueil | La grande image n'a pas de texte de remplacement | `index.html`, ligne 55 : `<img src="images/accueil.jpg" class="w-full rounded-3xl">` ; [rapport accueil](lighthouse-avant/accueil.html) ; [capture](captures/accueil-seo.png) | | |
| 5 | P2 | Accueil | Le titre et la description ne disent ni le métier ni la ville | `index.html`, lignes 6 et 7 : `<title>Accueil</title>`, `content="Bienvenue sur le site de Fleurs Roussel."` ; [capture](captures/accueil-title-description.png) | | |
| 6 | P2 | Les six pages | Le nom de la boutique dans l'en-tête est un `h1`, répété sur chaque page | `index.html`, ligne 22, et ligne 20 des cinq autres pages : `<h1 …>Fleurs Roussel</h1>` | | |
| 7 | P2 | Accueil | Trois `h1` et des `h3` placés avant tout `h2` : le plan de la page n'est pas hiérarchisé | `index.html`, `h1` lignes 22, 44, 61 ; `h3` lignes 69, 82, 95 ; premier `h2` ligne 111 | | |
| 8 | P2 | Accueil | Deux liens ne disent pas où ils mènent | `index.html`, ligne 125 : « en savoir plus » ; ligne 148 : « cliquez ici » | | |
| 9 | P2 | Accueil | L'image principale pèse près de 4 Mo et retarde l'affichage (LCP : 20,7 s) | Onglet Réseau : `accueil.jpg`, 3 954 ko, 4000 × 4000 px ; [capture poids](captures/accueil-poids-image.png) ; [capture LCP](captures/accueil-performances.png) | | |
| 10 | P2 | Contact | La page affiche un numéro de téléphone différent de celui de la cliente | `contact.html`, ligne 52 : 02 54 78 12 30 ; signature du message de Madame Roussel et pieds de page : 02 54 00 00 00 | | |

Les captures vont dans `audit/captures/`.

## 4. Questions pour la cliente

-
