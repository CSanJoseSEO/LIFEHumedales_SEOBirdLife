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
var format_RN2000_3 = new ol.format.GeoJSON();
var features_RN2000_3 = format_RN2000_3.readFeatures(json_RN2000_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RN2000_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RN2000_3.addFeatures(features_RN2000_3);
var lyr_RN2000_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RN2000_3, 
                style: style_RN2000_3,
                popuplayertitle: 'RN2000',
                interactive: true,
    title: 'RN2000<br />\
    <img src="styles/legend/RN2000_3_0.png" /> ZEPA<br />\
    <img src="styles/legend/RN2000_3_1.png" /> ZEC/LIC<br />\
    <img src="styles/legend/RN2000_3_2.png" /> ZEPA + ZEC/LIC<br />' });
var format_ENP_4 = new ol.format.GeoJSON();
var features_ENP_4 = format_ENP_4.readFeatures(json_ENP_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ENP_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ENP_4.addFeatures(features_ENP_4);
var lyr_ENP_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ENP_4, 
                style: style_ENP_4,
                popuplayertitle: 'ENP',
                interactive: true,
                title: '<img src="styles/legend/ENP_4.png" /> ENP'
            });
var format_IBA_5 = new ol.format.GeoJSON();
var features_IBA_5 = format_IBA_5.readFeatures(json_IBA_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_IBA_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_IBA_5.addFeatures(features_IBA_5);
var lyr_IBA_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_IBA_5, 
                style: style_IBA_5,
                popuplayertitle: 'IBA',
                interactive: true,
                title: '<img src="styles/legend/IBA_5.png" /> IBA'
            });
var format_SitiosRamsar_6 = new ol.format.GeoJSON();
var features_SitiosRamsar_6 = format_SitiosRamsar_6.readFeatures(json_SitiosRamsar_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SitiosRamsar_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SitiosRamsar_6.addFeatures(features_SitiosRamsar_6);
var lyr_SitiosRamsar_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SitiosRamsar_6, 
                style: style_SitiosRamsar_6,
                popuplayertitle: 'Sitios Ramsar',
                interactive: true,
                title: '<img src="styles/legend/SitiosRamsar_6.png" /> Sitios Ramsar'
            });
var format_LIFEHumedalESSEOBirdLife_7 = new ol.format.GeoJSON();
var features_LIFEHumedalESSEOBirdLife_7 = format_LIFEHumedalESSEOBirdLife_7.readFeatures(json_LIFEHumedalESSEOBirdLife_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LIFEHumedalESSEOBirdLife_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LIFEHumedalESSEOBirdLife_7.addFeatures(features_LIFEHumedalESSEOBirdLife_7);
var lyr_LIFEHumedalESSEOBirdLife_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LIFEHumedalESSEOBirdLife_7, 
                style: style_LIFEHumedalESSEOBirdLife_7,
                popuplayertitle: 'LIFEHumedalES SEOBirdLife',
                interactive: true,
                title: '<img src="styles/legend/LIFEHumedalESSEOBirdLife_7.png" /> LIFEHumedalES SEOBirdLife'
            });
var format_LIFEHumedalESSEOBirdLifePuntos_8 = new ol.format.GeoJSON();
var features_LIFEHumedalESSEOBirdLifePuntos_8 = format_LIFEHumedalESSEOBirdLifePuntos_8.readFeatures(json_LIFEHumedalESSEOBirdLifePuntos_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LIFEHumedalESSEOBirdLifePuntos_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LIFEHumedalESSEOBirdLifePuntos_8.addFeatures(features_LIFEHumedalESSEOBirdLifePuntos_8);
var lyr_LIFEHumedalESSEOBirdLifePuntos_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LIFEHumedalESSEOBirdLifePuntos_8, 
                style: style_LIFEHumedalESSEOBirdLifePuntos_8,
                popuplayertitle: 'LIFEHumedalES SEOBirdLife (Puntos)',
                interactive: false,
                title: '<img src="styles/legend/LIFEHumedalESSEOBirdLifePuntos_8.png" /> LIFEHumedalES SEOBirdLife (Puntos)'
            });

lyr_Mapatopogrfico_0.setVisible(true);lyr_GoogleHybrid_1.setVisible(true);lyr_GoogleSatellite_2.setVisible(true);lyr_RN2000_3.setVisible(false);lyr_ENP_4.setVisible(false);lyr_IBA_5.setVisible(false);lyr_SitiosRamsar_6.setVisible(false);lyr_LIFEHumedalESSEOBirdLife_7.setVisible(true);lyr_LIFEHumedalESSEOBirdLifePuntos_8.setVisible(true);
var layersList = [lyr_Mapatopogrfico_0,lyr_GoogleHybrid_1,lyr_GoogleSatellite_2,lyr_RN2000_3,lyr_ENP_4,lyr_IBA_5,lyr_SitiosRamsar_6,lyr_LIFEHumedalESSEOBirdLife_7,lyr_LIFEHumedalESSEOBirdLifePuntos_8];
lyr_RN2000_3.set('fieldAliases', {'site_code': 'site_code', 'SITE_NAME': 'SITE_NAME', 'AC': 'AC', 'TIPO': 'TIPO', 'HECTAREAS': 'HECTAREAS', });
lyr_ENP_4.set('fieldAliases', {'SITECODE': 'SITECODE', 'SITENAME': 'SITENAME', 'FIGURA_LP': 'FIGURA_LP', });
lyr_IBA_5.set('fieldAliases', {'fid': 'fid', 'TIPO': 'TIPO', 'CCAA': 'CCAA', 'IBACode': 'IBACode', 'sitrecid': 'sitrecid', 'NatName': 'NatName', 'intname': 'intname', 'AreaGIS': 'AreaGIS', 'Delimitaci': 'Delimitaci', 'x': 'x', 'y': 'y', });
lyr_SitiosRamsar_6.set('fieldAliases', {'RAM_NAME': 'RAM_NAME', });
lyr_LIFEHumedalESSEOBirdLife_7.set('fieldAliases', {'Provincia': 'Provincia', 'Enclave': 'Enclave', 'Masa': 'Masa', 'COD': 'COD', 'COD_WP4': 'COD_WP4', 'OrgnLimite': 'OrgnLimite', 'Shape_Area': 'Shape_Area', 'Area': 'Area', 'Municipio': 'Municipio', 'WBCensusOb': 'WBCensusOb', 'Delegació': 'Delegació', });
lyr_LIFEHumedalESSEOBirdLifePuntos_8.set('fieldAliases', {'Provincia': 'Provincia', 'Enclave': 'Enclave', 'Masa': 'Masa', 'COD': 'COD', 'COD_WP4': 'COD_WP4', });
lyr_RN2000_3.set('fieldImages', {'site_code': 'TextEdit', 'SITE_NAME': 'TextEdit', 'AC': 'TextEdit', 'TIPO': 'TextEdit', 'HECTAREAS': 'TextEdit', });
lyr_ENP_4.set('fieldImages', {'SITECODE': '', 'SITENAME': '', 'FIGURA_LP': '', });
lyr_IBA_5.set('fieldImages', {'fid': 'TextEdit', 'TIPO': 'TextEdit', 'CCAA': 'TextEdit', 'IBACode': 'TextEdit', 'sitrecid': 'TextEdit', 'NatName': 'TextEdit', 'intname': 'TextEdit', 'AreaGIS': 'TextEdit', 'Delimitaci': 'TextEdit', 'x': 'TextEdit', 'y': 'TextEdit', });
lyr_SitiosRamsar_6.set('fieldImages', {'RAM_NAME': 'TextEdit', });
lyr_LIFEHumedalESSEOBirdLife_7.set('fieldImages', {'Provincia': 'TextEdit', 'Enclave': 'TextEdit', 'Masa': 'TextEdit', 'COD': 'TextEdit', 'COD_WP4': 'TextEdit', 'OrgnLimite': 'TextEdit', 'Shape_Area': 'TextEdit', 'Area': 'TextEdit', 'Municipio': '', 'WBCensusOb': '', 'Delegació': '', });
lyr_LIFEHumedalESSEOBirdLifePuntos_8.set('fieldImages', {'Provincia': 'TextEdit', 'Enclave': 'TextEdit', 'Masa': 'TextEdit', 'COD': 'TextEdit', 'COD_WP4': 'TextEdit', });
lyr_RN2000_3.set('fieldLabels', {'site_code': 'no label', 'SITE_NAME': 'no label', 'AC': 'hidden field', 'TIPO': 'hidden field', 'HECTAREAS': 'hidden field', });
lyr_ENP_4.set('fieldLabels', {'SITECODE': 'no label', 'SITENAME': 'no label', 'FIGURA_LP': 'no label', });
lyr_IBA_5.set('fieldLabels', {'fid': 'hidden field', 'TIPO': 'hidden field', 'CCAA': 'hidden field', 'IBACode': 'no label', 'sitrecid': 'hidden field', 'NatName': 'no label', 'intname': 'hidden field', 'AreaGIS': 'hidden field', 'Delimitaci': 'hidden field', 'x': 'hidden field', 'y': 'hidden field', });
lyr_SitiosRamsar_6.set('fieldLabels', {'RAM_NAME': 'no label', });
lyr_LIFEHumedalESSEOBirdLife_7.set('fieldLabels', {'Provincia': 'inline label - visible with data', 'Enclave': 'inline label - always visible', 'Masa': 'header label - always visible', 'COD': 'hidden field', 'COD_WP4': 'inline label - always visible', 'OrgnLimite': 'header label - visible with data', 'Shape_Area': 'inline label - always visible', 'Area': 'hidden field', 'Municipio': 'hidden field', 'WBCensusOb': 'hidden field', 'Delegació': 'hidden field', });
lyr_LIFEHumedalESSEOBirdLifePuntos_8.set('fieldLabels', {'Provincia': 'no label', 'Enclave': 'header label - always visible', 'Masa': 'inline label - always visible', 'COD': 'no label', 'COD_WP4': 'no label', });
lyr_LIFEHumedalESSEOBirdLifePuntos_8.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});