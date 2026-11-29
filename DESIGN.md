# DESIGN.md — direction artistique du site

> Ce fichier est rempli pour l'exemple fictif **Maison Lune**, une maison d'hôtes à Essaouira.
> Chaque ligne marquée **→ remplacez par…** est à réécrire pour votre projet.
> Le plus simple : demandez au sous-agent `directeur-artistique` de le réécrire à partir de vos 3 références.
> Claude lit ce fichier avant toute modification du site. Si une décision n'est pas ici, elle n'est pas prise.

## 1. Le but

- **En une phrase** : faire réserver une chambre à des voyageurs qui cherchent le calme, pas un hôtel.
  → remplacez par : ce que le site doit faire, en une phrase.
- **Pour qui** : couples de 30 à 60 ans, Europe et Maroc, qui réservent directement plutôt que sur une plateforme.
  → remplacez par : votre visiteur type.
- **Action principale** : « Réserver une chambre » (formulaire qui prépare un e-mail).
  → remplacez par : appeler, demander un devis, s'inscrire, acheter…

## 2. Les 3 références

> Trois sites que vous trouvez beaux, trouvés sur Awwwards, SiteInspire, Land-book, Refero ou Godly (voir `references.md`).
> Pour chacune : le lien, puis ce qu'on reprend. On ne copie pas un site : on reprend une idée précise de chacun.

| | Référence | Ce qu'on reprend |
|---|---|---|
| 1 | Un site d'hôtel boutique méditerranéen, catégorie « Hotel » sur SiteInspire. → remplacez par : votre lien | Le héros : une seule photo plein écran, titre très grand en bas à gauche, rien d'autre. |
| 2 | Un site de magazine de voyage éditorial (Land-book, catégorie « Editorial »). → remplacez par : votre lien | La typographie : grand titre à empattements, fin, texte courant sans empattements, beaucoup de blanc. |
| 3 | Un site de restaurant ou de maison d'architecte primé sur Awwwards. → remplacez par : votre lien | Le rythme : sections de structures différentes, images de tailles inégales et décalées, mouvement lent. |

Pour chaque référence, notez aussi (le sous-agent `directeur-artistique` le fait pour vous) :
- **Palette** : fonds clairs crème, une couleur sombre pour le texte, un accent rare.
- **Espacement** : très généreux, 120 à 200 px entre sections sur grand écran.
- **Mouvement** : apparitions lentes (1,2 à 1,6 s), aucune animation en boucle.

## 3. La palette

Tirée des murs chaulés et des portes bleues d'Essaouira. → remplacez par : les couleurs de votre logo ou de votre lieu.

| Rôle | Nom | Hex |
|---|---|---|
| Fond | Chaux | `#F3EEE6` |
| Fond alterné | Sable | `#E6DCCB` |
| Texte et section sombre | Encre | `#1D2A2F` |
| Accent | Bleu Mogador | `#2E5B70` |
| Accent rare | Ocre | `#B4683D` (focus clavier seulement) |
| Texte secondaire | Gris | `#5D6765` |

## 4. La typographie

→ remplacez par : deux polices, pas plus. Une de caractère pour les titres, une neutre pour le texte.

- **Titres** : Fraunces (Google Fonts), graisse 300, très grande : héros 48 à 140 px, titres de section 38 à 76 px, interlignage serré (1,0).
- **Texte** : Instrument Sans (Google Fonts), 17 px, interlignage 1,6.
- **Italique** réservée à deux endroits : « l'Atlantique » dans le héros et la citation du bandeau. Nulle part ailleurs.

## 5. Les sections, dans l'ordre

Chaque section a un composant nommé et une structure différente de la précédente.
→ remplacez par : vos sections. Gardez l'idée de varier les structures.

1. **En-tête** transparent sur la photo, qui devient crème au défilement. Menu plein écran sur mobile.
2. **Héros plein écran** : photo de l'océan, titre en deux lignes en bas à gauche, phrase d'accroche et bouton « Réserver » (référence 1).
3. **Introduction éditoriale asymétrique** : grand paragraphe à empattements sur 7 colonnes, photo verticale décalée vers le bas à droite, puis une bande de 4 chiffres clés.
4. **Chambres** sur fond sable : une chambre mise en avant (grande photo + fiche technique), puis deux chambres de tailles différentes, décalées en hauteur (référence 3). Jamais trois cartes identiques.
5. **Une journée à la maison** : photo collante à gauche, déroulé horaire à droite (8 h 30, 11 h, 16 h, 20 h).
6. **Bandeau citation** : photo plein écran avec léger effet de profondeur, un avis en grand italique.
7. **Table et hammam** : texte à gauche, mosaïque de deux photos qui se chevauchent à droite.
8. **Réserver** sur fond encre : coordonnées en grand à gauche, formulaire à lignes fines à droite.
9. **Pied de page** : le nom de la maison en très grand, puis mentions.

## 6. Ce qu'on évite

- Dégradés violet-bleu, néon, fond noir partout.
- Émojis en guise d'icônes.
- Petit titre en capitales espacées au-dessus de chaque titre.
- Un mot en italique de couleur dans chaque titre.
- Trois cartes identiques en ligne.
- Lignes numérotées 01 / 02 / 03 séparées par des traits, partout.
- Phrases creuses : « Une expérience unique », « Un havre de paix », « Laissez-vous séduire ».
- Photos d'ordinateur, de poignée de main, de personnes qui rient face caméra.

→ ajoutez : ce que vous ne voulez pas voir sur votre site.
