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
var format_FASILITAS_KESEHATAN_0 = new ol.format.GeoJSON();
var features_FASILITAS_KESEHATAN_0 = format_FASILITAS_KESEHATAN_0.readFeatures(json_FASILITAS_KESEHATAN_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_FASILITAS_KESEHATAN_0 = new ol.source.Vector({
    attributions: [new ol.Attribution({html: '<a href=""></a>'})],
});
jsonSource_FASILITAS_KESEHATAN_0.addFeatures(features_FASILITAS_KESEHATAN_0);var lyr_FASILITAS_KESEHATAN_0 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_FASILITAS_KESEHATAN_0, 
                style: style_FASILITAS_KESEHATAN_0,
    title: 'Jumlah Fasilitas Kesehatan<br />\
    <img src="styles/legend/FASILITAS_KESEHATAN_0_0.png" /> Sedikit<br />\
    <img src="styles/legend/FASILITAS_KESEHATAN_0_1.png" /> Sedang<br />\
    <img src="styles/legend/FASILITAS_KESEHATAN_0_2.png" /> Banyak<br />\
    <img src="styles/legend/FASILITAS_KESEHATAN_0_3.png" /> Paling Banyak<br />'
        });

lyr_FASILITAS_KESEHATAN_0.setVisible(true);
var layersList = [baseLayer,lyr_FASILITAS_KESEHATAN_0];
lyr_FASILITAS_KESEHATAN_0.set('fieldAliases', {'kecamata': 'kecamata', 'jumlah_fasilitas_kesehatan_qgis_RS_Umum': 'jumlah_fasilitas_kesehatan_qgis_RS_Umum', 'jumlah_fasilitas_kesehatan_qgis_RS_Khusus': 'jumlah_fasilitas_kesehatan_qgis_RS_Khusus', 'jumlah_fasilitas_kesehatan_qgis_PKM_RI': 'jumlah_fasilitas_kesehatan_qgis_PKM_RI', 'jumlah_fasilitas_kesehatan_qgis_PKM_NRI': 'jumlah_fasilitas_kesehatan_qgis_PKM_NRI', 'jumlah_fasilitas_kesehatan_qgis_Klinik_Pra': 'jumlah_fasilitas_kesehatan_qgis_Klinik_Pra', 'jumlah_fasilitas_kesehatan_qgis_Posyandu': 'jumlah_fasilitas_kesehatan_qgis_Posyandu', 'jumlah_fasilitas_kesehatan_qgis_Total_Fask': 'jumlah_fasilitas_kesehatan_qgis_Total_Fask', });
lyr_FASILITAS_KESEHATAN_0.set('fieldImages', {'kecamata': 'TextEdit', 'jumlah_fasilitas_kesehatan_qgis_RS_Umum': 'TextEdit', 'jumlah_fasilitas_kesehatan_qgis_RS_Khusus': 'TextEdit', 'jumlah_fasilitas_kesehatan_qgis_PKM_RI': 'TextEdit', 'jumlah_fasilitas_kesehatan_qgis_PKM_NRI': 'TextEdit', 'jumlah_fasilitas_kesehatan_qgis_Klinik_Pra': 'TextEdit', 'jumlah_fasilitas_kesehatan_qgis_Posyandu': 'TextEdit', 'jumlah_fasilitas_kesehatan_qgis_Total_Fask': 'TextEdit', });
lyr_FASILITAS_KESEHATAN_0.set('fieldLabels', {'kecamata': 'header label', 'jumlah_fasilitas_kesehatan_qgis_RS_Umum': 'header label', 'jumlah_fasilitas_kesehatan_qgis_RS_Khusus': 'header label', 'jumlah_fasilitas_kesehatan_qgis_PKM_RI': 'header label', 'jumlah_fasilitas_kesehatan_qgis_PKM_NRI': 'header label', 'jumlah_fasilitas_kesehatan_qgis_Klinik_Pra': 'header label', 'jumlah_fasilitas_kesehatan_qgis_Posyandu': 'header label', 'jumlah_fasilitas_kesehatan_qgis_Total_Fask': 'header label', });
lyr_FASILITAS_KESEHATAN_0.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});