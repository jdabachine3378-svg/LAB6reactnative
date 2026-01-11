# My Restaurant - SectionList

Application React Native utilisant Expo pour afficher un menu de restaurant organisé par sections avec `SectionList`.

## Description

Cette application affiche un menu de restaurant avec :
- Un en-tête fixe avec le nom du restaurant
- Une liste de plats organisée par sections (Appetizers, Main Dishes, Sides, Desserts)
- Un pied de page avec les informations de copyright

## Structure du projet

```
my-restaurant-sectionlist/
├── components/
│   ├── AppHeader.js      # En-tête de l'application
│   ├── AppFooter.js      # Pied de page
│   └── MenuItems.js      # Liste des plats avec SectionList
├── App.js                 # Point d'entrée principal
└── package.json
```

## Installation

1. Installer les dépendances :
```bash
npm install
```

## Lancement

Démarrer l'application :
```bash
npx expo start
```

Puis choisir votre plateforme :
- Appuyez sur `a` pour Android
- Appuyez sur `i` pour iOS
- Appuyez sur `w` pour Web

## Fonctionnalités

- Affichage du menu organisé par sections
- Utilisation de `SectionList` pour une performance optimale
- Styles cohérents avec les couleurs du thème
- Séparateurs entre les plats
- Footer intégré dans la liste scrollable

## Technologies utilisées

- React Native
- Expo
- SectionList

