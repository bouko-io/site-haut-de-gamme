# START — les demandes à copier-coller

Copiez chaque demande dans Claude Code, une à la fois, dans l'ordre. Attendez que la précédente soit terminée.

---

## 1. Voir l'exemple

```
Ouvre index.html dans l'aperçu, d'abord en largeur téléphone (375 px) puis ordinateur (1440 px). Explique-moi en 5 lignes comment le site est construit, section par section, en t'appuyant sur DESIGN.md.
```

**C'est fait quand** vous voyez le site Maison Lune dans l'aperçu, que le menu s'ouvre sur téléphone, et que Claude vous a résumé les sections.

---

## 2. Donner vos 3 références → DESIGN.md

Choisissez trois sites que vous trouvez beaux (voir `references.md` : Awwwards, SiteInspire, Land-book, Refero, Godly). Puis :

```
Utilise le sous-agent directeur-artistique pour réécrire DESIGN.md pour mon projet.
Mon projet : <ce que vous faites, en une phrase, pour qui, et l'action que le visiteur doit faire>.
Référence 1 : <lien> — ce que j'aime : <…>
Référence 2 : <lien> — ce que j'aime : <…>
Référence 3 : <lien> — ce que j'aime : <…>
Mes couleurs ou mon logo : <couleurs, ou glissez votre logo dans la conversation>.
```

**C'est fait quand** DESIGN.md décrit votre projet (but, palette en codes hex, deux polices, sections nommées) et que vous avez répondu « je valide ».

---

## 3. Remplacer les contenus

Remplissez `contenu.md` avec vos textes, vos offres et vos coordonnées (ou dictez-les à Claude). Puis :

```
Utilise le sous-agent redacteur-web pour relire contenu.md. Ensuite, applique DESIGN.md et contenu.md au site : couleurs, polices, sections, textes, titre Google et favicon. Garde les photos Unsplash tant que je n'ai pas fourni les miennes, et marque « À fournir » ce qui manque. Montre-moi le résultat à 375 et 1440 px.
```

**C'est fait quand** le site porte votre nom, vos textes et vos couleurs, qu'il ne reste plus « Maison Lune » nulle part, et que Claude vous propose un commit.

---

## 4. Critique et corrections (à refaire 2 ou 3 fois)

```
Utilise le sous-agent critique-design pour comparer le site à mes 3 références, à 375 et à 1440 px. Puis corrige les 5 écarts un par un, en me montrant l'aperçu après chaque correction.
```

**C'est fait quand** les 5 écarts sont corrigés, que vous les avez vus dans l'aperçu, et qu'un nouveau passage du critique ne trouve plus que des détails.

---

## 5. Mettre en ligne (GitHub → Vercel)

```
Vérifie que le site est prêt à être publié : liens, boutons, menu mobile, textes alt, titre et description, favicon, aucune erreur console, aucune clé dans le code. Propose-moi le commit final puis pousse-le sur GitHub. Ensuite, explique-moi en 4 étapes comment l'importer sur Vercel.
```

Sur vercel.com : **Add New… > Project** → choisissez votre dépôt → ne changez aucun réglage → **Deploy**.

**C'est fait quand** vous avez une adresse en `….vercel.app` qui affiche votre site sur votre téléphone. Chaque nouveau commit poussé met le site à jour tout seul.
