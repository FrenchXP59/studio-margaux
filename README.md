# SOLÉA — Le studio de Margaux

Prototype mobile en français de yoga et de renforcement. Deux entrées permettent de définir un parcours de six séances ou de composer une séance libre. Le lecteur anime deux séquences de yoga au sol et trois mouvements debout, affiche le temps restant et propose un bilan local.

![Du chat à l’enfant](docs/ecrans/chat.jpg)

![Au rythme du souffle, séance assise](docs/ecrans/assise.jpg)

![Trois exercices sur la terrasse](docs/ecrans/mouvements.jpg)

![Accueil, séance libre et lecteur](docs/ecrans/apercu.png)

[Lire le cahier des charges](docs/cahier-des-charges.md) · [Parcours](docs/ecrans/plan.png) · [Paysage](docs/ecrans/wide.png) · [Bilan](docs/ecrans/review.png)

## Essayer

Avec Node 22, sans dépendance externe, à la racine du dépôt :

```sh
npm test
npm run build
```

Ouvrir `dist/index.html` dans un navigateur. Choisir **Chat-vache · 1 min** ou **Tailleur · 1 min** puis **Commencer ma séance**. La voix du système est désactivée par défaut. La croix conserve la progression. Pour héberger sur Netlify, la configuration fournie publie uniquement `dist`.

Ce prototype est destiné à une revue de l’interface. Les exercices et les programmes doivent encore être validés par un professionnel. Les bilans restent dans le stockage local du navigateur. Les tests WebKit et Chrome sur ordinateur ne remplacent pas une recette sur iPhone.

## Repères techniques

- `src/engine.js` définit le déroulé et le minutage. Les tests sont dans `tests/`.
- `src/pose.js` anime les deux vues peintes de Margaux à partir de `assets/margaux.webp` et `src/app.js` synchronise le lecteur.
- `src/table.js` anime les deux cycles de chat-vache, le passage en posture de l’enfant et le retour assis avec `assets/table.webp`.
- `src/floor.js` anime la séance assise à partir de `assets/assise.webp`. Le temps de lecture pilote les articulations sans remise à zéro lors des changements de consigne.
- `src/style.css` gère les formats portrait et paysage.
- `assets/` contient les illustrations compressées. `build.js` les intègre dans le HTML autonome.
- [Portrait](docs/visuels/01-Margaux.png) · [Terrasse](docs/visuels/02-Terrasse.png) · [Concept initial](docs/visuels/03-iPhone.png)
