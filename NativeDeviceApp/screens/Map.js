import { StyleSheet, Text, View } from "react-native";
import MapPreview from "../components/map/MapPreview";
import { useCallback, useContext, useLayoutEffect, useState } from "react";
import IconButton from "../components/UI/IconButton";
import { MapContext } from "../store/contextAPI/MapContext";
import { getAddress } from "../util/getAddress";

const Map = ({ navigation }) => {
  const { selectedLocation } = useContext(MapContext);

  //=> SEARCH FOR USECALLBACK
  ///npm install react-native-maps
  const saveLocationHandler = useCallback(async () => {
    const address = await getAddress(
      selectedLocation.lat,
      selectedLocation.lon,
    );

    navigation.navigate("AddPlace", {
      addressXX: address,
    });
  }, [navigation, selectedLocation]);

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: ({ tintColor }) => (
        <IconButton
          icon="save"
          color={tintColor}
          size={24}
          onPress={saveLocationHandler}
        />
      ),
    });
  }, [navigation, saveLocationHandler]);

  return <MapPreview mapStatus={true} />;
};

export default Map;

const styles = StyleSheet.create({});
