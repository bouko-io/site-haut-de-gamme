# Instructions pour Claude Code — Site haut de gamme

## La personne en face

- Elle **ne sait pas coder** et n'ouvre jamais de terminal. Explique chaque étape en **une phrase simple**, sans jargon.
- Après chaque modification, **montre le résultat dans l'aperçu** (ouvre `index.html`), sur téléphone (375 px) et sur ordinateur (1440 px).
- À la fin de chaque étape réussie, **propose un commit** avec un message clair en français (exemple : « Héros : nouvelle photo et nouveau titre »). Ne pousse rien sans son accord.
- **Jamais de clé ni de mot de passe dans le code.** Ce site n'en a pas besoin. Si un service en demande une plus tard, elle va dans Vercel (Settings > Environment Variables), et seul son nom va dans `.env.example`.
- Réponds **toujours en français**.

## Le projet

Un site vitrine haut de gamme, sans framework et sans installation : HTML, CSS et un peu de JavaScript.
L'exemple livré est **Maison Lune**, une maison d'hôtes **fictive** à Essaouira. La personne va le remplacer par son propre projet.

```
index.html        la page (structure et textes)
styles.css        l'apparence (couleurs et polices en haut, dans :root)
main.js           menu mobile, en-tête, formulaire, animations GSAP
favicon.svg       l'icône de l'onglet
DESIGN.md         la direction artistique : à lire AVANT toute modification
contenu.md        tous les textes, offres et coordonnées
references.md     où trouver des références et comment les décrire
START.md          les demandes à copier-coller, dans l'ordre
.claude/skills/site-premium/   la méthode « site premium » (à suivre)
.claude/agents/   directeur-artistique, critique-design, redacteur-web
```

## Commandes

- **Voir le site** : ouvrir `index.html` dans l'aperçu. Aucun serveur ni `npm install` nécessaire.
- **Mettre en ligne** : la personne crée le dépôt GitHub, puis sur vercel.com « Add New… > Project », importe le dépôt, garde les réglages par défaut (pas de build), « Deploy ». Chaque commit poussé redéploie le site.

## Règles

1. **DESIGN.md d'abord.** Avant de changer l'apparence, lis `DESIGN.md`. Si la demande le contredit, dis-le et propose de mettre DESIGN.md à jour (sous-agent `directeur-artistique`).
2. **Les textes viennent de `contenu.md`.** Quand la personne change un texte, mets d'abord `contenu.md` à jour, puis `index.html`. N'invente aucun avis, chiffre ou prix : écris « À fournir ».
3. **Suis le skill `site-premium`** (section 4 : ce qui fait « généré par IA »). Interdits : dégradés violet-bleu, émojis en icônes, petit titre en capitales sur chaque section, trois cartes identiques, phrases creuses.
4. **Deux polices maximum**, chargées depuis Google Fonts. Couleurs uniquement via les variables de `:root` dans `styles.css`.
5. **Mouvement lent et rare** (GSAP 3.15.1 via cdnjs). Garde le test `prefers-reduced-motion` et le principe « si GSAP ne charge pas, tout reste visible ».
6. **Photos** : Unsplash est provisoire. Toute image a un texte `alt` qui décrit ce qu'on voit. Images de la personne dans `images/`, compressées (moins de 400 Ko, 2400 px de large pour le héros).
7. **Vérifie avant de dire « c'est fait »** : aperçu à 375 et 1440 px, rien ne déborde, menu mobile qui s'ouvre et se ferme, chaque lien et bouton testé, aucune erreur dans la console.
8. Garde `<title>`, la description, les balises `og:` et le favicon à jour avec le nouveau nom.
9. Pas de vraies données de clients dans le dépôt d'exemple : noms et coordonnées fictifs tant que la personne n'a pas donné les siens.
