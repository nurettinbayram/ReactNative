import { useContext, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
//=> WE USE OpenStreetMap IN THIS PROJECT INSTEDE OF GOOGLE MAP
import MapView, { Marker } from "react-native-maps";
import { MapContext } from "../../store/contextAPI/MapContext";

export default function MapPreview({ mapStatus }) {
  const { selectedLocation, setSelectedLocation } = useContext(MapContext);

  const region = {
    latitude: selectedLocation.lat,
    longitude: selectedLocation.lon,
    latitudeDelta: 0.01,
    longitudeDelta: 0.01,
  };
  const coordinate = {
    latitude: selectedLocation.lat,
    longitude: selectedLocation.lon,
  };

  function selectLocationHendler(event) {
    console.log("EVENT: " + JSON.stringify(event, null, 2));
    const lat = event._nativeEvent.coordinate.latitude;
    const lon = event._nativeEvent.coordinate.longitude;
    setSelectedLocation({ lat: lat, lon: lon });
  }

  return (
    <MapView
      style={mapStatus ? styles.mapScreen : styles.mapSmall}
      region={region}
      onPress={selectLocationHendler}
    >
      <Marker coordinate={coordinate} />
    </MapView>
  );
}

const styles = StyleSheet.create({
  mapSmall: {
    width: "100%",
    height: 200,
  },
  mapScreen: {
    flex: 1,
  },
});
