---
name: site-premium
description: Conçoit et construit un site web haut de gamme à partir de références, d'une marque et de vrais contenus, sans l'allure « générée par IA ». À utiliser dès qu'on demande un site, une landing page, une page d'accueil, une vitrine, un site « premium », « haut de gamme », « design », ou qu'on veut refaire ou améliorer le design d'un site.
---

# Site premium

Un site haut de gamme ne vient pas d'un meilleur outil : il vient de références précises, d'une direction artistique tenue et de vrais contenus.

## 1. Avant de coder : DESIGN.md

Ne code rien avant d'avoir écrit `DESIGN.md` à la racine du projet et de l'avoir fait valider :
1. **Le but du site** en une phrase, pour qui, et l'action principale (réserver, appeler, s'inscrire).
2. **Trois références** fournies par la personne (liens ou captures). Si elle n'en a pas, propose-lui d'en choisir sur Awwwards, SiteInspire, Land-book ou Refero. Pour chacune, note : la palette, la typographie, l'espacement, le rythme des sections, le mouvement, ce qu'on reprend.
3. **Palette** tirée du logo ou de la marque : fond, texte, accent, neutre. Codes hexadécimaux.
4. **Typographie** : une police de titre de caractère et une police de texte (Google Fonts ou Fontshare), avec leurs tailles.
5. **Les sections** dans l'ordre, et pour chacune le composant choisi, nommé (exemple : « héros plein écran avec photo, inspiré de la référence 2 » ; « bento de 5 cases, style Magic UI »). Varie la structure d'une section à l'autre.
6. **Ce qu'on évite** (voir la liste en 4).

## 2. Les contenus

- De vraies photos (celles du client, ou Unsplash en attendant, notées comme provisoires). Jamais d'image générique d'ordinateur ou de poignée de main.
- De vrais textes, courts. Pas de lorem ipsum. Si un texte manque, laisse un emplacement marqué « À fournir ».
- Si un tableur est fourni, les contenus (offres, chambres, produits, prix) en sont tirés automatiquement.

## 3. La construction

- Le plus simple qui suffit : HTML, CSS et un peu de JavaScript pour un site vitrine ; Next.js seulement si on en a besoin (plusieurs pages dynamiques, connexion, base de données).
- Mobile d'abord : tester à 375 px, puis 768 px, puis 1440 px.
- Mouvement : lent et rare. Apparition douce au défilement (GSAP ou Motion), aucune animation qui bloque la lecture. Respecter `prefers-reduced-motion`.
- Performance : images compressées et au bon format, polices limitées à 2 familles, page d'accueil légère.
- Bases indispensables : titre et description de chaque page, image de partage, favicon, textes alternatifs des images, contraste suffisant, liens qui marchent.
- Aucune clé secrète dans le code ni dans le navigateur.

## 4. Ce qui fait « généré par IA » (à éviter)

- Dégradés violet-bleu, effets néon, fond noir partout sans raison.
- Émojis à la place d'icônes ; icônes sans cohérence (utiliser un seul jeu, Lucide par exemple).
- Un petit titre en capitales espacées au-dessus de chaque titre de section.
- Un titre avec un seul mot en italique de couleur, sur chaque section.
- Trois cartes identiques en ligne, répétées de section en section.
- Lignes numérotées 01 / 02 / 03 séparées par des traits fins, partout.
- Liens texte en capitales soulignées avec une flèche.
- Phrases creuses : « Révolutionnez », « Libérez votre potentiel », « Au cœur de l'innovation ».

## 5. Vérifier avant de livrer

- Capture à 375 px et à 1440 px de chaque page : rien ne déborde, rien n'est trop petit.
- Compare chaque capture à la référence choisie : liste les 5 écarts qui font que la référence paraît plus haut de gamme, corrige-les un par un.
- Chaque bouton et chaque lien testés.
- En fin de réponse : ce qui est fait, ce qui reste à fournir (photos, textes), et comment mettre en ligne (GitHub puis Vercel).
