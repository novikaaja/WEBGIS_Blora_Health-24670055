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
var format_KEPADATAN_PENDUDUK_0 = new ol.format.GeoJSON();
var features_KEPADATAN_PENDUDUK_0 = format_KEPADATAN_PENDUDUK_0.readFeatures(json_KEPADATAN_PENDUDUK_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KEPADATAN_PENDUDUK_0 = new ol.source.Vector({
    attributions: [new ol.Attribution({html: '<a href=""></a>'})],
});
jsonSource_KEPADATAN_PENDUDUK_0.addFeatures(features_KEPADATAN_PENDUDUK_0);var lyr_KEPADATAN_PENDUDUK_0 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_KEPADATAN_PENDUDUK_0, 
                style: style_KEPADATAN_PENDUDUK_0,
    title: 'Kepadatan Penduduk<br />\
    <img src="styles/legend/KEPADATAN_PENDUDUK_0_0.png" /> Rendah<br />\
    <img src="styles/legend/KEPADATAN_PENDUDUK_0_1.png" /> Sedang<br />\
    <img src="styles/legend/KEPADATAN_PENDUDUK_0_2.png" /> Tinggi<br />\
    <img src="styles/legend/KEPADATAN_PENDUDUK_0_3.png" /> Paling Tinggi<br />'
        });

lyr_KEPADATAN_PENDUDUK_0.setVisible(true);
var layersList = [baseLayer,lyr_KEPADATAN_PENDUDUK_0];
lyr_KEPADATAN_PENDUDUK_0.set('fieldAliases', {'kecamata': 'kecamata', 'Jumlah_Penduduk_qgis_Pddk_Ribu': 'Jumlah_Penduduk_qgis_Pddk_Ribu', 'Jumlah_Penduduk_qgis_Laju_Tmbh': 'Jumlah_Penduduk_qgis_Laju_Tmbh', 'Jumlah_Penduduk_qgis_Pct_Pddk': 'Jumlah_Penduduk_qgis_Pct_Pddk', 'Jumlah_Penduduk_qgis_Kepadatan': 'Jumlah_Penduduk_qgis_Kepadatan', 'Jumlah_Penduduk_qgis_Rasio_JK': 'Jumlah_Penduduk_qgis_Rasio_JK', });
lyr_KEPADATAN_PENDUDUK_0.set('fieldImages', {'kecamata': 'TextEdit', 'Jumlah_Penduduk_qgis_Pddk_Ribu': 'TextEdit', 'Jumlah_Penduduk_qgis_Laju_Tmbh': 'TextEdit', 'Jumlah_Penduduk_qgis_Pct_Pddk': 'TextEdit', 'Jumlah_Penduduk_qgis_Kepadatan': 'TextEdit', 'Jumlah_Penduduk_qgis_Rasio_JK': 'TextEdit', });
lyr_KEPADATAN_PENDUDUK_0.set('fieldLabels', {'kecamata': 'header label', 'Jumlah_Penduduk_qgis_Pddk_Ribu': 'header label', 'Jumlah_Penduduk_qgis_Laju_Tmbh': 'header label', 'Jumlah_Penduduk_qgis_Pct_Pddk': 'header label', 'Jumlah_Penduduk_qgis_Kepadatan': 'header label', 'Jumlah_Penduduk_qgis_Rasio_JK': 'header label', });
lyr_KEPADATAN_PENDUDUK_0.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});