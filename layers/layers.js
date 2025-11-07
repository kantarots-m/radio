var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_untitled_1 = new ol.format.GeoJSON();
var features_untitled_1 = format_untitled_1.readFeatures(json_untitled_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_untitled_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_untitled_1.addFeatures(features_untitled_1);
var lyr_untitled_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_untitled_1, 
                style: style_untitled_1,
                popuplayertitle: 'untitled',
                interactive: true,
                title: '<img src="styles/legend/untitled_1.png" /> untitled'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_untitled_1.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_untitled_1];
lyr_untitled_1.set('fieldAliases', {'Station_ID': 'Station_ID', 'Station_Name': 'Station_Name', 'Province': 'Province', 'Callsign': 'Callsign', 'PI_Code': 'PI_Code', 'Transmitter_Name': 'Transmitter_Name', 'Frequency': 'Frequency', 'Latitude': 'Latitude', 'Longitude': 'Longitude', 'Ant_Height': 'Ant_Height', 'Max_ERP': 'Max_ERP', 'Remark': 'Remark', });
lyr_untitled_1.set('fieldImages', {'Station_ID': '', 'Station_Name': '', 'Province': '', 'Callsign': '', 'PI_Code': '', 'Transmitter_Name': '', 'Frequency': '', 'Latitude': '', 'Longitude': '', 'Ant_Height': '', 'Max_ERP': '', 'Remark': '', });
lyr_untitled_1.set('fieldLabels', {'Station_ID': 'no label', 'Station_Name': 'no label', 'Province': 'no label', 'Callsign': 'no label', 'PI_Code': 'no label', 'Transmitter_Name': 'no label', 'Frequency': 'no label', 'Latitude': 'no label', 'Longitude': 'no label', 'Ant_Height': 'no label', 'Max_ERP': 'no label', 'Remark': 'no label', });
lyr_untitled_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});