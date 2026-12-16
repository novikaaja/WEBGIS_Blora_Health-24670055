var wms_layers = [];
var baseLayer = new ol.layer.Group({
    'title': '',
    layers: [
new ol.layer.Tile({
    'title': 'OSM DE',
    'type': 'base',
    source: new ol.source.XYZ({
        url: 'http://tile.openstreetmap.de/tiles/osmde/{z}/{x}/{y}.png',
        attributions: [new ol.Attribution({html: '&copy; <a href="http://openstreetmap.org">OpenStreetMap</a> contributors,<a href="http://creativecommons.org/licenses/by-sa/2.0/">CC-BY-SA</a>'})]
    })
})
]
});
var format_SARANA_KESEHATAN_0 = new ol.format.GeoJSON();
var features_SARANA_KESEHATAN_0 = format_SARANA_KESEHATAN_0.readFeatures(json_SARANA_KESEHATAN_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SARANA_KESEHATAN_0 = new ol.source.Vector({
    attributions: [new ol.Attribution({html: '<a href=""></a>'})],
});
jsonSource_SARANA_KESEHATAN_0.addFeatures(features_SARANA_KESEHATAN_0);var lyr_SARANA_KESEHATAN_0 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_SARANA_KESEHATAN_0, 
                style: style_SARANA_KESEHATAN_0,
    title: 'Sarana Kesehatan<br />\
    <img src="styles/legend/SARANA_KESEHATAN_0_0.png" /> Sedikit<br />\
    <img src="styles/legend/SARANA_KESEHATAN_0_1.png" /> Sedang<br />\
    <img src="styles/legend/SARANA_KESEHATAN_0_2.png" /> Banyak<br />\
    <img src="styles/legend/SARANA_KESEHATAN_0_3.png" /> Paling Banyak<br />'
        });

lyr_SARANA_KESEHATAN_0.setVisible(true);
var layersList = [baseLayer,lyr_SARANA_KESEHATAN_0];
lyr_SARANA_KESEHATAN_0.set('fieldAliases', {'kecamata': 'kecamata', 'Jumlah_sarana_kesehatan_qgis_S_RS': 'Jumlah_sarana_kesehatan_qgis_S_RS', 'Jumlah_sarana_kesehatan_qgis_S_Pusk': 'Jumlah_sarana_kesehatan_qgis_S_Pusk', 'Jumlah_sarana_kesehatan_qgis_S_Pustu': 'Jumlah_sarana_kesehatan_qgis_S_Pustu', 'Jumlah_sarana_kesehatan_qgis_S_Apotek': 'Jumlah_sarana_kesehatan_qgis_S_Apotek', 'Jumlah_sarana_kesehatan_qgis_S_KlnUtama': 'Jumlah_sarana_kesehatan_qgis_S_KlnUtama', 'Jumlah_sarana_kesehatan_qgis_S_BalaiKes': 'Jumlah_sarana_kesehatan_qgis_S_BalaiKes', 'Jumlah_sarana_kesehatan_qgis_S_KlnPrtm': 'Jumlah_sarana_kesehatan_qgis_S_KlnPrtm', 'Jumlah_sarana_kesehatan_qgis_Total_Fask': 'Jumlah_sarana_kesehatan_qgis_Total_Fask', });
lyr_SARANA_KESEHATAN_0.set('fieldImages', {'kecamata': 'TextEdit', 'Jumlah_sarana_kesehatan_qgis_S_RS': 'TextEdit', 'Jumlah_sarana_kesehatan_qgis_S_Pusk': 'TextEdit', 'Jumlah_sarana_kesehatan_qgis_S_Pustu': 'TextEdit', 'Jumlah_sarana_kesehatan_qgis_S_Apotek': 'TextEdit', 'Jumlah_sarana_kesehatan_qgis_S_KlnUtama': 'TextEdit', 'Jumlah_sarana_kesehatan_qgis_S_BalaiKes': 'TextEdit', 'Jumlah_sarana_kesehatan_qgis_S_KlnPrtm': 'TextEdit', 'Jumlah_sarana_kesehatan_qgis_Total_Fask': 'TextEdit', });
lyr_SARANA_KESEHATAN_0.set('fieldLabels', {'kecamata': 'header label', 'Jumlah_sarana_kesehatan_qgis_S_RS': 'header label', 'Jumlah_sarana_kesehatan_qgis_S_Pusk': 'header label', 'Jumlah_sarana_kesehatan_qgis_S_Pustu': 'header label', 'Jumlah_sarana_kesehatan_qgis_S_Apotek': 'header label', 'Jumlah_sarana_kesehatan_qgis_S_KlnUtama': 'header label', 'Jumlah_sarana_kesehatan_qgis_S_BalaiKes': 'header label', 'Jumlah_sarana_kesehatan_qgis_S_KlnPrtm': 'header label', 'Jumlah_sarana_kesehatan_qgis_Total_Fask': 'header label', });
lyr_SARANA_KESEHATAN_0.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});