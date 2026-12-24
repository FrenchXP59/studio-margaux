# SOLÉA — Le studio de Margaux

Prototype mobile en français de yoga et de renforcement. Le Studio propose des séances libres, dont **Force et douceur** (10 min) et **Renfo au tapis** (3 min). Un parcours de six séances permet aussi de suivre sa progression.

![La terrasse à 8 h, 13 h, 18 h 30 et 22 h](docs/ecrans/lumiere.jpg)

Dans **Mon profil**, activer **Voix française** pour entendre le message de bienvenue. Les deux commandes du lecteur, haut-parleur et vagues, pilotent séparément le coaching et les sons de la terrasse. Les réglages sont conservés sur cet appareil.

Les pistes originales créées avec Sound sont intégrées au HTML. Les consignes ont été découpées et ajustées par geste. Le niveau de la mer et des sons naturels baisse quand la voix intervient. La lecture fonctionne sans service vocal distant.

Dans **Mon profil → Lumière de la terrasse**, laisser le mode automatique suivre l’heure locale ou conserver une des quatre ambiances. Le réglage reste sur cet appareil. La lumière fonctionne aussi lorsque la terrasse est fixe.

![Terrasse méditerranéenne, accueil et séance](docs/ecrans/terrasse.jpg)

La terrasse s’anime sur l’accueil, dans le parcours et pendant les séances. Dans **Mon profil**, toucher **Terrasse animée** pour immobiliser le décor. La réduction des animations de l’appareil a priorité.

![Clignement, direction du regard et mouvements de la main](docs/ecrans/expressions.jpg)

![Visage, inclinaison assise et appuis latéraux](docs/ecrans/details.jpg)

![Descente en tailleur et retournement sur le dos](docs/ecrans/passages.jpg)

![De l’assise sur les talons à quatre pattes, puis retour sur les genoux](docs/ecrans/transitions.jpg)

![Force et douceur](docs/ecrans/force.jpg)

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

Ouvrir `dist/index.html` dans un navigateur. Dans le Studio, choisir **Force et douceur** puis **Commencer ma séance**. Le son est désactivé par défaut. La croix conserve la progression. Pour héberger sur Netlify, la configuration fournie publie uniquement `dist`.

Ce prototype est destiné à une revue de l’interface. Les exercices et les programmes doivent encore être validés par un professionnel. Les bilans restent dans le stockage local du navigateur. Les tests WebKit et Chrome sur ordinateur ne remplacent pas une recette sur iPhone.

## Sur iPhone

Ouvrir le site HTTPS dans Safari, puis choisir Partager → Sur l’écran d’accueil. Ouvrir une première fois l’application installée en ligne pour charger le lecteur hors connexion. Fermer puis rouvrir l’application pour prendre en compte une mise à jour après son téléchargement.

Depuis le profil, exporter le parcours et le journal avant de changer de navigateur ou d’appareil. Le fichier JSON contient les ressentis en clair. Le conserver en lieu privé. La restauration remplace les données correspondantes après confirmation. Les réglages et la séance en cours sont exclus de l’export.

## Repères techniques

- `src/light.js` calcule les fondus entre matin, journée, fin de journée et soir à partir de l’heure de l’appareil, sans accès à la localisation.
- `src/terrace.js` anime les rameaux, le voilage, la lumière sur la mer, les ombres et le cheval. Le décor suit le temps écoulé pendant les séances.
- `src/expression.js` synchronise les clignements, le regard et le mouvement des mains avec la séance. Observer les ouvertures de bras de Force et douceur entre 2 min 36 et 3 min.
- `src/detail.js` calcule le coude pendant la bascule latérale, le retard des cheveux et les plis du débardeur. Le portrait assis sert de référence aux vues de face et de trois quarts.
- `src/passage.js` anime les huit dessins de `assets/passage.webp`. Dans Force et douceur, observer la descente à 2 min et le retournement à 6 min 35.
- `src/choreography.js` définit les transitions sur l’horloge du lecteur. Les changements de vue utilisent un fondu sur le décor. La pause restitue la pose à pleine opacité.
- `src/strength.js` anime la prise de planche, la respiration, le retour sur les genoux, le pont fessier et la marche allongée à partir de `assets/strength.webp`.
- `src/backup.js` valide les données à restaurer. `src/sw.js` conserve le lecteur hors connexion.

- `src/engine.js` définit le déroulé et le minutage. Les tests sont dans `tests/`.
- `src/pose.js` anime les deux vues peintes de Margaux à partir de `assets/margaux.webp` et `src/app.js` synchronise le lecteur.
- `src/table.js` anime les deux cycles de chat-vache, le passage en posture de l’enfant et le retour assis avec `assets/table.webp`.
- `src/floor.js` anime la séance assise à partir de `assets/assise.webp`. Le temps de lecture pilote les articulations sans remise à zéro lors des changements de consigne.
- `src/style.css` gère les formats portrait et paysage.
- `assets/` contient les illustrations compressées. `build.js` les intègre dans le HTML autonome.
- [Portrait](docs/visuels/01-Margaux.png) · [Terrasse](docs/visuels/02-Terrasse.png) · [Concept initial](docs/visuels/03-iPhone.png)
