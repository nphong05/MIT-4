var map = L.map('map', {
  center: [42.360001, -71.092003],
  zoom: 20,
});


// Search Addresses
L.Control.geocoder({
  defaultMarkGeocode: false
})
  .on('markgeocode', function(e) {
    map.fitBounds(e.geocode.bbox);
  })
  .addTo(map);

map.locate({ setView: true, maxZoom: 18 });

map.on('locationfound', function(e) {
  L.marker(e.latlng).addTo(map)
    .bindPopup("You are here").openPopup();
});


//Scale bar
L.control.scale().addTo(map);

// --- Basemap options ---
var Satellite = L.tileLayer(
  'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
  { attribution: 'Tiles © Esri' }
);

var CartoLight = L.tileLayer(
  'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png',
  { attribution: '&copy; OpenStreetMap contributors & CARTO' }
);

var CartoDark = L.tileLayer(
  'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
  { attribution: '&copy; OpenStreetMap contributors & CARTO' }
);

var StamenTerrain = L.tileLayer(
  'https://stamen-tiles.a.ssl.fastly.net/terrain/{z}/{x}/{y}.jpg',
  { attribution: 'Map tiles by Stamen Design — Data © OpenStreetMap' }
);


var EsriTopo = L.tileLayer(
  'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}',
  { attribution: 'Tiles © Esri' }
);

var EsriSat = L.tileLayer(
  'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
  { attribution: 'Tiles © Esri' }
);

// Default basemap
Satellite.addTo(map);

// You can add or remove basemaps here. A button will appear top right of map to toggle.
var baseMaps = {
  "Satellite (Esri)": EsriSat,
  "CARTO Light": CartoLight,
  "CARTO Dark": CartoDark,
  "Stamen Terrain": StamenTerrain,
  "Esri Topo": EsriTopo
};

L.control.layers(baseMaps).addTo(map);


//// adding shapes to the map


// Make a simple circle
var circle = L.circle([39.983219999796114, -75.15256557830536], {
    color: 'red',
    fillColor: '#f03',
    fillOpacity: 0.5,
    radius: 5
}).addTo(map);

// Make a shape
var polygon = L.polygon([
    [42.35927026689047, -71.09340341117797],
    [42.35939017636778, -71.09304801851583],
    [42.35913747430821, -71.09290653200276],
    [42.35904828510392, -71.09325521914297]
]).addTo(map);

polygon.bindPopup ("MIT School of Engineering");

// Make a shape
var polygon = L.polygon([
    [42.35839966020256, -71.09502867580724],
    [42.35825837556312, -71.0952484710741],
    [42.35804674995265, -71.09539450989091],
    [42.35797387209401, -71.09509105260923],
    [42.35799489456191, -71.09478569871953],
    [42.3581672785334, -71.09480466479964],
    [42.3583200411698, -71.09490328841619],
    [42.358395535428855, -71.09502468868006]
]).addTo(map);

polygon.bindPopup ("MIT Kresge Auditorium");

// Add a marker
L.marker([39.983219999796114, -75.15356557830536]).addTo(map);

L.circle([42.36068146778428, -71.09113857156453], {
	radius: 18,
	color: "yellow"
	}).addTo(map)
	.bindPopup("MIT Banana Lounge");

L.circle([42.359222716164524, -71.08907761436346], {
	radius: 18,
	color: "brown"
	}).addTo(map)
	.bindPopup("Hayden Cafe")