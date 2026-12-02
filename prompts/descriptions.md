# Textes rédigés avec l'IA

Assistant : Claude. Date : 2 décembre 2026.

## 1. Meta descriptions des pages

### Demande faite à l'IA

Il n'y a pas eu de prompt unique : les textes ont été proposés au cours de la conversation.
Le cadre était fixé par `CLAUDE.md` (partir uniquement des notes de la cliente et des pages du site,
aucun ajout inventé, vérifier chaque texte), et la consigne annoncée était : une description par page,
unique, d'environ 150 caractères au maximum, liée aux requêtes visées.

Pour l'accueil, la proposition de l'IA part de mon brouillon :

> "Les fleurs roussel" est une boutique de fleur créé en 1988 à blois. dans cette boutique vous
> retrouverez des bouquets pour beaucoup d'occasion comme des mariages, anniversaire, des obsèques,
> fête des mères. ils font aussi la livraison dans blois ou les alentours, ils font aussi des ateliers
> compositions florales tout les premiers samedi du mois pour faire découvrir le metier de fleuriste.

Erreurs relevées dans ce brouillon : 1998 et non 1988 ; « un samedi par mois » et non « tous les
premiers samedis ».

### Vérification

| Page | Texte retenu | Source de vérification | Résultat |
|:--|:--|:--|:--|
| Accueil | Artisan fleuriste à Blois depuis 1998 : bouquets de saison pour mariage, anniversaire ou deuil, livraison à Blois et environs, ateliers floraux. | Page d'accueil, catalogue | Accepté |
| Bouquets | Bouquets de saison composés à la main à Blois : mariage, anniversaire, naissance, fête des mères ou deuil. À partir de 22 €. | Page Bouquets : texte, filtres, prix le plus bas | Vérifié |
| Livraison | Livraison de fleurs à Blois et communes voisines, du mardi au samedi. Commande avant midi, livrée le jour même. Frais dès 6 €. | Page Livraison : introduction, tableau, délais | Vérifié |
| Ateliers | Atelier floral à Blois, à la boutique, un samedi matin par mois : 6 participants maximum, fleurs et outils fournis, 45 € par personne. | Page Ateliers : « En pratique » | Vérifié |
| Contact | Fleurs Roussel, 12 rue du Commerce, dans le centre historique de Blois. Ouvert du mardi au samedi, de 9 h 30 à 19 h. Téléphone : 02 54 00 00 00. | Page Contact, message de la cliente | Vérifié |
| Mentions légales | Mentions légales du site Fleurs Roussel, artisan fleuriste à Blois : éditeur, hébergeur, données personnelles et crédits des illustrations. | Page Mentions légales | Vérifié |

Le 2 décembre, les descriptions d'Ateliers, Contact et Mentions légales ont été allongées pour atteindre le
repère du mémo (120 à 155 caractères), puis revalidées.

## 2. Descriptions et textes alternatifs des bouquets

### Demande faite à l'IA

Pas de prompt unique : demande faite dans la conversation, dans le cadre fixé par `CLAUDE.md` :

> Partir uniquement des notes de la cliente et des pages du site. Aucun ajout inventé. Les notes sont des
> notes internes : tout n'est pas publiable. Écarter les informations personnelles sur des tiers et les
> offres périmées. Texte alternatif : décrire ce que l'on voit sur l'image, pas répéter la description.

Sources données à l'IA : le champ `notes` de `data/bouquets.json` et les 12 illustrations.

### Ce qui a été écarté ou reformulé

- Information personnelle sur une cliente (« Roses anciennes ») : supprimée.
- Offre « livraison offerte » de mai 2026 (« Douceur de maman ») : supprimée.
- « Le moins cher de la boutique » (« Le petit mot ») : écarté, faux dès que les prix changent.
- Les « je » et « mon » reformulés.
- Conditions conservées : saisons, accord du service de maternité.

### Tableau de vérification

Vérification faite en comparant chaque ligne aux notes et à l'illustration.

| Bouquet | Description | Texte alternatif | Résultat |
|:--|:--|:--|:--|
| Bouquet du marché | Renoncules, marguerites et brins de lavande. La composition change chaque semaine selon les arrivages des producteurs. | Illustration : fleurs orange, jaune et blanche avec un brin mauve, dans un petit pot clair | Vérifié |
| Roses anciennes | Roses parfumées d'un rosiériste de Touraine, en camaïeu framboise. | Illustration : cinq roses framboise, rose pâle et bordeaux dans un petit pot clair | Vérifié |
| Champêtre | Fleurs des champs, lavande et feuillages, dans un esprit bord de Loire. | Illustration : fleurs blanches et jaune avec des brins mauves, dans un petit pot clair | Vérifié |
| Douceur de maman | Pour la fête des mères : pivoines roses si la saison le permet, sinon renoncules roses. | Illustration : roses et fleurs rose, blanche et jaune dans un vase vert | Vérifié |
| Blanc pur | Roses blanches, lisianthus et eucalyptus. Composé sans lys, une fleur toxique pour les chats. | Illustration : fleurs blanches et une fleur jaune avec leurs feuilles, dans un petit pot clair | Vérifié |
| Le petit mot | Petit bouquet rond pour dire merci. | Illustration : fleurs jaunes et blanches dans un petit pot clair | Vérifié |
| Soleil d'automne | Tournesols, chrysanthèmes orangés et branches de baies. De septembre à novembre seulement. | Illustration : fleurs orangées, jaunes, blanche et rose dans un vase vert | Vérifié |
| Hommage | Gerbe pour les obsèques, dans des tons blancs et verts. Livraison directe au funérarium de Blois. | Illustration : fleurs blanches et feuillages dans un pot clair | Vérifié |
| Bienvenue bébé | Roses et gypsophile dans des tons pastel. Livraison à la maternité possible, après accord du service. | Illustration : fleurs rose pâle et blanches avec un brin bleu clair, dans un pot clair | Vérifié |
| Pivoine poudrée | Pivoines roses, eucalyptus et gypsophile. En mai et en juin seulement. | Illustration : cinq fleurs rondes dans des tons de rose, dans un petit pot clair | Vérifié |
| Orchidée blanche | Orchidée blanche en pot, avec un cache-pot en zinc. Elle tient des semaines avec un arrosage par semaine. | Illustration : roses framboise et fleurs claires dans un vase vert | Vérifié |
| Coup de cœur | Grande composition de roses rouges et d'anémones, la préférée de Madame Roussel pour la Saint-Valentin. | Illustration : cinq roses rouges et bordeaux dans un petit pot clair | Vérifié |

Écarts constatés entre illustrations et produits (« Orchidée blanche », « Blanc pur ») : question posée à la
cliente dans `audit/audit-seo.md`.
