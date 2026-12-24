import { StyleSheet, Text, View } from "react-native";
import React, { useContext, useEffect, useState } from "react";
import PlacesList from "../components/places/PlacesList";
import { Place } from "../models/place";
import { useIsFocused } from "@react-navigation/native";
import { MapContext } from "../store/contextAPI/MapContext";

const AllPlaces = ({ route }) => {
  const mapContext = useContext(MapContext);

  const address = route.params?.address;
  const location = route.params?.enteredLocation;
  const image = route.params?.enteredImage;
  const title = route.params?.enteredTitle;

  const isFocued = useIsFocused();

  useEffect(() => {
    if (isFocued && route.params) {
      const place = mapContext.addPlace(title, image, address, location);
      console.log("PLACE CLASS: ", place);
    }
  }, [route, isFocued]);

  return <PlacesList places={mapContext.places} />;
};

export default AllPlaces;

const styles = StyleSheet.create({});
