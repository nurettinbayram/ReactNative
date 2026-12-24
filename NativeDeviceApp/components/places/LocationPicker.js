import { StyleSheet, Alert, View, Text } from "react-native";
import OutlinedButton from "../UI/OutlinedButton";
import { COLORS } from "../../constants/color";

import {
  getCurrentPositionAsync,
  useForegroundPermissions,
  PermissionStatus,
} from "expo-location";

import MapPreview from "../map/MapPreview";
import { useContext, useEffect, useState } from "react";
import { useNavigation } from "@react-navigation/native";
import { MapContext } from "../../store/contextAPI/MapContext";

// const API_KEY = "AIzaSyBSDi_1RKPU-zCTToyI-SqGE_M-P5kvxS0"; //GOOGLE API KEY HAVEN'T USED

export default function LocationPicker({ onTakeLocation }) {
  const [locationPermissionInformation, requestPermission] =
    useForegroundPermissions();

  const { selectedLocation, setSelectedLocation } = useContext(MapContext);

  async function verifyPermission() {
    if (
      locationPermissionInformation.status === PermissionStatus.UNDETERMINED
    ) {
      const permissionResponse = await requestPermission();
      return permissionResponse.granted;
    }
    if (locationPermissionInformation.status === PermissionStatus.DENIED) {
      Alert.alert(
        "Insuffition Permition!",
        "You need to grant location permission to use this app.",
      );
      return false;
    }
    return true;
  }

  //--------------------HELPER METHOD-------------------------
  async function getLocation() {
    const hasPermission = await verifyPermission();

    if (!hasPermission) {
      return;
    }
    const location = await getCurrentPositionAsync();

    const locationData = {
      lon: location.coords.longitude,
      lat: location.coords.latitude,
    };

    console.log("Location Object: ", JSON.stringify(location, null, 2));
    return locationData;
  }

  //-------------------------------------------------------
  async function getLocationHandler() {
    const locationData = await getLocation();

    setSelectedLocation(locationData);
  }
  //----------------------------------------------------------
  const navigation = useNavigation();

  async function pickOnMapHandler() {
    if (!selectedLocation) {
      const location = await getCurrentPositionAsync();

      const locationData = {
        lon: location.coords.longitude,
        lat: location.coords.latitude,
      };
      setSelectedLocation(locationData);
    }
    navigation.navigate("Map");
  }
  //-----------------------------------------------------------
  useEffect(() => {
    onTakeLocation(selectedLocation);
  }, [selectedLocation, onTakeLocation]);

  let locationContent = <Text>"No location taken yet."</Text>;

  if (selectedLocation) {
    locationContent = <MapPreview mapStatus={false} />;
  }

  return (
    <View>
      <View style={styles.mapPreview}>{locationContent}</View>
      <View style={styles.actions}>
        <OutlinedButton onPress={getLocationHandler} icon="location">
          Locate User
        </OutlinedButton>
        <OutlinedButton onPress={pickOnMapHandler} icon="map">
          Pick On Map
        </OutlinedButton>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  mapPreview: {
    width: "100%",
    height: 200,
    marginVertical: 8,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 8,
    backgroundColor: COLORS.primary100,
    overflow: "hidden",
  },
  actions: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
  },
});
