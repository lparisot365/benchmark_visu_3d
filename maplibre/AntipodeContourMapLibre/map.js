
// Page Javascript qui définit le contenu de notre page
// avec les liens vers les sources

// ================================================================
// Initialisation des variables
// ================================================================

var map;       // Carte 1
var map2;      // Carte 2


var scale1;    // Barre d'échelle de la carte 1
var scale2;    // Barre d'échelle de la carte 2

var newBounds;
var newBounds2;

var synchronisationEnCours = false;


window.onload = function () {

    // ================================================================
    // Style OpenStreetMap commun aux deux cartes
    // ================================================================

    function createStyle() {
        return {
            version: 8,
            sources: {
                osm: {
                    type: 'raster',
                    tiles: [
                        'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
                    ],
                    tileSize: 256,
                    attribution: '&copy; OpenStreetMap contributors'
                }
            },
            layers: [
                {
                    id: 'osm-layer',
                    type: 'raster',
                    source: 'osm'
                }
            ]
        };
    }


    // ================================================================
    // Fonction pour ajouter le rectangle correspondant aux limites
    // de la carte
    // ================================================================

    function ajouterRectangle(carte, sourceId, layerId, couleur, bounds = null) {
        var coordinates;


        if (bounds === null) {
          // Valeurs par défaut si aucun bounds n'est fourni
          bounds = carte.getBounds();
        }

        if (Array.isArray(bounds)) {
          // bounds est un tableau de coordonnées [ [lng, lat], [lng, lat] ]
      
          coordinates = [
            [bounds[0][0], bounds[1][1]],
            [bounds[1][0], bounds[1][1]],
            [bounds[1][0], bounds[0][1]],
            [bounds[0][0], bounds[0][1]],
            [bounds[0][0], bounds[1][1]]
          ];
      
        } else {
          // bounds est un objet MapLibre LngLatBounds
      
          coordinates = [
            [bounds.getWest(), bounds.getSouth()],
            [bounds.getEast(), bounds.getSouth()],
            [bounds.getEast(), bounds.getNorth()],
            [bounds.getWest(), bounds.getNorth()],
            [bounds.getWest(), bounds.getSouth()]
          ];
      
        }

        const data_rect = {
            type: 'Feature',
            properties: {},
            geometry: {
                type: 'Polygon',
                coordinates: [coordinates]
            }
        };

        if (carte.getLayer(layerId)) {
          carte.removeLayer(layerId);
      }
    
      if (carte.getSource(sourceId)) {
        carte.removeSource(sourceId);
      }

        carte.addSource(sourceId, {
            type: 'geojson',
            data: data_rect
        });

        carte.addLayer({
            id: layerId,
            type: 'line',
            source: sourceId,
            paint: {
                'line-color': couleur,
                'line-width': 1,
                'line-opacity': 1
            }
        });
    };


    // ================================================================
    // Fonction pour charger le contour antipodal
    // ================================================================

    function ajouterContourAntipode(carte) {

        fetch('ContourMondeAntipode.geojson')

            .then(response => {

                if (!response.ok) {
                    throw new Error(
                        'Impossible de charger le fichier GeoJSON'
                    );
                }

                return response.json();
            })

            .then(data => {

                carte.addSource('antipode', {
                    type: 'geojson',
                    data: data
                });

                carte.addLayer({
                    id: 'antipode-layer',
                    type: 'line',
                    source: 'antipode',
                    paint: {
                        'line-color': '#ff7800',
                        'line-width': 5,
                        'line-opacity': 0.15
                    }
                });

            })

            .catch(error => {
                console.error('Erreur GeoJSON :', error);
            });
    }


    // ================================================================
    // Création de la carte 1
    // ================================================================

    function createMap() {

        map = new maplibregl.Map({

            container: 'map1',

            style: createStyle(),

            center: [2.349014, 48.864716],

            zoom: 4
        });


        // Attendre le chargement de la carte

        map.on('load', () => {

            // Ajouter le rectangle de la carte 1

            ajouterRectangle(
                map,
                'rectangle_map_1_src',
                'rectangle_map_1_layer',
                'red'
            );

            // Ajouter le contour antipodal

            ajouterContourAntipode(map);

        });


        map.on('error', event => {
            console.error('Erreur carte 1 :', event.error);
        });


        return map;
    }


    // ================================================================
    // Affichage de la carte 1
    // ================================================================

    function showMap() {

        map = createMap();


        // Barre d'échelle

        scale1 = new maplibregl.ScaleControl({
            maxWidth: 150,
            unit: 'metric'
        });

        map.addControl(scale1, 'bottom-left');


        // Contrôles de zoom et orientation

        const navigation1 = new maplibregl.NavigationControl({
            showCompass: true,
            showZoom: true
        });

        map.addControl(navigation1, 'top-right');


        return map;
    }


    // ================================================================
    // Création de la carte 2
    // ================================================================

    function createMap2() {

        map2 = new maplibregl.Map({

            container: 'map2',

            style: createStyle(),

            center: [-177.650986, -48.864716],

            zoom: 4
        });


        // Attendre le chargement de la carte

        map2.on('load', () => {

            // Ajouter le rectangle de la carte 2

            ajouterRectangle(
                map2,
                'rectangle_map_2_src',
                'rectangle_map_2_layer',
                '#07249f'
            );

            // Ajouter le contour antipodal

            ajouterContourAntipode(map2);

        });


        map2.on('error', event => {
            console.error('Erreur carte 2 :', event.error);
        });


        return map2;
    }


    // ================================================================
    // Affichage de la carte 2
    // ================================================================

    function showMap2() {

        map2 = createMap2();


        // Barre d'échelle

        scale2 = new maplibregl.ScaleControl({
            maxWidth: 150,
            unit: 'metric'
        });

        map2.addControl(scale2, 'bottom-left');


        // Contrôles de zoom et orientation

        const navigation2 = new maplibregl.NavigationControl({
            showCompass: true,
            showZoom: true
        });

        map2.addControl(navigation2, 'top-right');


        return map2;
    }


    // ================================================================
    // Affichage des deux cartes
    // ================================================================

    showMap();

    showMap2();




// Actualisation de la vue de la Map 1 selon la map 2

function newViewMap() {

 supprRect();

  var NewMapCenter = map2.getCenter(); 
  var lat = NewMapCenter.lat; 
  var lng = NewMapCenter.lng; 

  var latAnti = lat * (-1);

  var lngAnti;

  if (lng >= 0) {
      lngAnti = lng - 180; 
  }
  else {
      lngAnti = lng + 180; 
  }

  map.jumpTo({
      center: [lngAnti, latAnti]
  });

  adjustBounds();
}

// Actualisation de la vue de la Map 2 selon la map 1

function newViewMap2() {

 supprRect();

  var NewMapCenter = map.getCenter();

  var lat = NewMapCenter.lat;
  var lng = NewMapCenter.lng;

  var latAnti = lat * (-1);

  var lngAnti;

  if (lng >= 0) {
      lngAnti = lng - 180; 
  }
  else {
      lngAnti = lng + 180; 
  }

  map2.jumpTo({
      center: [lngAnti, latAnti]
  });

  adjustBounds();
}



// ================================================================
// Synchronisation des deux cartes MapLibre
// ================================================================


// Synchronisation de la carte 2 selon la carte 1
map.on('moveend', function () {

  if (synchronisationEnCours) return;

  synchronisationEnCours = true;

  newViewMap2();

  synchronisationEnCours = false;
});


// Synchronisation de la carte 1 selon la carte 2
map2.on('moveend', function () {

  if (synchronisationEnCours) return;

  synchronisationEnCours = true;

  newViewMap();

  synchronisationEnCours = false;
});


function adjustBounds(){
  zoom1 = map.getZoom();
  zoom2 = map2.getZoom();
  if (zoom1>zoom2){ //si l'échelle de la carte 1 est plus grande, i.e. on voit moins de choses sur la carte 1
    var bounds = map.getBounds();
    var lat1 = bounds.getNorth();
    var lng1 = bounds.getEast();
    var lat2 = bounds.getSouth();
    var lng2 = bounds.getWest();
    newBounds = [[lng2 + 180, -lat1], [lng1 + 180, -lat2]];
    newBounds2 = [[lng2 - 180, -lat1], [lng1 - 180, -lat2]];
    ajouterRectangle(map2, "rectangle_map_2_src", "rectangle_map_2_layer", "red", newBounds)
    ajouterRectangle(map2, "rectangle_map_2_bis_src", "rectangle_map_2_bis_layer", "red", newBounds2)

  }
  else { //si l'échelle de la carte 2 est plus grande, i.e. on voit moins de choses sur la carte 2
    var bounds = map2.getBounds();
    var lat1 = bounds.getNorth();
    var lng1 = bounds.getEast();
    var lat2 = bounds.getSouth();
    var lng2 = bounds.getWest();
    newBounds = [[lng2 - 180, -lat1], [lng1 - 180, -lat2]];
    newBounds2 = [[lng2 + 180, -lat1], [lng1 + 180, -lat2]];
    ajouterRectangle(map, "rectangle_map_1_src", "rectangle_map_1_layer", "red", newBounds)
    ajouterRectangle(map, "rectangle_map_1_bis_src", "rectangle_map_1_bis_layer", "red", newBounds2)

  }
}

function supprRect() {
  const rectangles = [
    ["rectangle_map_1_src", "rectangle_map_1_layer"],
    ["rectangle_map_1_bis_src", "rectangle_map_1_bis_layer"],
    ["rectangle_map_2_src", "rectangle_map_2_layer"],
    ["rectangle_map_2_bis_src", "rectangle_map_2_bis_layer"]
  ];

  [map, map2].forEach(carte => {
    rectangles.forEach(([sourceId, layerId]) => {
      if (carte.getLayer(layerId)) {
        carte.removeLayer(layerId);
      }
      if (carte.getSource(sourceId)) {
        carte.removeSource(sourceId);
      }
    });
  });
}

// Fin du Javascript



};