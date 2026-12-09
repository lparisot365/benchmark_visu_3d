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



# 3. Installation dans le site

## 3.1. Importation du CSS et du JavaScript de MapLibre

Pour intégrer MapLibre GL JS dans un site web, il est possible de récupérer directement les fichiers CSS et JavaScript depuis un CDN (*Content Delivery Network*).

Dans cet exemple, on utilise la version **5.6.2** de MapLibre GL JS.

**Importation du CSS :**

```html
<link
    href="https://unpkg.com/maplibre-gl@5.6.2/dist/maplibre-gl.css"
    rel="stylesheet"
/>
```

**Importation du JavaScript :**

```html
<script
    type="text/javascript"
    src="https://unpkg.com/maplibre-gl@5.6.2/dist/maplibre-gl.js">
</script>
```

Ces deux fichiers permettent respectivement de gérer :
- Le CSS : l'apparence et le style des éléments de la carte.
- Le JavaScript : la création de la carte, la gestion des données et les interactions.

Il est également possible de télécharger ces fichiers et de les intégrer directement dans le projet, plutôt que de dépendre d'un CDN.

---

## 3.2. Création d'une carte

La création d'une carte se fait à l'aide de la classe `maplibregl.Map`.

Il faut notamment définir :
- **container** : l'identifiant de l'élément HTML qui accueillera la carte.
- **center** : les coordonnées géographiques du centre de la carte, sous la forme `[longitude, latitude]`.
- **zoom** : le niveau de zoom initial.

Exemple :

```javascript
const map = new maplibregl.Map({
    container: 'map1',
    center: [2.349014, 48.864716], // Centre de la carte : Paris
    zoom: 4 // Niveau de zoom initial
});
```

**Remarque :** Les coordonnées sont exprimées dans l'ordre `[longitude, latitude]` et non `[latitude, longitude]`.

---

## 3.3. Ajout d'éléments à la carte

L'ajout d'éléments sur une carte MapLibre se fait en deux étapes :

1. Définir une source de données (*Source*).
2. Ajouter une couche de visualisation (*Layer*) utilisant cette source.

### 3.3.1. Définition d'une source de données

Une source définit les données qui seront utilisées pour alimenter la carte.

La méthode `map.addSource()` permet d'ajouter une source à la carte.

```javascript
map.addSource("nom_source", {
    type: "...",
    data: "..."
});
```

Les principaux types de sources disponibles sont :

| Type | Description |
|---|---|
| `geojson` | Données géographiques au format GeoJSON. |
| `vector` | Tuiles vectorielles (MVT, notamment). |
| `raster` | Tuiles raster (images). |
| `raster-dem` | Données raster d'altitude, utilisées notamment pour le relief. |
| `image` | Image géoréférencée à partir de coordonnées géographiques. |

**Exemple : source GeoJSON**

Pour une source GeoJSON, on utilise la propriété `data` pour indiquer les données à afficher.

```javascript
map.addSource('routes', {
    type: 'geojson',
    data: './data/routes.geojson'
});
```

**Exemple : source vectorielle ou raster**

Pour les sources vectorielles et raster, on utilise généralement la propriété `tiles`, qui contient les URL des tuiles.

```javascript
map.addSource('routes', {
    type: 'vector',
    tiles: [
        'https://exemple.com/tiles/{z}/{x}/{y}.pbf'
    ],
    minzoom: 0,
    maxzoom: 14
});
```

Pour une source raster, la structure est similaire, mais les URL correspondent à des images.

```javascript
map.addSource('raster-source', {
    type: 'raster',
    tiles: [
        'https://exemple.com/tiles/{z}/{x}/{y}.png'
    ],
    tileSize: 256
});
```

**Exemple : image géoréférencée**

Une source de type `image` permet d'afficher une image positionnée géographiquement.

```javascript
map.addSource('image', {
    type: 'image',
    url: './data/image.png',
    coordinates: [
        [2.30, 48.90], // Coin supérieur gauche
        [2.40, 48.90], // Coin supérieur droit
        [2.40, 48.85], // Coin inférieur droit
        [2.30, 48.85]  // Coin inférieur gauche
    ]
});
```

Les coordonnées définissent les quatre coins de l'image dans l'ordre attendu par MapLibre.

### 3.3.2. Ajout d'une couche de visualisation (Layer)

Une fois la source définie, il faut ajouter une couche pour déterminer comment les données seront représentées sur la carte.

La méthode `map.addLayer()` permet de créer une couche.

```javascript
map.addLayer({
    id: 'nom_layer',
    type: '...',
    source: 'nom_source',
    paint: {
        // Propriétés visuelles
    }
});
```

Une couche définit notamment :
- **id** : identifiant unique de la couche.
- **type** : type de représentation graphique.
- **source** : source de données utilisée.
- **paint** : propriétés graphiques (couleurs, opacité, épaisseur, hauteur, etc.).

#### Les principaux types de couches disponibles

| Type de couche | Description |
|---|---|
| `fill` | Remplir des polygones avec une couleur ou un motif. |
| `line` | Tracer des lignes et les contours de géométries. |
| `circle` | Afficher des cercles, notamment pour représenter des points. |
| `symbol` | Afficher des symboles, des icônes ou du texte. |
| `raster` | Afficher des images raster. |
| `fill-extrusion` | Créer des objets 3D à partir de polygones, notamment des bâtiments. |
| `heatmap` | Représenter la densité de points sous forme de zones colorées. |
| `hillshade` | Représenter les ombres et le relief à partir d'une source `raster-dem`. |

---

## 3.4. Exemple : affichage de bâtiments en 3D

MapLibre permet de représenter des bâtiments en trois dimensions grâce au type de couche `fill-extrusion`.

Cette couche transforme des polygones 2D en volumes 3D en leur attribuant une hauteur.

Exemple :

```javascript
map.addLayer({
    id: 'buildings-3d',
    type: 'fill-extrusion',
    source: 'buildings',

    paint: {
        'fill-extrusion-color': '#aaaaaa',

        'fill-extrusion-height': [
            'get',
            'hauteur'
        ],

        'fill-extrusion-base': 0
    }
});
```

**Explication des principales propriétés :**

- `fill-extrusion-color` : définit la couleur des bâtiments.
- `fill-extrusion-height` : définit la hauteur des bâtiments. Ici, la valeur est récupérée depuis la propriété `hauteur` de chaque élément de la source GeoJSON.
- `fill-extrusion-base` : définit la hauteur de départ de l'extrusion. Ici, elle est fixée à 0.

La hauteur de chaque bâtiment peut ainsi être définie individuellement à partir des attributs présents dans les données sources.

Cela permet notamment de représenter des bâtiments à partir de données géographiques contenant leurs emprises au sol et leurs hauteurs.


## 3.5: Ajout option sur la carte

### Ajouter la barre d'échelle
  const scale1 = new maplibregl.ScaleControl({
      maxWidth: 150,
      unit: 'metric'
  });

  map.addControl(scale1, 'bottom-left');

### Ajouter les contrôles de zoom et d'orientation
  const navigation = new maplibregl.NavigationControl({
      showCompass: true,
      showZoom: true
  });

  map.addControl(navigation, 'top-right');


### Selection des different fond de carte


Dans MapLibre, l'équivalent de L.control.layers() existe sous la forme d'un contrôle à créer soi-même : MapLibre ne propose pas directement de sélecteur de fonds de carte intégré comme Leaflet.


Il faut pour supprimer un element d'un carte supprimer sa source et le layer

Il faut utiliser les identifiants defini pour chaque layer au lieu de l'objet directement

