# SOLÉA — Le studio de Margaux

## 1. Intention

Sur iPhone, choisir un programme de plusieurs séances ou décider sur le moment, poser le téléphone, être guidée jusqu’au bout et garder une trace de son ressenti. Les gestes doivent rester lisibles à distance, en portrait et en paysage. L’ambiance méditerranéenne relie le portrait, la terrasse et le lecteur. Le décor reste au second plan pendant l’effort.

Ce document distingue les fonctions testables du prototype et les choix à valider avant une utilisation sportive. Les durées et mouvements du prototype servent à tester l’interface et le rythme des enchaînements. Aucune prescription sportive individualisée n’a été validée.

### Force et douceur · 10 minutes

| Début | Chapitre | Déroulé |
| --- | --- | --- |
| 0 min | Échauffement | Deux minutes debout |
| 2 min | Yoga assis | Installation de 30 secondes puis une minute en tailleur |
| 3 min 30 | Chat-vache | Installation de 30 secondes puis une minute à quatre pattes et en posture de l’enfant |
| 5 min | Renforcement | Installation de 30 secondes puis trois minutes de Renfo au tapis |
| 8 min 30 | Retour au calme | Retour assis de 30 secondes puis une minute en tailleur |

Renfo au tapis est aussi disponible séparément. La montée en planche, la respiration, la descente sur les genoux, le pont fessier et la marche allongée sont animés. En planche, les coudes et les pieds sont fixes. La montée commence quatre secondes avant le maintien. Le décompte est placé dans l’angle du décor.

La transition depuis les talons passe par la posture de l’enfant avant de revenir à quatre pattes. Le cadre reste fixe sur cette séquence pour maintenir les appuis au sol. À 2 min, la descente vers le tapis passe par une flexion, un appui de la main puis une assise avec un genou relevé avant le tailleur. À 6 min 35, le retournement commence sur les genoux et passe par un appui latéral puis la position couchée sur le côté. Renfo au tapis utilise le même retournement à 1 min 05.

Chaque passage utilise quatre illustrations intermédiaires. Des mouvements articulés et des fondus courts relient les poses. La rotation du buste et le changement de point de vue restent partiellement suggérés par les fondus. Lors d’une pause, le lecteur présente le dessin dominant pour éviter deux silhouettes superposées. Les deux séances libres alimentent le journal sans avancer le parcours.

Le profil permet de sauvegarder localement le journal et le parcours au format JSON. Le fichier contient les ressentis en clair et exclut la séance en cours et les réglages. La restauration demande confirmation avant remplacement.

### Terrasse méditerranéenne

Les deux illustrations d’origine ont des cadrages distincts. Chaque scène possède ses propres repères pour les branches, la toile, le cheval et les reflets. La brise anime les feuilles puis les ombres avec un retard de 0,35 seconde. Le voilage reste fixé aux extrémités. Les oreilles du cheval bougent séparément et la tête s’incline par intermittence.

Le décor est actualisé au maximum 24 fois par seconde. Dans le lecteur, il suit la pause, les sauts et la reprise de la séance. Le choix « Terrasse fixe » du profil reste sur l’appareil. La préférence système de réduction des animations arrête le décor en conservant les démonstrations. Tester la fluidité et la consommation sur iPhone réel.

### Lumière de la terrasse

Par défaut, l’heure locale de l’appareil détermine les transitions, sans géolocalisation. Les horaires sont des choix artistiques identiques toute l’année. Le matin apparaît progressivement de 5 h à 7 h 30. De 8 h à 11 h, la lumière rejoint celle de l’illustration d’origine. La lumière dorée apparaît de 15 h 30 à 18 h 30, puis le bleu du soir et les lanternes prennent le relais jusqu’à 21 h. L’ambiance nocturne reste stable jusqu’à 5 h.

L’application vérifie l’heure toutes les 15 secondes sur les écrans actifs. Le chronomètre des mouvements reste indépendant. Le profil propose un aperçu et quatre ambiances fixes en plus du mode automatique. Les choix sont conservés dans le navigateur. Les réglages de réduction des animations préservent les couleurs et désactivent le fondu de sélection.

### Continuité du personnage

Sur la vue latérale du retournement, la hanche et les appuis au sol restent fixes. La position du coude au premier plan découle des longueurs du bras et de l’avant-bras. Les changements de perspective entre les dessins utilisent encore de courts fondus.

Les traits de face et de trois quarts reprennent le portrait assis, aligné sur les yeux avec une échelle uniforme. Les profils conservent leurs dessins propres. Le mouvement des cheveux dépend des angles de tête pendant les 460 millisecondes précédentes. Les plis suivent la respiration et l’inclinaison. Sur le dos, la respiration reste continue entre le pont, la récupération et la marche.

Le lecteur anime les paupières selon une série irrégulière répétée toutes les 61 secondes. Les deux images d’un fondu suivent la même horloge. Les sourcils et les commissures du sourire varient légèrement. En tailleur, le regard suit le bras levé. Le poignet, le pouce et les deux segments du groupe de doigts se relâchent pendant les levées. Le mouvement supplémentaire cesse quand la main reprend appui.

Pour la recette sur iPhone, contrôler les raccords du cou et des épaules, la visibilité des doigts et la fluidité du retournement entre 6 min 41 et 6 min 45 dans Force et douceur.

## 2. Parcours utilisatrice

| Étape | Prototype interactif | Version cible |
| --- | --- | --- |
| Accueil | Reprise prioritaire, prochaine séance ou découverte, accès à l’essai | Énergie du jour, suggestions selon le temps disponible |
| Bilan de départ | Choix de la première discipline, de la durée et des pauses | Objectifs, expérience par pratique, disponibilités, matériel, mouvements à exclure |
| Parcours | Six rendez-vous libres de date, alternance de trois thèmes, avancement enregistré | Calendrier modifiable, semaines de progression et récupération |
| Studio | Séance ponctuelle sans incidence sur le parcours | Zones corporelles, intensité, exclusions, matériel, favoris et remplacement |
| Préparation | Durée précise, étapes déroulantes, consignes, précautions | Aperçu animé de chaque exercice, variantes et matériel avant départ |
| Lecteur | Animation de face et de profil, temps restant, coaching enregistré et sons de nature facultatifs, pause, retour, saut, conseils | Décompte sonore, nombre de séries et de répétitions, options d’accessibilité |
| Bilan | Ressenti, effort, gêne facultatifs. Temps effectif, statut, journal et graphique hebdomadaire | Note libre, filtres et évolution mensuelle |
| Profil | Voix, accès au parcours, suppression locale, export et restauration | Personnalisation, préférences audio et confidentialité |

## 3. Règles à préserver

### Avant la séance

- Toujours proposer une séance ponctuelle sans inscription. Une séance commencée se reprend en pause. Il faut la terminer ou l’abandonner avant d’en lancer une autre.
- Afficher la durée totale, les éventuels accessoires et les précautions avant le départ. Prévoir une alternative ou expliquer qu’aucune combinaison ne correspond si les filtres sont incompatibles.
- Le calendrier futur permet de déplacer une séance sans doubler une charge après une absence. Le bloc, le surf, le snowboard et l’équitation peuvent être consignés manuellement. Aucun accès automatique à une montre dans le prototype.

### Yoga au sol · Du chat à l’enfant

La séance « Chat-vache » dure une minute et se regarde de profil. Elle est disponible depuis l’accueil et le Studio, indépendamment de la séance en tailleur. Le bilan s’enregistre dans le journal sans avancer le parcours.

| Temps | Mouvement |
| --- | --- |
| 0 à 6 s | Installation à quatre pattes |
| 6 à 30 s | Deux cycles de chat-vache, six secondes par phase |
| 30 à 36 s | Retour au dos neutre |
| 36 à 48 s | Recul du bassin puis posture de l’enfant |
| 48 à 60 s | Redressement puis assise sur les talons |

La colonne est animée par segments. Les genoux restent fixes et les poignets gardent leur point d’appui pendant les cycles. Les mains glissent ensuite vers l’avant puis quittent le tapis au redressement. Les contrôles numériques portent sur la continuité des positions. Les amplitudes et les consignes restent à valider avec un professionnel.

### Yoga au sol · Au rythme du souffle

Depuis l’accueil ou le Studio, la séance assise se déroule de face, en miroir. Les indications gauche et droite désignent le côté de la personne qui regarde l’écran. La voix facultative lit uniquement la consigne. La séance est enregistrée dans le journal et compte dans les minutes de pratique. Elle est indépendante du parcours et de l’essai debout.

| Temps | Mouvement |
| --- | --- |
| 0 à 6 s | Installation en tailleur |
| 6 à 18 s | Ouverture puis descente des deux bras |
| 18 à 36 s | Bras gauche, inclinaison à droite, retour au centre |
| 36 à 54 s | Bras droit, inclinaison à gauche, retour au centre |
| 54 à 60 s | Retour au calme |

Les dix consignes durent six secondes chacune. L’animation suit le temps total de la séance pour garder un mouvement continu entre les étapes. Le bassin reste fixe. Le coude du côté de l’appui se plie pendant que le poignet reste en place. La pause arrête le mouvement, la reprise conserve le même instant et les commandes de navigation vont directement au début de l’étape demandée.

### Construction et minutage

Le parcours de démonstration tourne entre yoga debout, renforcement et séance mixte, deux fois chacun. Le choix du premier thème détermine l’ordre. Le contenu n’augmente pas encore en difficulté.

| Phase | Essai de 60 s | Format de 5, 8 ou 10 minutes |
| --- | --- | --- |
| Mise en route | 6 s d’ancrage | 30 s d’ancrage puis 30 s de mobilisation |
| Corps | 16 s de bras, 4 s de pause, 12 s de flexion, 4 s de pause, 10 s sur pointes | 3, 6 ou 8 cycles d’une minute. Chaque cycle contient 40 s de mouvement et 20 s de pause ou 30 s de chaque |
| Fin | 8 s de retour au calme | 30 s d’ancrage et 30 s de retour au calme |

Le temps écoulé repose sur une horloge monotone. Le chronomètre, le geste et la voix suivent la même étape. La pause arrête le mouvement et la voix. Lire un conseil suspend la séance. Si la page passe en arrière-plan, la lecture se met en pause et mémorise sa position. Le verrouillage de l’écran est découragé par une demande de maintien en éveil lorsque le navigateur le permet. Si le navigateur ferme brutalement la page, seule la dernière sauvegarde est récupérable.

### À la fin

- Le temps enregistré comprend les pauses programmées. Les pauses manuelles et les étapes sautées ne sont pas ajoutées. Un passage répété compte dans le temps de pratique.
- Valider uniquement la prochaine séance du parcours, terminée sans saut et enregistrée. Explorer un autre rendez-vous reste possible en séance libre. L’essai figure dans le journal et reste exclu des totaux.
- En cas de gêne, inviter à interrompre le geste. Ne jamais en déduire un diagnostic. Pour la version cible, ne pas proposer automatiquement de hausse d’intensité après une gêne.
- Recréer un parcours ne supprime pas le journal. Tout effacement des données nécessite une confirmation.

## 4. Contenus à produire avant la première version sportive

Commencer par une bibliothèque d’environ 30 gestes validés, puis élargir selon l’usage. Pour chaque fiche, préparer le nom, les objectifs, la zone, le niveau, le matériel, les positions de départ et de fin, les consignes, la respiration, les erreurs, les précautions, les variantes, le côté et le tempo. Préciser le statut éditorial, la personne qui a contrôlé le mouvement et la date de révision. N’inclure dans les séances définitives que les contenus approuvés.

Le prototype anime la montée des bras, la flexion et la montée sur pointes. Les autres étapes utilisent une respiration discrète. Le lecteur dessine Margaux sur un canevas de 1 080 × 1 080 pixels à partir de deux vues peintes, de face pour l’ouverture latérale des bras et de profil pour les jambes. Les articulations sont calculées à partir de la position des pieds. Chaque série comporte un nombre entier de cycles pour revenir à la position de départ avant la fin du temps imparti. Le pied pivote autour de l’avant-pied pour la montée sur pointes. Le moteur ne détecte ni la posture réelle ni les répétitions. Vérifier les amplitudes, appuis, articulations et transitions avec un professionnel avant diffusion. Pour comparaison, consulter les [illustrations du NHS sur les flexions et les montées sur pointes](https://www.nhs.uk/live-well/exercise/strength-exercises/).

Objectif de durée après validation : 5, 10, 15, 20, 30, 45 et 60 minutes. Prévoir des séries alternées droite/gauche et des transitions debout/sol explicites. Le moteur doit choisir uniquement parmi des blocs approuvés et respecter les exclusions avant de calculer les temps. Ne jamais raccourcir arbitrairement un mouvement ou sa récupération pour rentrer dans une durée.

## 5. Données et déploiement

- Le prototype fonctionne sans serveur applicatif. La compilation Node produit un HTML autonome dans `dist`. Netlify doit servir uniquement ce répertoire via HTTPS. La publication du dépôt ne constitue pas un déploiement.
- Stockage local du navigateur sous `solea.v1`. Données conservées sur l’appareil, sans compte, statistiques externes ou synchronisation. Les données ne suivent pas un changement d’appareil ou de domaine. Le comportement depuis un fichier local varie selon le navigateur.
- Les consignes françaises et les ambiances de Sound sont intégrées au fichier HTML. Aucune donnée de séance ne part vers un service vocal. La voix et la nature se règlent indépendamment dans le profil et le lecteur, avec mémorisation locale. Les deux sont désactivées au départ.
- La mer reste en fond sonore. Les oiseaux du matin, les cigales de journée, le clapot de fin de journée et les grillons du soir suivent les mêmes fondus que la lumière. Une lumière choisie manuellement fixe aussi l’ambiance.
- Les consignes suivent le début des gestes. Pour les bras debout, la première descente a sa propre consigne. Les cycles suivants se déroulent en silence vocal. Une relance accompagne les quatre dernières secondes avant la planche. La pause suspend aussi le son. Après rechargement, une consigne passée ne repart pas en plein geste.
- Ne pas versionner de photographies personnelles, d’historique, de date de naissance ou de secrets. L’illustration approuvée est publique. Le journal reste accessible à toute personne disposant de la session du navigateur.
- Le site HTTPS fournit un manifeste, des icônes et un cache versionné après ouverture en ligne. Tester l’installation et la mise à jour sur iPhone. Vérifier la lisibilité à deux mètres, VoiceOver, la taille du texte et la réduction des animations.
- Garmin et l’assistant conversationnel restent optionnels. Étudier l’accès officiel, l’accord de l’utilisatrice et la révocation avant toute connexion.

## 6. Recette et décision de mise en service

| Scénario | Résultat attendu |
| --- | --- |
| Essai sans configuration | Bilan après 60 secondes de lecture active |
| Choix de 8 minutes avec pauses longues | Total de 480 secondes, dont 6 cycles de 60 secondes |
| Pause, conseil, rotation puis reprise | Aucun temps perdu, même étape |
| Fermeture via la croix puis rechargement | Reprise volontaire au dernier point enregistré |
| Séance écourtée ou saut | Bilan partiel, progression du parcours inchangée |
| Prochaine séance intégrale | Un seul incrément après enregistrement |
| Séance libre pendant un parcours | Le prochain rendez-vous reste identique |
| Stockage refusé, voix ou maintien en éveil indisponibles | Guidage visuel utilisable, information si le stockage échoue |
| Téléphone réel | Vérifier appel entrant, mise en veille, reprise et audio avec et sans écouteurs |

Avant utilisation régulière, faire valider les gestes, les durées, les exclusions et les textes par un professionnel qualifié. Faire ensuite un essai accompagné sur l’iPhone cible. Les séances longues, les programmes spécialisés et les connexions externes viennent après cette étape.
