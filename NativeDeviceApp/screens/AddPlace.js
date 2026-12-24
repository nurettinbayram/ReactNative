import { StyleSheet, Text, View } from "react-native";
import React from "react";
import PlaceForm from "../components/places/PlaceForm";

const AddPlace = ({ route }) => {
  const address = route.params?.addressXX;
  return (
    <View>
      <PlaceForm address={address} />
    </View>
  );
};

export default AddPlace;

const styles = StyleSheet.create({});
