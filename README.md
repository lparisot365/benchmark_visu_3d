# benchmark_visu_3d
Benchmark "premiers pas" des solutions de visu 3D. L'idée étant de tester différentes solutions avec l'objectif de monter des démos (en local) sur différentes données, et des retours utilisateurs.

Les solutions : 
iTowns (https://github.com/iTowns/itowns) 
Cesium (https://github.com/cesiumgs/cesium)
MapLibre (https://github.com/maplibre)
Isard (https://ideal-adventure-zqn6y6p.pages.github.io/)

Les scénarios à tester :  affichage Lidar HD (ou nuages de points),  3dTiles, vector tiles, flux wms/wmts, ... 


### La base du Benmark: AntipodeContour avec Leaflet


Lors d'un projet pour l'ENSG, il a été developpé un site web permmetant d'afficher 2 cartes interactive et liée entre elle.
Les carte sont affichée via module leaflet

Ainsi pour ce benchmark, on mettra en place de remplacer le code actuelle par les divers solution à tester. Il y a également application sur ce site de duvers scenario pour evaluer la prise en man

![Capture écran site init](site_web_init/AntipodeContour/src/images/visu_site_web_init.png)