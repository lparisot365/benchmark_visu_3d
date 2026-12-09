# BENCHMARK: MAPLIBRE

**Auteur :** Laura Parisot

---

## 1. Introduction

### 1.1. Objectif du document

Ce document se place dans le cadre du benchmark sur les outils de visualisation 3D et présente ici **MapLibre**.

L'idée est de tester la solution MapLibre avec l'objectif de monter des démos (en local) sur différentes données, et de faire un retour utilisateur ayant des connaissances en développement mais restant novice dans le développement web 3D.

Cela permet de juger de la prise en main de l'outil de ce point de vue-là. Ce document jugera aussi de la facilité pour les outils IA d'implémenter MapLibre dans le cadre du développement web, et de voir s'ils arrivent facilement à produire un résultat correct.

### 1.2. Qu'est-ce que MapLibre ?

MapLibre est une **organisation open source** spécialisée dans les outils de cartographie. Elle propose plusieurs solutions pour la création, l'affichage et la gestion de cartes géographiques.

- **Bibliothèques graphiques :**
  - **MapLibre GL JS** : Librairie **TypeScript open source** permettant de publier des cartes interactives sur un site web.
  - **MapLibre Native** : Librairie conçue pour afficher des cartes dans des **applications embarquées** (mobile, bureau, etc.).

- **Serveurs de cartes et outils :**
  - **Martin** : Générateur de **tuiles vectorielles (MVT - Map Vector Tiles)** à partir de données **PostGIS**. Il peut également utiliser des tuiles au format **PMTiles** ou **MBTiles**.
  - **Maputnik** : Outil de conception et de style pour les cartes vectorielles.

**Liens utiles :**

- GitHub de l'organisation : https://github.com/maplibre
- Site officiel : https://maplibre.org/

---

## 2. MapLibre GL JS

**MapLibre GL JS** est une bibliothèque TypeScript open source permettant d'afficher et de manipuler des cartes interactives dans un navigateur web.

Elle utilise **WebGL** pour exploiter les capacités du GPU et assurer le rendu graphique des cartes.

MapLibre GL JS prend en charge différentes sources de données :
- Tuiles vectorielles (MVT et MLT).
- Tuiles raster.
- Données GeoJSON.
- Données d'altitude pour la représentation du relief.

L'apparence de la carte est définie par un document JSON structuré selon la **MapLibre Style Specification**. Ce document décrit notamment :
- Les sources de données utilisées.
- Les couches à afficher (*layers*).
- Les propriétés visuelles des différentes couches (couleurs, épaisseurs, opacité, etc.).
- Certains paramètres de représentation de la carte.

MapLibre GL JS propose également des fonctionnalités de visualisation 3D, notamment l'affichage de bâtiments extrudés, de terrains avec relief et d'une représentation du globe terrestre. Il est aussi possible d'intégrer des objets 3D externes.

Il existe une bibliothèque complémentaire appelée **MapLibre Native**, destinée à intégrer des cartes interactives dans des applications mobiles, desktop ou des systèmes embarqués.




# Installation dans le site

## CSS
Pour le CSS directement depuis le site web

<link
    href="https://unpkg.com/maplibre-gl@5.6.2/dist/maplibre-gl.css"
    rel="stylesheet"
/>  <!-- AJOUT MALIBRE-->

