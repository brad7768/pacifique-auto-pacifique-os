# Publier un article dans « Actualités »

Chaque article est un fichier Markdown dans `content/actualites/<slug>.md` :

```
---
title: Titre de l'article
date: 2027-01-15
excerpt: Résumé en une phrase
category: Entreprise
image: /images/mon-image.webp
---

Texte de l'article. Titres avec `## `, listes avec `- `, **gras**, [liens](/contact/).
```

Un outil de publication automatique n'a qu'à ajouter ce fichier au dépôt (commit sur `main`) :
Netlify reconstruit le site, l'article apparaît dans la liste et dans le plan du site.
