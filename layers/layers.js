var wms_layers = [];


        var lyr_Mapatopogrfico_0 = new ol.layer.Tile({
            'title': 'Mapa topográfico',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://services.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}'
            })
        });

        var lyr_GoogleHybrid_1 = new ol.layer.Tile({
            'title': 'Google Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });

        var lyr_GoogleSatellite_2 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_LIFEHumedalESSEOBirdLife_3 = new ol.format.GeoJSON();
var features_LIFEHumedalESSEOBirdLife_3 = format_LIFEHumedalESSEOBirdLife_3.readFeatures(json_LIFEHumedalESSEOBirdLife_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LIFEHumedalESSEOBirdLife_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LIFEHumedalESSEOBirdLife_3.addFeatures(features_LIFEHumedalESSEOBirdLife_3);
var lyr_LIFEHumedalESSEOBirdLife_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LIFEHumedalESSEOBirdLife_3, 
                style: style_LIFEHumedalESSEOBirdLife_3,
                popuplayertitle: 'LIFEHumedalES SEOBirdLife',
                interactive: true,
                title: '<img src="styles/legend/LIFEHumedalESSEOBirdLife_3.png" /> LIFEHumedalES SEOBirdLife'
            });
var format_LIFEHumedalESSEOBirdLifePuntos_4 = new ol.format.GeoJSON();
var features_LIFEHumedalESSEOBirdLifePuntos_4 = format_LIFEHumedalESSEOBirdLifePuntos_4.readFeatures(json_LIFEHumedalESSEOBirdLifePuntos_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LIFEHumedalESSEOBirdLifePuntos_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LIFEHumedalESSEOBirdLifePuntos_4.addFeatures(features_LIFEHumedalESSEOBirdLifePuntos_4);
var lyr_LIFEHumedalESSEOBirdLifePuntos_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LIFEHumedalESSEOBirdLifePuntos_4, 
                style: style_LIFEHumedalESSEOBirdLifePuntos_4,
                popuplayertitle: 'LIFEHumedalES SEOBirdLife (Puntos)',
                interactive: false,
                title: '<img src="styles/legend/LIFEHumedalESSEOBirdLifePuntos_4.png" /> LIFEHumedalES SEOBirdLife (Puntos)'
            });

lyr_Mapatopogrfico_0.setVisible(true);lyr_GoogleHybrid_1.setVisible(true);lyr_GoogleSatellite_2.setVisible(true);lyr_LIFEHumedalESSEOBirdLife_3.setVisible(true);lyr_LIFEHumedalESSEOBirdLifePuntos_4.setVisible(true);
var layersList = [lyr_Mapatopogrfico_0,lyr_GoogleHybrid_1,lyr_GoogleSatellite_2,lyr_LIFEHumedalESSEOBirdLife_3,lyr_LIFEHumedalESSEOBirdLifePuntos_4];
lyr_LIFEHumedalESSEOBirdLife_3.set('fieldAliases', {'Provincia': 'Provincia', 'Enclave': 'Enclave', 'Masa': 'Masa', 'COD': 'COD', 'COD_WP4': 'COD_WP4', 'OrgnLimite': 'OrgnLimite', 'Shape_Area': 'Shape_Area', 'Area': 'Area', 'Municipio': 'Municipio', 'WBCensusOb': 'WBCensusOb', 'Delegació': 'Delegació', });
lyr_LIFEHumedalESSEOBirdLifePuntos_4.set('fieldAliases', {'Provincia': 'Provincia', 'Enclave': 'Enclave', 'Masa': 'Masa', 'COD': 'COD', 'COD_WP4': 'COD_WP4', });
lyr_LIFEHumedalESSEOBirdLife_3.set('fieldImages', {'Provincia': 'TextEdit', 'Enclave': 'TextEdit', 'Masa': 'TextEdit', 'COD': 'TextEdit', 'COD_WP4': 'TextEdit', 'OrgnLimite': 'TextEdit', 'Shape_Area': 'TextEdit', 'Area': 'TextEdit', 'Municipio': '', 'WBCensusOb': '', 'Delegació': '', });
lyr_LIFEHumedalESSEOBirdLifePuntos_4.set('fieldImages', {'Provincia': 'TextEdit', 'Enclave': 'TextEdit', 'Masa': 'TextEdit', 'COD': 'TextEdit', 'COD_WP4': 'TextEdit', });
lyr_LIFEHumedalESSEOBirdLife_3.set('fieldLabels', {'Provincia': 'inline label - visible with data', 'Enclave': 'inline label - always visible', 'Masa': 'header label - always visible', 'COD': 'hidden field', 'COD_WP4': 'inline label - always visible', 'OrgnLimite': 'header label - visible with data', 'Shape_Area': 'inline label - always visible', 'Area': 'hidden field', 'Municipio': 'hidden field', 'WBCensusOb': 'hidden field', 'Delegació': 'hidden field', });
lyr_LIFEHumedalESSEOBirdLifePuntos_4.set('fieldLabels', {'Provincia': 'no label', 'Enclave': 'header label - always visible', 'Masa': 'inline label - always visible', 'COD': 'no label', 'COD_WP4': 'no label', });
lyr_LIFEHumedalESSEOBirdLifePuntos_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});