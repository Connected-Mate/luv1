# ANY LUV1 en 3D

[Ouvrir le studio](https://connected-mate.github.io/luv1/) · [Voir le coffre ouvert](https://connected-mate.github.io/luv1/#v1.u2s.v2s.w2s)

Configurateur indépendant de la moto électrique à coffre central de 120 L. La page affiche directement la moto. On peut la faire pivoter, zoomer et toucher les pièces. Les deux portes standard et la trappe disposent chacune d’un curseur d’ouverture. La fiche technique recalcule l’encombrement de la maquette avec les accessoires montés.

## Essayer la moto chez soi

- Sur iPhone et iPad compatibles, ouvrir **Voir chez moi** dans Safari puis **Placer à taille réelle**. Le fichier USDZ reprend la configuration à l’échelle de la maquette. Les versions compatibles de [Coup d’œil](https://developer.apple.com/videos/play/wwdc2024/10105/) proposent des variantes pour les ouvertures, les teintes, les feux et le retrait des accessoires montés. Les positions comprennent la fermeture, la mi-course, l’ouverture complète et la position choisie sur la page. Pour ajouter une pièce différente, revenir au studio puis relancer le placement.
- Sur un appareil compatible avec WebXR, la détection du sol et la superposition des commandes, choisir **Placer au sol**. Orienter la caméra vers une zone dégagée puis toucher **Placer ici**. Les réglages du studio restent disponibles. La session nécessite HTTPS et l’autorisation du navigateur.
- Depuis un ordinateur, scanner le code QR pour reprendre la configuration sur un téléphone, ou télécharger l’USDZ. **Essayer sur une photo** permet aussi de placer et de régler la moto à la main. Ce montage ne mesure pas la pièce.
- Les documents USDZ, images PNG et codes QR sont produits dans le navigateur. Les photos restent sur l’appareil. Le fragment du lien encode les couleurs, les pièces et les ouvertures. Les réglages effectués dans la visionneuse native d’Apple ne sont pas renvoyés au site.

## Fidélité et sources

[ANY Mobility](https://www.rideany.com/fr/join-community) présente le [LUV1 et ses options](https://www.rideany.com/fr/configurator). Les maillages, textures et marques restent hébergés par ANY. Le navigateur charge les ressources utiles depuis son CDN public, référencées dans [src/sources.js](src/sources.js). Leur disponibilité dépend du constructeur. Aucun modèle de moto n’est inclus dans le dépôt.

Les géométries sont conservées en mètres avec les pivots et pistes de rotation fournis. Le mouvement de la trappe ajourée, sans piste propre, reprend la course de la trappe pleine sur son pivot. Les poches suivent l’angle de la porte. L’éclairage, les matériaux et les teintes libres sont des choix de visualisation. Les combinaisons proposées ne garantissent pas la disponibilité commerciale.

La [fiche constructeur de décembre 2026](https://www.datocms-assets.com/196652/1796986174-any_luv1_specsheet_december_2026_v4-1_print.png) indique 220 × 72 × 127 cm. La maquette par défaut mesure environ 214 × 76 × 127 cm. Le studio conserve la géométrie publiée sans la déformer. Les mesures de la maquette et l’affichage en réalité augmentée sont indicatifs. Le modèle de série peut évoluer.

## Développement

Prérequis de compilation et de test local — Node.js 22 ou plus récent, npm et Python 3. Pour le test navigateur, installer Chrome et disposer d’un accès au CDN d’ANY.

```sh
npm ci
npm test
npm run build
npm run test:browser
npm run serve
```

Le serveur de développement écoute sur [127.0.0.1:8021](http://127.0.0.1:8021). Les tests navigateur lancent leur propre serveur éphémère. On peut aussi vérifier un déploiement avec `STUDIO_URL=https://connected-mate.github.io/luv1/ npm run test:browser`. Le scénario WebXR utilise un plan virtuel pour vérifier l’interface et la conservation des réglages. La précision du suivi physique nécessite un appareil réel.

Sur macOS 15 ou ultérieur avec le SDK Apple, télécharger l’USDZ de la version standard fermée et lancer `swift tests/realitykit.swift /chemin/vers/ANY-LUV1.usdz`. Ce test charge le catalogue natif de RealityKit et vérifie l’échelle de départ, les ouvertures et le retrait du pare-brise.

Le site statique est compilé depuis `src/` dans `docs/`. GitHub Pages publie ce dossier sur la branche `main`. Le rendu WebGL s’arrête au repos. La création USDZ utilise un worker chargé à la demande. Les [licences des bibliothèques et de la police](docs/licenses.txt) sont livrées avec le site.
